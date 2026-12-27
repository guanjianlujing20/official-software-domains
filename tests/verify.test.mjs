import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { classifyDomain } from '../bin/verify-domain.mjs'

test('dataset contains 100 unique official apps and 36 unofficial mirrors', () => {
  const official = JSON.parse(readFileSync(new URL('../data/official-domains.json', import.meta.url), 'utf8'))
  const unofficial = JSON.parse(readFileSync(new URL('../data/known-unofficial-mirrors.json', import.meta.url), 'utf8'))
  assert.equal(official.length, 100)
  assert.equal(new Set(official.map((item) => item.name)).size, 100)
  assert.equal(unofficial.length, 36)
  assert.equal(new Set(unofficial).size, 36)
})

test('classifies official, unofficial, and unknown download domains accurately', () => {
  assert.equal(classifyDomain('https://cdn-fastly.obsproject.com/downloads/obs.dmg')?.status, 'official')
  assert.equal(classifyDomain('rufus.ie')?.status, 'official')
  assert.equal(classifyDomain('https://cursor.com/downloads')?.status, 'official')
  assert.equal(classifyDomain('obsstudio.net')?.status, 'unofficial')
  assert.equal(classifyDomain('https://filecr.com/windows/7-zip/')?.status, 'unofficial')
  assert.equal(classifyDomain('vlc.en.softonic.com')?.status, 'unofficial')
  assert.equal(classifyDomain('example.org')?.status, 'unknown')
})
