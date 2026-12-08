// Copyright (c) 2026 Sidero Labs, Inc.
//
// Writes dist/DESIGN.md, the system in the DESIGN.md format
// (https://github.com/google-labs-code/design.md), for an AI tool that cannot
// read this repository: a prototyping tool, or an agent working in a product
// that has not installed the package yet.
//
// The tokens come from tokens/ and the prose is pulled from the guides by
// heading, so the file cannot say anything the guides do not. A heading that
// moves or is renamed fails the build rather than leaving a section empty.
//
// Links point at main rather than at a release tag, because a release does not
// rebuild dist/: a tag link written here would name the release before it.

import { readFileSync } from 'node:fs'
import { join, posix } from 'node:path'

const REPO = 'https://github.com/siderolabs/talos-design-system/blob/main'

// --------------------------------------------------------------- excerpts

const HEADING = /^(#{1,6}) /
const FENCE = /^(```|~~~)/

/** Rewrites relative links in `markdown` from `file` to absolute links into the repository. */
function absolutise(markdown, file) {
  return markdown.replace(/\]\(([^)\s]+)\)/g, (match, target) => {
    if (/^[a-z]+:/i.test(target)) return match
    if (target.startsWith('#')) return `](${REPO}/${file}${target})`
    return `](${REPO}/${posix.normalize(posix.join(posix.dirname(file), target))})`
  })
}

/**
 * Returns the section of `file` under the heading `title` at `depth`, up to the
 * next heading at that depth or above, re-levelled so the section's own
 * heading sits at `level` and reads `as`. With `heading: false` only the body is returned,
 * its subheadings still re-levelled as if the heading were there.
 */
function excerpt(root, file, depth, title, { level = depth, heading = true, as = title } = {}) {
  const lines = readFileSync(join(root, file), 'utf8').split('\n')
  const marker = `${'#'.repeat(depth)} ${title}`
  const start = lines.indexOf(marker)
  if (start === -1) throw new Error(`DESIGN.md: "${marker}" not found in ${file}`)

  const body = []
  let fenced = false
  for (const line of lines.slice(start + 1)) {
    if (FENCE.test(line)) fenced = !fenced
    const match = !fenced && HEADING.exec(line)
    if (match && match[1].length <= depth) break
    body.push(match ? '#'.repeat(match[1].length - depth + level) + line.slice(match[1].length) : line)
  }

  const text = body.join('\n').trim()
  return absolutise(heading ? `${'#'.repeat(level)} ${as}\n\n${text}` : text, file)
}

// ------------------------------------------------------------------- YAML

// A JSON string is a valid YAML double-quoted scalar.
const str = (value) => JSON.stringify(String(value))

const comment = (text) => (text ? `  # ${text.replace(/\s+/g, ' ')}` : '')

