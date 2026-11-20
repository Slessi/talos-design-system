// Copyright (c) 2026 Sidero Labs, Inc.

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'

let lint
try {
  ;({ lint } = await import('@google/design.md/linter'))
} catch {
  lint = undefined
}

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const designMd = read('../dist/DESIGN.md')
const tokens = JSON.parse(read('../dist/tokens.json'))

describe('dist/DESIGN.md', { skip: !lint && '@google/design.md is not installed' }, () => {
  const report = lint?.(designMd)

  it('passes the format linter with no errors or warnings', () => {
    const findings = report.findings.filter(({ severity }) => severity !== 'info')
    assert.deepEqual(findings, [])
  })

  it('carries every colour role in dark and light, and dim where it differs', () => {
    const colours = report.designSystem.colors
    for (const theme of ['dark', 'light']) {
      for (const [name, token] of Object.entries(tokens.semantic[theme])) {
        if (token.type === 'color') assert.ok(colours.has(`${theme}.${name}`), `${theme}.${name} is missing`)
      }
    }
    for (const [name, token] of Object.entries(tokens.semantic.dim)) {
      if (token.type === 'color' && token.value !== tokens.semantic.dark[name].value) {
        assert.ok(colours.has(`dim.${name}`), `dim.${name} is missing`)
      }
    }
  })

  it('carries every type role', () => {
    for (const role of Object.keys(tokens.typeRoles)) {
      assert.ok(report.designSystem.typography.has(role), `${role} is missing`)
    }
  })
})
