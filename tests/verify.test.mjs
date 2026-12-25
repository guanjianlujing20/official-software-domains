import assert from 'node:assert/strict'
import test from 'node:test'
import { classifyDomain } from '../bin/verify-domain.mjs'

test('classifies official, unofficial, and unknown download domains accurately', () => {
  assert.equal(classifyDomain('https://cdn-fastly.obsproject.com/downloads/obs.dmg')?.status, 'official')
  assert.equal(classifyDomain('rufus.ie')?.status, 'official')
  assert.equal(classifyDomain('obsstudio.net')?.status, 'unofficial')
  assert.equal(classifyDomain('vlc.en.softonic.com')?.status, 'unofficial')
  assert.equal(classifyDomain('example.org')?.status, 'unknown')
})