/** The typeface name a tool would look up, from a CSS font stack. */
const family = (stack) => stack.split(',')[0].trim().replace(/^['"]|['"]$/g, '').replace(/ Variable$/, '')

// DESIGN.md dimensions need a unit, and the tracking scale writes zero bare.
const dimension = (value) => (String(value) === '0' ? '0em' : String(value))

function frontMatter({ primitives, dark, light, dim, roles, resolveIn, extras }) {
  const colours = (tokens) => [...tokens].filter(([, token]) => token.type === 'color')
  const out = [
    '---',
    '# GENERATED FILE, DO NOT EDIT. Built from tokens/ and docs/ in',
    '# https://github.com/siderolabs/talos-design-system by `npm run build`.',
    'version: alpha',
    'name: Talos Design System',
    `description: ${str('Colour, type, spacing and copy for every Talos product interface: dense operator consoles for infrastructure, dark by default.')}`,
    'omitted:',
    '  - section: components',
    `    reason: ${str('No shared component library. Each product builds components natively from the anatomy in the Components section.')}`,
    'colors:',
    `  primary: ${str(resolveIn('dark', '{accent.default}'))}${comment('accent-default, for tools that look for a primary. Application code uses the accent roles.')}`,
  ]

  out.push('  dark:')
  for (const [name, token] of colours(dark)) out.push(`    ${name}: ${str(resolveIn('dark', token.value))}${comment(token.description)}`)
  out.push('  light:')
  for (const [name, token] of colours(light)) out.push(`    ${name}: ${str(resolveIn('light', token.value))}`)
  // Dim names only the planes and the text, but a dark role defined in terms
  // of a plane (a status surface that is the card) moves with it, so the test
  // is the resolved value rather than the overlay file.
  out.push('  dim:')
  for (const [name, token] of colours(dim)) {
    const value = resolveIn('dim', token.value)
    if (value !== resolveIn('dark', dark.get(name).value)) out.push(`    ${name}: ${str(value)}`)
  }

  out.push('typography:')
  for (const [name, token] of roles) {
    const value = (field) => resolveIn('primitive', token.value[field])
    out.push(`  ${name.replace(/^type-/, '')}:${comment(token.description)}`)
    out.push(`    fontFamily: ${str(family(value('fontFamily')))}`)
    out.push(`    fontSize: ${str(value('fontSize'))}`)
    out.push(`    fontWeight: ${Number(value('fontWeight'))}`)
    out.push(`    lineHeight: ${Number(value('lineHeight'))}`)
    out.push(`    letterSpacing: ${str(dimension(value('letterSpacing')))}`)
    if (extras(token).numeric === 'tabular-nums') out.push(`    fontFeature: ${str('"tnum"')}`)
  }

  const scale = (group) => [...primitives].filter(([, token]) => token.path[0] === group)
  out.push('rounded:')
  for (const [, token] of scale('radius')) out.push(`  ${token.path.slice(1).join('-')}: ${str(token.value)}${comment(token.description)}`)
  out.push('spacing:')
  for (const [, token] of scale('space')) out.push(`  ${token.path.slice(1).join('-')}: ${str(token.value)}${comment(token.description)}`)

  out.push('---')
  return out.join('\n')
}

// ------------------------------------------------------------------ prose

function overview() {
  return `## Overview

The design system for every Talos product interface and the documentation site. These are operator consoles for infrastructure: dense tables, status at a glance, read every day by people running fleets of machines. Base text is 14px rather than 16px, because a table row matters more than reading comfort at arm's length. Dark is the default theme, light is its equal, and dim is an optional softer dark.

Every colour above is a semantic role. Pick a role by what the element is for, never by the value it happens to have. In code each token is a CSS custom property with the \`--talos-\` prefix, and the theme switches it underneath: \`colors.dark.surface-card\` is \`--talos-surface-card\`, spacing \`base\` is \`--talos-space-base\`, rounded \`sm\` is \`--talos-radius-sm\`. A type role is the \`type-<role>\` utility in Tailwind, the \`talos-type(<role>)\` Sass mixin, or the \`talos-type-<role>\` class. Light and dark define the same roles. Dim lists only the roles whose values differ from dark's and takes every other role from dark. \`primary\` exists for tools that expect one. It is \`accent-default\`, and application code uses the accent roles instead.

A product takes these values by installing the package, not by copying them. This file is generated from the [repository](${REPO.replace(/\/blob\/main$/, '')}), its prose taken from the [style guide](${REPO}/docs/style-guide.md), the [type roles](${REPO}/docs/type-roles.md) and the [iconography guide](${REPO}/docs/iconography.md), which are the full versions.`
}

function shadows({ dark, light, resolveIn }) {
  const rows = [...dark]
    .filter(([, token]) => token.type === 'shadow')
    .map(([name, token]) => `| \`--talos-${name}\` | \`${resolveIn('dark', token.value)}\` | \`${resolveIn('light', light.get(name).value)}\` |`)
  return ['| Token | Dark | Light |', '| --- | --- | --- |', ...rows].join('\n')
}

function prose(root, tokens) {
  const guide = 'docs/style-guide.md'
  const sg = (title, depth = 3) => excerpt(root, guide, depth, title, { level: 3 })
  const body = (file, title, depth = 2) => excerpt(root, file, depth, title, { level: 2, heading: false })

  return [
    '# Talos Design System',
    overview(),
    '## Colors',
    sg('What colour means'),
    sg('Text and icons'),
    sg('Accent'),
    sg('Status'),
    sg('One colour per state'),
    sg('Series and categories'),
    '## Typography',
    body(guide, 'Typography'),
    excerpt(root, 'docs/type-roles.md', 2, 'Choosing a role', { level: 3 }),
    excerpt(root, 'docs/type-roles.md', 2, 'Cases that look ambiguous', { level: 3 }),
    '## Layout',
    body(guide, 'Spacing'),
    sg('Navigation grammar', 2),
    sg('Narrow screens', 2),
    '## Elevation & Depth',
    body(guide, 'Elevation and focus'),
    shadows(tokens),
    '## Shapes',
    'Radii are in the tokens above, as `--talos-radius-<step>`.',
    sg('Borders'),
    '## Voice & Content Strategy',
    body(guide, 'Interface copy'),
    '## Components',
    'The system ships no component library. Each product builds its components natively, from the treatments under Colors and the state glyphs here.',
    excerpt(root, 'docs/iconography.md', 2, 'Rules', { level: 3, as: 'Icons that carry meaning' }),
    excerpt(root, 'docs/iconography.md', 2, 'State glyphs', { level: 3 }),
    excerpt(root, 'docs/iconography.md', 2, 'Where the glyph goes', { level: 3 }),
    "## Do's and Don'ts",
    body('README.md', 'The rules'),
    excerpt(root, 'AGENTS.md', 3, 'What not to do', { level: 3 }),
  ].join('\n\n')
}

/** The whole of dist/DESIGN.md. */
export function buildDesignMd(root, tokens) {
  return `${frontMatter(tokens)}\n\n${prose(root, tokens)}\n`
}
