#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const official = JSON.parse(readFileSync(join(root, 'data/official-domains.json'), 'utf8'))
const unofficial = JSON.parse(readFileSync(join(root, 'data/known-unofficial-mirrors.json'), 'utf8'))

export function classifyDomain(raw) {
  const trimmed = String(raw || '').trim()
  if (!trimmed || !trimmed.includes('.')) return null
  const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`)
  const host = url.hostname.toLowerCase().replace(/^www\./, '')
  const path = url.pathname.toLowerCase()

  for (const bad of unofficial) {
    if (host === bad || host.endsWith(`.${bad}`)) {
      return { status: 'unofficial', host, matchedRule: bad }
    }
  }

  const matches = official.filter((entry) => {
    const target = entry.officialDomain.toLowerCase().replace(/^www\./, '')
    if (target.includes('/')) {
      const [targetHost, ...rest] = target.split('/')
      return host === targetHost && path.startsWith(`/${rest.join('/')}`)
    }
    return host === target || host.endsWith(`.${target}`)
  })

  if (matches.length > 0) {
    return { status: 'official', host, matches }
  }
  return { status: 'unknown', host }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const target = process.argv[2]
  if (!target) {
    console.error('Usage: node bin/verify-domain.mjs <url-or-domain>')
    process.exit(2)
  }
  const result = classifyDomain(target)
  console.log(JSON.stringify(result, null, 2))
  process.exit(result && result.status === 'unofficial' ? 1 : 0)
}
