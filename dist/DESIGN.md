---
# GENERATED FILE, DO NOT EDIT. Built from tokens/ and docs/ in
# https://github.com/siderolabs/talos-design-system by `npm run build`.
version: alpha
name: Talos Design System
description: "Colour, type, spacing and copy for every Talos product interface: dense operator consoles for infrastructure, dark by default."
omitted:
  - section: components
    reason: "No shared component library. Each product builds components natively from the anatomy in the Components section."
colors:
  primary: "#E12D46"  # accent-default, for tools that look for a primary. Application code uses the accent roles.
  dark:
    surface-page: "#060606"  # Body, the content well behind cards
    surface-chrome: "#0B0B0B"  # Topbar and sidenav
    surface-card: "#1A1A1E"  # Cards, tables, panels
    surface-inset: "#1E1E22"  # Inputs, secondary buttons
    surface-raised: "#1E1E22"  # Modals, dropdowns, popovers
    surface-hover: "#26262B"  # Interactive hover and tertiary fills
    surface-inert: "#2E2E33"  # Chart grid, track fills, skeleton states
    surface-subtle: "rgba(255, 255, 255, 0.05)"  # Tint wash over an unknown surface: nav items, chips, zebra rows
    surface-inverse: "#F5F5F4"  # Inverted surfaces: tooltips
    surface-scrim: "rgba(6, 6, 6, 0.80)"  # The backdrop behind a modal or drawer: the page colour at 80%, so what is underneath stays legible as context and the raised surface reads as the only lit plane.
    surface-paper: "#E2D2A8"  # Brand cream insert
    content-emphasis: "#F5F5F4"  # Headings, active nav, key figures
    content-default: "#C8C8C6"  # Body copy, table cells
    content-secondary: "#A8A8A6"  # Labels, eyebrows, column headers
    content-muted: "#8A8A88"  # Hints, placeholders, timestamps
    content-disabled: "#5A5A58"  # Disabled controls. Exempt from AA per WCAG 1.4.3, and never the only signal that a control is off.
    content-inverse: "#0B0B0B"  # Text on surface-inverse
    content-on-accent: "#FFFFFF"  # Text on an accent fill
    border-subtle: "rgba(255, 255, 255, 0.06)"  # Internal dividers, table rows
    border-default: "rgba(255, 255, 255, 0.08)"  # Card and input edges, the default
    border-strong: "rgba(255, 255, 255, 0.14)"  # Hover edges, emphasis
    border-control: "rgba(255, 255, 255, 0.36)"  # The edge of a control whose edge is the whole affordance: an unchecked checkbox or radio, a switch track, the outline of a chart track. 3:1 on every surface (WCAG 1.4.11). Not for cards, inputs or dividers.
    border-accent: "#E12D46"  # Active tab underline, focused input, selected row rail
    border-focus: "rgba(225, 45, 70, 0.35)"  # The focus ring colour, for an outline where a component already carries a ring or shadow. Otherwise the ring is shadow-focus.
    accent-default: "#E12D46"  # Accent icons, borders, active nav indicators
    accent-hover: "#DB6973"  # Hover for accent icons and links
    accent-text: "#E48E96"  # Accent-coloured text and links, and the active nav marker bar. Tinted because the product accent reaches only 3.85:1 on surface-card.
    accent-fill: "#E12D46"  # Primary button background. White on it is 4.50:1.
    accent-fill-hover: "rgba(225, 45, 70, 0.9)"  # Primary button hover: the fill at 90%, so it lightens slightly over its backdrop. White on it is 4.0:1 over light surfaces, a documented exception, and 5.2:1 over dark ones.
    accent-fill-active: "#8F2D36"  # Primary button pressed
    accent-subtle: "rgba(228, 142, 150, 0.20)"  # Active nav item pill, selected row: accent text at 20%
    status-success-default: "#6FD087"
    status-success-chart: "#6FD087"  # The state as a chart segment, beside a legend or label that carries the number. On light it is lighter than `default` so a chart reads as one family with the series; on dark it is `default`.
    status-success-text: "#6FD087"
    status-success-fill: "#1B8641"
    status-success-on-fill: "#FFFFFF"
    status-success-subtle: "#213428"
    status-success-subtle-border: "#24492F"
    status-success-surface: "#1A1A1E"
    status-success-border: "#2E2E33"
    status-warning-default: "#E6AC3D"
    status-warning-chart: "#E6AC3D"
    status-warning-text: "#E6AC3D"
    status-warning-fill: "#F5AE39"
    status-warning-on-fill: "#1A1A18"  # Dark label. The warning fill is too light for white.
    status-warning-subtle: "#403529"
    status-warning-subtle-border: "#695132"
    status-warning-surface: "#1A1A1E"
    status-warning-border: "#2E2E33"
    status-danger-default: "#FF5B5B"  # A true red, separate from the crimson accent.
    status-danger-chart: "#FF5B5B"
    status-danger-text: "#FF5B5B"
    status-danger-fill: "#DE2F2E"
    status-danger-on-fill: "#FFFFFF"
    status-danger-subtle: "#3E2324"
    status-danger-subtle-border: "#642B29"
    status-danger-surface: "#1A1A1E"
    status-danger-border: "#2E2E33"
    status-info-default: "#BAB7B3"  # Neutral grey. The brand has no blue.
    status-info-chart: "#BAB7B3"
    status-info-text: "#BAB7B3"
    status-info-fill: "#75726F"
    status-info-on-fill: "#FFFFFF"
    status-info-subtle: "#26262B"  # Neutral chips are the hover grey, with no edge.
    status-info-subtle-border: "rgba(0, 0, 0, 0)"
    status-info-surface: "#1A1A1E"  # Info is neutral in both themes and takes no edge.
    status-info-border: "#2E2E33"
    series-1: "#6DADFF"
    series-2: "#FEB98F"
    series-3: "#04A19B"
    series-4: "#EB88C2"
    series-5: "#D3BDFE"
    series-6: "#A98904"
    series-7: "#74C16C"
    series-8: "#C6CBD1"  # The remainder: other, unallocated.
    on-series-1: "#0B0B0B"
    on-series-2: "#0B0B0B"
    on-series-3: "#0B0B0B"
    on-series-4: "#0B0B0B"
    on-series-5: "#0B0B0B"
    on-series-6: "#0B0B0B"
    on-series-7: "#0B0B0B"
    on-series-8: "#0B0B0B"
    syntax-plain: "#C8C8C6"  # Scalars and anything the grammar leaves unscoped.
    syntax-key: "#6DADFF"  # Mapping keys, properties, tags and attribute names: the structure a reader scans first.
    syntax-string: "#EB88C2"  # Quoted strings.
    syntax-constant: "#FEB98F"  # Numbers, booleans, null, and language constants.
    syntax-keyword: "#D3BDFE"  # Keywords, operators with a name, and YAML anchors and tags.
    syntax-punctuation: "#A8A8A6"  # Brackets, separators and indicators.
    syntax-comment: "#A8A8A6"  # Comments, set in italic. Secondary rather than muted, because comments also sit on the tinted lines of a diff and have to stay at 4.5:1 there.
    syntax-invalid: "#FF5B5B"  # Parse errors only.
    highlight-match: "#141D29"  # The fill behind a search match, in code and in a table or list: a deep blue that keeps every syntax token at 4.5:1. The outline, not the fill, is what makes a match findable.
    highlight-match-border: "#6DADFF"  # The 1px outline of a search match, at 3:1 on the surfaces text sits on.
    highlight-added: "#202F23"  # The tint on an added line in a diff. Its lightness is capped by the quietest syntax token, so it differs from the card by hue rather than by brightness.
    highlight-added-emphasis: "#083316"  # The changed words within an added line: the same lightness as the line tint at three times the chroma, so it reads as more green rather than as lighter.
    highlight-removed: "#3A2724"  # The tint on a removed line in a diff.
    highlight-removed-emphasis: "#521613"  # The changed words within a removed line.
  light:
    surface-page: "#F2EDE8"
    surface-chrome: "#F5F0EB"
    surface-card: "#FFFFFF"
    surface-inset: "#F0EBE5"
    surface-raised: "#FFFFFF"
    surface-hover: "#E6E1DC"
    surface-inert: "#D8D2CB"
    surface-subtle: "rgba(0, 0, 0, 0.04)"
    surface-inverse: "#1A1A18"
    surface-scrim: "rgba(19, 19, 22, 0.55)"
    surface-paper: "#E2D2A8"
    content-emphasis: "#1A1A18"
    content-default: "#3A3A38"
    content-secondary: "#4F4F4D"
    content-muted: "#686866"
    content-disabled: "#8A8A88"
    content-inverse: "#FFFFFF"
    content-on-accent: "#FFFFFF"
    border-subtle: "rgba(0, 0, 0, 0.06)"
    border-default: "rgba(0, 0, 0, 0.08)"
    border-strong: "rgba(0, 0, 0, 0.16)"
    border-control: "rgba(0, 0, 0, 0.44)"
    border-accent: "#E12D46"
    border-focus: "rgba(225, 45, 70, 0.30)"
    accent-default: "#E12D46"
    accent-hover: "#B93B46"
    accent-text: "#D41A3B"
    accent-fill: "#E12D46"
    accent-fill-hover: "rgba(225, 45, 70, 0.9)"
    accent-fill-active: "#8F2D36"
    accent-subtle: "rgba(212, 26, 59, 0.08)"
    status-success-default: "#0A9D49"
    status-success-chart: "#36A558"
    status-success-text: "#1C7A3D"
    status-success-fill: "#1B8641"
    status-success-on-fill: "#FFFFFF"
    status-success-subtle: "#E6F0E7"
    status-success-subtle-border: "#BCD8C1"
    status-success-surface: "#E6F0E7"
    status-success-border: "#A0C8A7"
    status-warning-default: "#B87C06"
    status-warning-chart: "#EBA42C"
    status-warning-text: "#8A6419"
    status-warning-fill: "#F5AE39"
    status-warning-on-fill: "#1A1A18"
    status-warning-subtle: "#FEEED9"
    status-warning-subtle-border: "#FACD8E"
    status-warning-surface: "#FEEED9"
    status-warning-border: "#F6B44F"
    status-danger-default: "#F14F47"
    status-danger-chart: "#E95048"
    status-danger-text: "#CC272E"
    status-danger-fill: "#DE2F2E"
    status-danger-on-fill: "#FFFFFF"
    status-danger-subtle: "#FFECEA"
    status-danger-subtle-border: "#FDC7C0"
    status-danger-surface: "#FFECEA"
    status-danger-border: "#FAABA1"
    status-info-default: "#837F7C"
    status-info-chart: "#96918C"
    status-info-text: "#676461"
    status-info-fill: "#75726F"
    status-info-on-fill: "#FFFFFF"
    status-info-subtle: "#E6E1DC"
    status-info-subtle-border: "rgba(0, 0, 0, 0)"
    status-info-surface: "#FFFFFF"
    status-info-border: "#D8D2CB"
    series-1: "#4087DE"
    series-2: "#E6803B"
    series-3: "#04A19B"
    series-4: "#AC4785"
    series-5: "#B993FB"
    series-6: "#D3AD1B"
    series-7: "#4A9C42"
    series-8: "#8D9399"
    on-series-1: "#1A1A18"
    on-series-2: "#1A1A18"
    on-series-3: "#1A1A18"
    on-series-4: "#FFFFFF"
    on-series-5: "#1A1A18"
    on-series-6: "#1A1A18"
    on-series-7: "#1A1A18"
    on-series-8: "#1A1A18"
    syntax-plain: "#3A3A38"
    syntax-key: "#155AA7"
    syntax-string: "#8E336C"
    syntax-constant: "#693002"
    syntax-keyword: "#4F2980"
    syntax-punctuation: "#4F4F4D"
    syntax-comment: "#4F4F4D"
    syntax-invalid: "#BB081F"
    highlight-match: "#ECF2F8"
    highlight-match-border: "#4087DE"
    highlight-added: "#DEF8E2"
    highlight-added-emphasis: "#B4EFBF"
    highlight-removed: "#FFE4E0"
    highlight-removed-emphasis: "#FED2CC"
  dim:
    surface-page: "#101118"
    surface-chrome: "#13141C"
    surface-card: "#15161E"
    surface-inset: "#191B24"
    surface-raised: "#191B24"
    surface-hover: "#1F222E"
    surface-inert: "#272932"
    surface-scrim: "rgba(16, 17, 24, 0.80)"
    content-emphasis: "#E8E8E9"
    content-default: "#C3C3C7"
    content-secondary: "#9FA1A6"
    content-muted: "#878990"
    content-disabled: "#5B5C64"
    content-inverse: "#13141C"
    status-success-surface: "#15161E"
    status-success-border: "#272932"
    status-warning-surface: "#15161E"
    status-warning-border: "#272932"
    status-danger-surface: "#15161E"
    status-danger-border: "#272932"
    status-info-subtle: "#1F222E"
    status-info-surface: "#15161E"
    status-info-border: "#272932"
    on-series-1: "#13141C"
    on-series-2: "#13141C"
    on-series-3: "#13141C"
    on-series-4: "#13141C"
    on-series-5: "#13141C"
    on-series-6: "#13141C"
    on-series-7: "#13141C"
    on-series-8: "#13141C"
    syntax-plain: "#C3C3C7"
    syntax-punctuation: "#9FA1A6"
    syntax-comment: "#9FA1A6"
typography:
  page-title:  # The one heading that names the page, list and detail pages alike. One per page.
    fontFamily: "Inter"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
  section-title:  # Names a card, panel, modal or section within the page.
    fontFamily: "Inter"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
  stat:  # A headline number on a stat card or summary tile. Tabular figures.
    fontFamily: "Inter"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
    fontFeature: "\"tnum\""
  body:  # The content itself: table cells, form values, paragraphs, list items, page descriptions, empty states.
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body-strong:  # The body text that identifies a row or a record: the name in the first column, the value a key/value pair exists to show.
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0em"
  control:  # Text a person clicks: buttons, tabs, nav items, menu items, segmented controls.
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  label:  # Names a value that sits next to it: form field labels, the key in a key/value pair, filter names.
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  meta:  # Supporting text about something else: timestamps, counts, the email under a name, helper text under a field, pagination summaries.
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  badge:  # Text inside a chip, pill or status badge.
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0em"
  overline:  # Uppercase, tracked. Groups or captions other content: sidebar group names, stat card captions, table column headers.
    fontFamily: "Inter"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.10em"
  overline-mono:  # Uppercase, tracked, mono. The machine voice as a label: environment badges, resource kinds above a name.
    fontFamily: "JetBrains Mono"
    fontSize: "10px"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "0.16em"
  annotation:  # Text drawn inside a chart or diagram: axis labels, legends, data labels. Nothing outside a chart uses it.
    fontFamily: "Inter"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0em"
  mono:  # An identifier standing on its own: IDs, versions, hashes, IPs, paths, node names. Inside a sentence, code keeps the sentence's size and only switches face.
    fontFamily: "JetBrains Mono"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  code-block:  # Multi-line code, config and log output.
    fontFamily: "JetBrains Mono"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
rounded:
  sm: "4px"  # Buttons, badges, small controls
  base: "6px"  # Cards, inputs, the default
  lg: "8px"  # Nav items, panels
  xl: "12px"  # Modals, large surfaces
  pill: "9999px"  # Search fields, chips
spacing:
  micro: "4px"  # Inside a control: icon to label, chip and badge padding
  tight: "8px"  # Button padding, between tightly related controls
  snug: "12px"  # Between related elements in a group
  compact: "16px"  # Dense content padding: table cells, list rows, toolbars
  base: "24px"  # Default gutter: card padding, grid gaps
  section: "32px"  # Between sections of a page
  major: "64px"  # Page-level separation
---

# Talos Design System

## Overview

The design system for every Talos product interface and the documentation site. These are operator consoles for infrastructure: dense tables, status at a glance, read every day by people running fleets of machines. Base text is 14px rather than 16px, because a table row matters more than reading comfort at arm's length. Dark is the default theme, light is its equal, and dim is an optional softer dark.

Every colour above is a semantic role. Pick a role by what the element is for, never by the value it happens to have. In code each token is a CSS custom property with the `--talos-` prefix, and the theme switches it underneath: `colors.dark.surface-card` is `--talos-surface-card`, spacing `base` is `--talos-space-base`, rounded `sm` is `--talos-radius-sm`. A type role is the `type-<role>` utility in Tailwind, the `talos-type(<role>)` Sass mixin, or the `talos-type-<role>` class. Light and dark define the same roles. Dim lists only the roles whose values differ from dark's and takes every other role from dark. `primary` exists for tools that expect one. It is `accent-default`, and application code uses the accent roles instead.

A product takes these values by installing the package, not by copying them. This file is generated from the [repository](https://github.com/siderolabs/talos-design-system), its prose taken from the [style guide](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md), the [type roles](https://github.com/siderolabs/talos-design-system/blob/main/docs/type-roles.md) and the [iconography guide](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md), which are the full versions.

## Colors

### What colour means

Colour and the pastel pill mean status. Anything that isn't a status loses both. Classify each coloured or chip-shaped element by what it means, not by how it's drawn today, then draw it one way:

| Role | Treatment | Clickable |
| --- | --- | --- |
| Status | Chip: `-subtle` background, `-subtle-border` edge, `-text` label, and the state's glyph in `-text` before the word ([Iconography](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md#state-glyphs)) | Never |
| Status count | The number in `content-emphasis`, with the status glyph moved onto its label (`content-secondary`) | No |
| Value | Plain text in `content-default`, no chip. A coloured word that isn't a state, such as a capacity figure or an ID | No |
| Filterable label | Outlined neutral chip: transparent, `border-strong` edge, `content-default` text, key in `content-secondary` | Yes, filters |
| Category label | The filterable label with an 8px dot in `series-N` before the text | Yes, filters |
| Applied filter | Filled neutral chip (`surface-hover`) with × | Yes, removes |
| Count badge | Small neutral badge: `surface-hover`, `content-default` | No |
| Callout, banner, tile | The large status surface above | No |
| Destructive action | `status-danger-fill`, `status-danger-on-fill` label | Yes |
| Action | Neutral button: `surface-card`, `border-default` edge, `content-default` | Yes |
| Toggle that is on | `accent-fill`, `content-on-accent` label. Something is switched on | Yes |
| Checked checkbox or radio | `accent-fill` box with its edge in the same colour, the tick or dot in `content-on-accent`. Unchecked: transparent with a `border-control` edge | Yes |
| Selected segment | On a `surface-inset` track, a `surface-inert` thumb with a `border-strong` ring and a `content-emphasis` label; unselected segments are `content-muted`. One of several views is showing, nothing is switched on | Yes |
| Inline code | `content-emphasis` on `surface-inset` | No |

A status count is a number whose meaning is a state: "5 need a look", "12 running", "2 firing". Colouring the number itself makes a dashboard of stat cards read as a wall of alerts, and a green or amber figure at display size fails contrast on light. The glyph on the label carries the state; the number stays readable. A number that is a quantity rather than a state (free capacity, allocated cores) is a value.

A status is never a button. If an element changes something when clicked, it's an action or a toggle and takes that treatment, whatever colour it wore before.

**When a status needs an action.** Some states come with something to do about them: mute a finding, acknowledge an alert, retry a failed step. The chip stays a read-only status and the action sits beside it as its own control, named by its verb: a small neutral button ("Mute"), or an item in the row's overflow menu when there are several. Clicking the chip does nothing. The one exception is a chip inside a larger link, such as a card or row that opens its record when clicked anywhere: the card is the control and the chip is part of what it shows. What happens after the action is part of the pattern. A muted or acknowledged item is no longer a status, so it drops its pastel and glyph and becomes a value or a neutral count ("2 muted"), with the reverse action ("Unmute") in the same place the first one was. `talos-audit` flags a chip that is the whole of a button or link.

Colour is never the only carrier of state. Every status takes a glyph from the closed set in [Iconography](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md#state-glyphs) and keeps its word, and the status vocabulary itself is a separate open piece of work ([ux#15](https://github.com/siderolabs/ux/issues/15)).

### Text and icons

Four steps plus disabled. Every step except disabled meets WCAG AA on every surface in the ladder, which is verified on each build. The one open exception is `content-muted` on `surface-hover`, at 4.35:1 dark and 4.30:1 light; the audit lists it as pending a decision.

| Role | Use | Dark | Light |
| --- | --- | --- | --- |
| `content-emphasis` | Headings, active nav, key figures | `#F5F5F4` | `#1A1A18` |
| `content-default` | Body copy, table cells | `#C8C8C6` | `#3A3A38` |
| `content-secondary` | Labels, eyebrows, column headers | `#A8A8A6` | `#4F4F4D` |
| `content-muted` | Hints, placeholders, timestamps, subtitles, footers | `#8A8A88` | `#686866` |
| `content-disabled` | Disabled controls only | `#5A5A58` | `#8A8A88` |

Disabled is the one role allowed below AA, because WCAG 1.4.3 exempts inactive controls. It is never the only signal that something is off: pair it with a cursor change, a tooltip, or a helper line.

A disabled run of text takes `content-disabled`. A disabled composite control (a switch, a step in a stepper, a button with an icon and a fill) fades the whole control to 50% opacity instead, because re-pointing three or four roles at once produces a control that looks broken rather than off. The same whole-element fade is how a composite is pushed out of attention for other reasons: the graph nodes that fall outside a filter, a stat block while its data loads. The rule is that opacity fades an element, never a colour. A single colour at reduced alpha is a new colour, and it has to be a role: `surface-subtle` for a wash, `accent-subtle` for a tint, `surface-scrim` behind a modal. `brightness` and other filters are never how colour changes: a hover or pressed state re-points a role (`surface-hover`, `accent-fill-hover`, `accent-fill-active`), and a status chip that is clickable sharpens its edge to `status-<state>-default` on hover rather than brightening.

The rule for choosing: anything a person needs to read, including subtitles, stat labels, field hints and footers, is `content-muted` or louder. The disabled grey is for disabled text and nothing else.

### Accent

One saturated hue in the whole system. Sparing use is what makes it read as signal rather than decoration.

| Role | Use | Dark | Light |
| --- | --- | --- | --- |
| `accent-default` | Icons, borders, active indicators | `#E12D46` | `#E12D46` |
| `accent-text` | Accent-coloured text and links, the active nav marker bar | `#E48E96` | `#D41A3B` |
| `accent-fill` | Primary button background | `#E12D46` | `#E12D46` |
| `accent-fill-hover` | Primary button hover: the fill at 90% | `rgba(225, 45, 70, 0.9)` | `rgba(225, 45, 70, 0.9)` |
| `accent-fill-active` | Primary button pressed | `#8F2D36` | `#8F2D36` |
| `accent-subtle` | Active nav item pill, selected row | accent text 20% | accent text 8% |

The accent is a crimson, `#E12D46`, the centre of the banner gradient. It is both the decorative accent and the button fill: white on it is 4.50:1, which is AA with no headroom. That was a deliberate trade for a brighter accent, and the audit enforces it so a future edit cannot slip below.

The vivid fill cannot be used as text on cream, so the accent is two tokens rather than one. Accent text is tinted on dark (`#E48E96`, 7.1:1 on a card) and shaded on light (`#D41A3B`, 4.50:1 on the page well, 4.62:1 on the chrome, 5.24:1 on white).

The active nav item is the same in every product: emphasis text, a pill of `accent-subtle`, and a 3px bar in `accent-text` inset 6px from the left.

Budget: at most one accent fill per view. If a screen has two primary buttons, one of them is secondary.

**Links in tables and lists keep their text colour.** Accent text marks a link inside running text, where colour is the only thing setting it apart from the words around it. A table or list is different: every row's name opens that row, so the position already says "this opens", and a column of accent turns the most-read column on the page into the loudest one. A name that opens its record keeps the role it would have unlinked, usually `body-strong` in `content-emphasis`. Any other linked cell (an account name in a requests table, a person) stays `body` in `content-default`. On hover the link underlines and takes `accent-text`. A header action that opens a fuller view ("Open queue →") is `control` in `content-default`, with the same hover. Accent text stays correct for a link inside a sentence, in a table cell or anywhere else. `talos-audit` flags accent text standing alone in a table cell.

### Status

Eight roles per state, because a status hue does different jobs at different contrasts.

- `status-<state>-default` is the hue as a **graphic**: a dot, a glyph, a progress fill, the edge on a status card. It meets 3:1 on the page, the chrome, the card and its own chip (WCAG 1.4.11), and on light it is as light as that allows, so a graphic is not held to text contrast it doesn't need.
- `status-<state>-chart` is the hue as a **chart segment**, beside a legend or label that carries the number. On light it is lighter than `-default` and holds 2:1 on the card, so a state chart reads as one family with the series. On dark it is `-default`.
- `status-<state>-text` is a **label on a normal surface** at 4.5:1.
- `status-<state>-fill` is a **solid** badge or button background, with `status-<state>-on-fill` as its label. On dark it is also the colour edge on large surfaces.
- `status-<state>-subtle` and `-subtle-border` are a **status chip**: `-text` on a pastel with a faint edge of the same hue.
- `status-<state>-surface` and `-border` are a **large status surface**: a callout, banner, or tile.

| State | Text, light | Graphic, light | Chart, light | Text and graphic, dark | Fill | Label on fill |
| --- | --- | --- | --- | --- | --- | --- |
| success | `#1C7A3D` | `#0A9D49` | `#36A558` | `#6FD087` | `#1B8641` | white |
| warning | `#8A6419` | `#B87C06` | `#EBA42C` | `#E6AC3D` | `#F5AE39` | `#1A1A18` |
| danger | `#CC272E` | `#F14F47` | `#E95048` | `#FF5B5B` | `#DE2F2E` | white |
| info | `#676461` | `#837F7C` | `#96918C` | `#BAB7B3` | `#75726F` | white |

Each colour keeps its hue and chroma, with lightness fitted to the contrast its job needs and no darker. Light text is as light as 4.5:1 on its chip and the page allows. On light, text, graphics and chart segments are separate steps. A light-theme chart drawn in text colours comes out dark and muddy, worst in amber. On dark, the light text colour already sits well as a graphic, so one step does all three.

**Amber tops out at mustard as a graphic on light.** 3:1 against a light background caps its lightness whatever the background, and amber is the hue that suffers most, because it is only vivid when it is light. A white page instead of cream would lift it a little, from `#B87C06` to about `#C68706`, still a mustard. That is why chart segments have their own step: a warning segment beside a legend can be the amber it wants to be. There is no blue: the brand palette does not have one, and info is a warm grey.

**Danger is a true red, separate from the accent.** The accent stays crimson for links and primary buttons; danger shifts toward scarlet so a destructive state never reads as a link. Light reds drift toward coral on dark, so dark danger text sits at the most neutral red that still passes on its chip.

**Large surfaces are two treatments, one per theme.** On light, the surface is a pastel mixed in OKLab from the fill into white (success 12%, warning 22%, danger 10%) with a border at 45% of the fill (92% for warning, see below). On dark, a tinted surface cannot get light enough without costing the text on it contrast, so the surface is neutral (the card for callouts, `surface-hover` for tiles inside a card), the border is the inert hairline, and the state is carried by a 3px edge in the fill: on the left for callouts, on top for tiles. Info is neutral in both themes and takes no edge. In every case, body text stays `content-default`, the bold title takes `-text` and the icon takes `-default`.

**A status edge on a card or row is `-default`, in both themes.** A card that stands for a record (a cluster, an account) can carry its worst state as a 3px edge on the left, beside the chip that names it. Unlike a callout, the card is not a status surface: it stays the card on the card's border, and the edge is a graphic summarising one of the things inside it. So it takes the graphic step. The fill would not do on light, where the warning fill is 1.9:1 on a white card. A card with no state worth flagging keeps `border-strong` on that edge rather than losing it, so a grid of cards stays aligned. Success is usually not worth an edge: if every healthy card is green, the amber one stops standing out.

**Chips match the surfaces.** A status chip is the light pastel with an edge mixed from the fill, and on dark a pastel at the dark mix (success 26%, warning 20%, danger 20% into the card) with an edge mixed into the card. Neutral chips are the hover grey with no edge. Worst chip ratio: 5.21:1 light (info), 4.69:1 dark (danger).

**Edges are fitted to a contrast, not a mix.** A chip's edge holds 1.3:1 against its own pastel and a light surface's border holds 1.5:1 against its surface, and the audit enforces both. A fixed mix leaves amber's edges invisible, because amber is so much lighter than green or scarlet: at the 30% that gives green a clear edge, amber's is 1.05:1. So the mix differs by colour. On light the chip edge is 32% for success, 63% for warning and 30% for danger; on dark it is 46%, 40% and 40%. The mix percentages are recorded on each primitive.

### One colour per state

A state has one colour everywhere it appears. If degraded is amber in a status pill, it is amber in the chart above it, in the glyph beside the count, and in the row's edge. The pill is the reference, because it is where the word sits next to the colour, so a product that has to choose looks at its pill first and draws everything else to match.

Two consequences follow. A chart cannot give two states different colours when their pills share one: scaling and destroying are both in progress, so both are info in the pill ([Iconography](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md#state-glyphs)), and a chart that wants to show both merges them into one segment under a shared label rather than inventing a second grey or borrowing a series colour. The reading is coarser and it is honest; a colour the pill never uses would tell the reader there is a state that does not exist. And a state that reads as an error in one place cannot read as progress in another: a cluster being destroyed on purpose is in progress, so it is info in the pill and info in the chart, not danger in either.

### Series and categories

Eight data colours, `series-1` to `series-8`, for things that have no good or bad meaning: the series in a chart, and the marker on a category chip. They are graphics only. None of them is used as a text colour, fills a chip, or stands in for a status. On dark each reaches 3:1 on every surface charts are drawn on. On light a chart fill is held to 2:1 on the card, under a [contrast exception](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#contrast-exceptions) that depends on its reading never being carried by colour alone: every segment has a legend entry or a label, and a ring whose empty part is the reading outlines its track (below). Holding light chart fills to 3:1 forces every hue to a mid-tone, where orange turns brown and gold turns mustard, and the set stops reading as a family.

**Lightness follows the hue.** On light, the eight run at one chroma (0.15) with a lightness that follows each hue's natural weight: magenta deep (OKLCH 0.55), orange, violet and gold light (0.70 to 0.76), blue, teal, green and slate between. Blue is lifted a step above where its weight alone would put it (0.62) because even an 8px marker dot loses much of its perceived chroma, and a deep blue dot reads as black. A palette forced to one lightness looks like paint chips and collapses under colour blindness; one that follows the hues reads as a family, and the lightness spread is what keeps the first six apart for protanopes, deuteranopes and tritanopes.

**Labels on a series fill** (a segment of a stacked bar wide enough to name itself) take `on-series-N` for series N. On dark every series is light and takes the dark label. On light, magenta takes white and the rest take near-black. Every series reaches 4.5:1 with its label, so no drop shadow or outline is needed. A segment too narrow for its label leaves it to the legend.

**Syntax colours are not series on light.** Syntax is text and needs 4.5:1, so it takes deeper steps of the same hues (`categorical.light-text`). Sharing one palette is what made light charts dark: every series was held to text contrast.

| Role | Hue | Dark | Light |
| --- | --- | --- | --- |
| `series-1` | Blue | `#6DADFF` | `#4087DE` |
| `series-2` | Orange | `#FEB98F` | `#E6803B` |
| `series-3` | Teal | `#04A19B` | `#04A19B` |
| `series-4` | Magenta | `#EB88C2` | `#AC4785` |
| `series-5` | Violet | `#D3BDFE` | `#B993FB` |
| `series-6` | Gold | `#A98904` | `#D3AD1B` |
| `series-7` | Green | `#74C16C` | `#4A9C42` |
| `series-8` | Slate | `#C6CBD1` | `#8D9399` |

**Use them in order.** A chart with three series takes 1, 2 and 3, so the same position means the same colour everywhere. The order is what makes the palette work for colour-blind readers: lightness alternates across three levels, so the first six stay apart under protanopia, deuteranopia and tritanopia even where their hues collapse. Seven and eight do not reliably separate from the rest, so a chart past six series labels every one directly rather than relying on a legend. Past eight, fold the tail into `series-8` as "Other". Slate is last and near-neutral for that reason.

**Why these hues.** There is no red, because red is the accent and danger. Blue leads because no status and no accent uses it: the brand has no blue and info is grey, so a blue series cannot be mistaken for a status. Green sits seventh because it is the hue nearest success.

**States are not categories.** A chart whose series are states (healthy against failing, used against over quota) takes the status `-chart` colours instead. A series palette on a state chart turns an alert into decoration, and a status palette on a category chart turns decoration into an alert. A series colour never stands in for success, warning or danger.

The test for which palette a chart takes: **would a reader want to act on one of the segments?** A bar that splits a fleet into "in a cluster", "free" and "pending" is a partition of a whole, and none of those is better than another, so it takes `series-1`, `-2`, `-3` in order. A bar that splits the same fleet into "healthy", "degraded" and "unreachable" is a set of states, and it takes the status `-chart` colours. When one chart mixes both (a state chart with an "other" or "remaining" segment), the neutral remainder is `series-8`, so it stays quiet beside the states.

**Tracks and grids.** A ring or bar fills over `surface-inert`. Where the track's own extent matters, as in a ring whose empty part is the reading, outline it in `border-control`. Axis labels are `content-muted` in the `annotation` type role, and gridlines are `border-subtle`.

**Category chips.** A label with a category but no state is the neutral filterable chip from the table below, with an 8px dot in its `series-N` before the text. The dot carries the category; the chip stays neutral, because the pastel pill means status.

## Typography

Inter for UI and headings. JetBrains Mono as the machine voice: code, identifiers, versions, node names, and uppercase tracked labels.

The scale is dense on purpose. Base is 14px, not 16px, because these are operator consoles where a table row matters more than reading comfort at arm's length.

| Step | Value | Use |
| --- | --- | --- |
| `2xs` | 10px | Tracked uppercase labels only: rail group headings, environment badges |
| `xs` | 11px | The floor for everything else: dense metadata, stat labels, chart axis labels |
| `sm` | 12px | Chips, badges, captions, timestamps |
| `base` | 14px | Body, tables, inputs, nav, buttons |
| `md` | 16px | Card titles |
| `lg` | 20px | Between card titles and page titles; no fixed role yet |
| `xl` | 24px | Page titles, list and detail pages alike; stat figures |
| `2xl` | 30px | Display; not used in the consoles today |

**Nothing a person reads goes below 11px.** 10px is only for uppercase text with tracking, where the capitals and spacing carry it. Chart libraries default their axis labels to 8 or 9px; set them to the `annotation` role, 11px.

Every size is on the scale. A 13px or 10.5px value is off the scale the same way an 18px padding is off the spacing menu.

Application code picks a **type role** rather than a size. A role names what the text is (`body`, `meta`, `label`, `overline`, `annotation` and nine others) and resolves to one size, weight, line height and face. [Type roles](https://github.com/siderolabs/talos-design-system/blob/main/docs/type-roles.md) has the full set, the decision order, and worked examples.

**No italic in UI text.** Inter has no italic, and a browser asked for one slants the upright face, which reads as a rendering fault. Emphasis is weight or colour, and a disabled or placeholder state is its colour role. The one italic is the code comment, which JetBrains Mono draws properly.

Weights are 400/500/600/700. Line height is `tight` 1.25 for headings, `base` 1.5 for body and tables, `relaxed` 1.65 for prose.

Both faces ship with the token package as woff2 and are served by the product, never fetched from Google at runtime. A product that loads its type from a CDN loses it in an air-gapped install, and loses it quietly: the page falls back to a system font and still works, so the report never comes.

### Choosing a role

Ask these in order and stop at the first yes. The order matters: a number inside a badge is a badge, not a stat, and a link inside a chart legend is an annotation.

1. **Is it drawn inside a chart or diagram?** `annotation`.
2. **Does it name the page?** `page-title`. **Does it name a card, panel, modal or section?** `section-title`.
3. **Is it a headline number that a tile or card exists to show?** `stat`.
4. **Is it inside a chip, pill or badge?** `badge`.
5. **Can you click it, and is it not part of a sentence?** `control`. A link inside a sentence keeps the sentence's role and only changes colour. A name in a table or list that opens its record is not a control either: it keeps the role it would have unlinked (step 10) and its text colour ([Links in tables and lists](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#accent)).
6. **Is it uppercase and tracked, grouping or captioning other content?** `overline`, or `overline-mono` in the machine voice.
7. **Does it name a value that sits beside or below it?** `label`.
8. **Is it multi-line code, config or log output?** `code-block`. **Is it an identifier standing on its own?** `mono`.
9. **Is it about something else next to it, rather than content in its own right?** `meta`.
10. **Otherwise it is content.** `body`, or `body-strong` if it is what identifies the row or record.

### Cases that look ambiguous

**A timestamp is `body` in a table cell and `meta` under a name.** The test is whether it is content in its own right or text about something next to it. A column called "Age" makes the age content.

**A key/value panel is `label` and `body`, not `label` and `body-strong`.** `body-strong` marks the one thing that identifies a row or record. The values in a detail panel are all equally the record's content, so none of them is bold. An action column in an audit log ("fleet.poll") is an identifier, so it is `mono` at 12, not a bold or body-sized code face.

**A number is `stat` only when a tile exists to show it.** A count in a table cell is `body`, a count in a tab is `badge`, a count in a sentence is whatever the sentence is.

**Code inside a sentence keeps the sentence's size.** Switch the face to `--talos-font-mono` and leave size and line height alone. Only standalone identifiers take `mono`.

**A detail page's name is a `page-title` wherever it sits.** A header card, a breadcrumb row or a hero band doesn't change what the text is.

**Placeholder text is `body`.** It sits in the input and has to read at the same size as the value that will replace it. Its colour is `content-muted`.

**Avatars, logos and wordmarks have no role.** They are graphics that happen to contain letters, and they size with the component that draws them.

## Layout

Seven named steps, all multiples of 4. Pick the role, never the number.

| Step | Value | Use |
| --- | --- | --- |
| `micro` | 4px | Inside a control: icon to label, chip and badge padding |
| `tight` | 8px | Button padding, between tightly related controls |
| `snug` | 12px | Between related elements in a group |
| `compact` | 16px | Dense content: table cells, list rows, toolbars |
| `base` | 24px | The default gutter: card padding, grid gaps |
| `section` | 32px | Between sections of a page |
| `major` | 64px | Page-level separation |

A value that is not on this menu is a design question, not a CSS decision. Bring it to the token repo as an issue rather than writing `padding: 18px`.

2px is deliberately not a step. A component that needs it (a hairline gap in a segmented control, say) builds it in, and should first check whether it does. Values the products use today that the menu drops: 2 goes away, 6 moves to 4 or 8, 10 to 8 or 12, 14 to 12 or 16, 20 to 24.

`compact` is new relative to the scales the products shipped before this package. Density is a feature in infrastructure tooling, screen real estate is not to be wasted, and a menu that jumps 12 to 24 forces dense tables into the wrong step.

### Navigation grammar

The products have drifted most here, and tokens do not fix it.

**The rail navigates collections and global surfaces. Tabs navigate facets of one object.** Rail items take you to a list (All VMs, Hosts, Clusters) or a global surface (Dashboard, Settings). Tabs on a detail page take you to a facet of the single thing you drilled into. Both halves are legitimate and most operator consoles work this way; what breaks is mixing them.

When a noun appears in both navs, it is the same noun at two scopes: the rail item is the fleet-wide view, the tab is this object's slice. Scope must be visible from the page itself, through the breadcrumb and title, not inferred from how you arrived.

**One global home per noun.** If Backups is reachable from two different rail sections, one of them is wrong.

**Tab budget: ten.** Past ten, group them. Fifteen ungrouped tabs is a second navigation system with no hierarchy, and at 1024px most of it ends up in the [More menu](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#narrow-screens). Group by concern (Protection holding snapshots and backups, Observability holding metrics and alerts and events and logs) or move to a two-level detail layout.

**Names mean one thing.** "Cluster" currently means a cabinet of hosts and a Kubernetes cluster in the same rail. Qualify both rather than neither.

**A wizard's footer holds still.** Back sits at the left edge and the forward button at the right, each in its own slot, so neither moves when the other appears or changes its label. On narrow screens the stepper can stack above the buttons, but the buttons stay one full-width row with a slot at each end. Between steps the forward button stays where it is and is disabled while the next step loads. When the last page is the result, such as a schematic and its downloads, the right slot is empty and focus moves to the page heading. When the reader still has something to do there, the slot holds that action, named by [its verb](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#actions).

### Narrow screens

As a page narrows, some things give way and some never do. Nothing an operator uses to tell one object from another is cut off, and nothing scrolls sideways unless it is a grid meant to be read across.

**Measure the room a thing has.** The sidebar and any panel beside the content change how wide a table or a tab row is, so the same window can need the narrow layout on one page and the wide one on the next. Tables and tab rows measure themselves. The detail page header is the exception: it changes at a window width of 40rem (640px), together with the page scroll, so that band never shows half of each layout. Tailwind calls that width `sm`.

**An identifying name wraps.** A cluster, machine or VM name is how an operator tells one object from the next, and the part that differs is usually the end ("worker-03", "guest-os-2"). An ellipsis at the end drops that part. A name that titles a page, or identifies a row in a list of records, wraps onto as many lines as it needs, and the row grows to hold it. It breaks inside a word only when one word is wider than the line, so a hyphenated name breaks at its hyphens first.

**Some places stay one line.** A sidebar item, a closed select, a menu item and a chip may shorten their text. A shortened name keeps its end. A shortened ID keeps its start, which is why a UUID in a breadcrumb can show only its first characters. The full string stays the element's accessible name, and the page it leads to shows it whole.

**Text about a record wraps too.** An error or status message under a row stays whole, selectable and copyable, as [Messages](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#messages) asks. A tooltip is not a place to put it, since a keyboard or a phone can't reach one.

**A detail page's header stacks below a 40rem window.** The parent becomes a breadcrumb on its own line, in `meta`, with no separator. The object's name is the title, in `page-title`, and shares its line with one actions menu at the end, since those actions act on what the title names. Where the title is a switcher, as Omni's machine name is, it stays a switcher at the `page-title` size and wraps like any title. An identifier under the title, such as the machine UUID, stays in the header.

**Below that width the page scrolls as one.** Only the top bar stays put. The header and the tabs scroll away with the content, because pinned above it they take a large share of a phone's height. A new tab opens at the top of the page. A [wizard's footer](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#navigation-grammar) still stays on screen.

**Tabs that don't fit go into a More menu** at the end of the tab row. The row measures itself at every width, so it never wraps and never scrolls sideways. If the active tab would fall into the menu, it takes the last visible slot, and that slot has to fit it. The menu lists only the tabs not showing, as the same links the tabs are, and its button is named for what it opens ("More tabs"). Grouping and the [tab budget](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#navigation-grammar) keep the menu short.

**A segmented control that switches sub-pages becomes a select** when its segments would wrap or scroll. The select is titled with the group's name.

**A list of records stacks** when its columns no longer fit the room it has. Each row becomes an item in one bordered list. The name comes first and wraps, then the status and the other fields, then the actions. Containers and VMs put the status chip on the name's line. A machine row in a cluster's machine list is its own layout, used at every width: the name on its own line, the state in words under it. Stack where each row is one record with a handful of fields. A wide grid meant to be read across, row against row, keeps its columns and scrolls sideways inside its own frame.

## Elevation & Depth

`shadow-card`, `shadow-dropdown`, `shadow-modal`. Elevation is carried by the surface ladder first; shadows are a secondary cue, deeper in dark mode because brightness alone cannot convey lift on a near-black canvas.

`shadow-focus` is the focus ring. It is never removed without a replacement, and `outline: none` without one is a defect. The ring is applied on `:focus-visible`, not `:focus`, so a mouse click does not draw it, and it is applied once, in a base rule, rather than per component: a product that suppresses the browser outline on a component then has to remember to draw the ring there too, and the places it forgets are the ones nobody tabs through while developing. Where a component already carries a `ring` or `shadow` (a selected segment, a raised card), the focus ring is drawn with `outline` in the same colour and offset instead, so the two do not fight over one property.

| Token | Dark | Light |
| --- | --- | --- |
| `--talos-shadow-card` | `0 1px 3px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.04)` | `0 1px 3px rgba(26, 26, 24, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.02)` |
| `--talos-shadow-dropdown` | `0 4px 16px rgba(0, 0, 0, 0.5)` | `0 4px 16px rgba(26, 26, 24, 0.12)` |
| `--talos-shadow-modal` | `0 8px 32px rgba(0, 0, 0, 0.6)` | `0 8px 32px rgba(26, 26, 24, 0.16)` |
| `--talos-shadow-focus` | `0 0 0 3px rgba(225, 45, 70, 0.35)` | `0 0 0 3px rgba(225, 45, 70, 0.30)` |

## Shapes

Radii are in the tokens above, as `--talos-radius-<step>`.

### Borders

Hairlines, not weight. One width, `1px`, and separation comes from the surface ladder rather than from heavy rules.

`border-edge` (3px) is a colour bar, not a border: the status edge on dark callouts and tiles, the status edge on a card or row in either theme, and the active nav marker. It is never a neutral separator.

`border-subtle` (6%) for internal dividers and table rows, `border-default` (8%) for card and input edges, `border-strong` (14% dark / 16% light) for hover and emphasis, `border-accent` for an active tab underline or a focused input, `border-focus` for the keyboard focus ring where it has to be an outline (see Elevation and focus).

These are translucent and well below 3:1 by design. That is allowed: every component they appear on is identifiable without its border.

`border-control` is the exception, for a control whose edge is the whole affordance: an unchecked checkbox or radio, a switch track, the outline of a chart track. It is white at 36% on dark and black at 44% on light, which reaches 3:1 on every surface in the ladder (WCAG 1.4.11), and the audit enforces it. It is not a heavier card or input border. Inputs are identifiable by their fill, placeholder and label, and keep `border-default`. If a component needs a 3:1 edge and is not one of these, that is a design question.

## Voice & Content Strategy

The products have drifted in their words as far as in their colours. Omni and Talos Director write some buttons in title case and others in sentence case, sometimes on the same page. Omni's cluster overview formats memory in binary units and storage in decimal ones side by side, and its audit log writes dates day first while the overview writes them year first. None of that is visible to the lint, so the rules here are phrased as tests a reviewer can apply to a string.

This section covers what the interface says: titles, labels, buttons, messages and the formatting of values. Documentation prose follows the [documentation style guide](https://github.com/siderolabs/docs/blob/main/contributing-guides/style-guide.md), which already quotes interface labels in sentence case. The words for states are separate open work, noted under [What colour means](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#what-colour-means).

### Tone

An operator reads these screens while something is wrong. Write plainly and specifically, and say the same thing the same way every time. No exclamation marks, no apologies, no "Oops", and no "successfully": "Bootstrap manifests updated" says everything "Bootstrap manifests updated successfully" does.

### Capitalisation

**Sentence case for everything the interface says.** Page and section titles, buttons, tabs, nav items, menu items, column headers, form labels and toasts capitalise the first word and proper nouns, and nothing else: "Create cluster", "Download installation media", "Machine user labels".

Two reasons, both particular to infrastructure. The vocabulary is full of names with their own casing (etcd, talosctl, kubectl, KubeSpan, iSCSI), and title case forces them into shapes that are wrong: Omni has a button reading "Trigger Manual Etcd Backup". And title case needs a decision for every short word, which is how Omni came to have both "Failed to Update" and "Failed To Update". Sentence case has one rule.

- **Proper nouns keep their casing.** Products as published (Talos Linux, Omni, Talos Director, Image Factory), upstream projects as they write themselves (Kubernetes, etcd, Helm, KubeSpan), and acronyms in capitals (ID, API, VM, CIDR, CVE, SBOM). "ID", never "Id".
- **A resource kind is a common noun in a sentence** ("3 deployments", "the machine config"). It keeps its API casing only when it names the kind itself, in the mono face: `MachineConfig`, `VirtualMachineConfig`.
- **Uppercase labels are written in sentence case.** The `overline` roles uppercase their text with a transform, so the source string stays "Control plane" and a screen reader or a copy and paste gets ordinary words.

### Names for things

[Names mean one thing](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#navigation-grammar) applies to every word, not only to nav items. Where two words are both in use, each keeps its own meaning and they are never swapped for variety. Omni's pair is the model: a machine is the computer Omni manages, physical or virtual, and a node is that machine in its role in a Kubernetes cluster. A page that uses both is talking about two different things.

Codenames, repository names and internal project names never reach the interface.

An interface label is also documentation. The docs quote it in bold so a reader can find the button, so renaming a label is a docs change in the same release.

### Actions

**A button is a verb, with its object when the page doesn't already make it obvious.** "Create cluster", "Revoke key", "Copy schematic ID". Never "OK", "Submit" or "Yes", which send the reader back to reread the question.

Each verb means the same thing in every product:

| Verb | Means | Example |
| --- | --- | --- |
| Create | Makes a new object | Create cluster |
| Add | Puts an existing thing into a group or list | Add machines |
| Remove | Detaches something without destroying it | Remove machine, from a cluster |
| Delete | Removes a record or setting for good | Delete service account |
| Destroy | Tears down something that runs, and releases what it ran on | Destroy cluster |
| Revoke | Ends a credential's validity | Revoke key |
| Edit | Opens an object's settings for change | Edit config patch |
| Save | Commits changes made on the page | Save |
| Shut down, Reboot, Power on | Change a machine's power state | Shut down |
| Start, Stop | Change whether a workload runs | Start VM |

"Shut down" is the verb and "shutdown" the noun, so the button reads "Shut down".

**A confirmation names the object and the consequence.** The title is the question with the object in it ("Destroy cluster prod-eu-1?"). The body says what will happen and what can't be undone. The confirming button repeats the verb ("Destroy cluster"), never "Yes" or "Confirm", and the other button is "Cancel". A destructive button's colour is in [What colour means](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#what-colour-means).

**A wizard's forward button is "Next" until a step does something.** A step that only collects input moves on with "Next". A step that acts takes the verb for what it does ("Save", "Run pre-check", "Start remediation"), never "Done" or "Finished". Where the button sits is in [Navigation grammar](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#navigation-grammar).

### Messages

**Success is past tense and names what changed.** "Cluster prod-eu-1 created", "Key revoked". Name the object whenever the reader might have more than one in flight.

**An error says what failed, then shows why.** The title is the failed action in the reader's terms, starting "Failed to": "Failed to scale cluster prod-eu-1". The underlying error follows verbatim as the detail, selectable and copyable, because operators paste it into tickets and search for it. Never drop the raw error, and never make it the only text. Where the product knows the next step, say it or link to it. Where it doesn't, don't guess.

**Inline warnings and errors are neutral text led by a glyph.** The colour goes on the glyph, not the sentence ([Iconography](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md#where-the-glyph-goes)).

### Empty, loading and unknown

These look alike on screen and mean different things, so the copy keeps them apart.

- **Empty** says what would be here and how to add the first one: a button if the product can do it, or the command if it lives in `talosctl` or `omnictl`, in the mono face and copyable. A list that is empty because of a filter says so ("No machines match these filters") and offers to clear them, rather than repeating the first-run message.
- **Loading** shows the skeleton on `surface-inert` and no copy. An empty-state message that flashes while data loads tells the reader, briefly and wrongly, that they have nothing. An action the reader started keeps its button in place, disabled, with a short line beside it saying what is happening ("Creating schematic").
- **Unknown** is not zero. A count or list the product couldn't fetch takes the unknown glyph and says what couldn't be reached, never "0" or "None".

### Numbers, units and time

- **Binary units for memory and disk**, written KiB, MiB, GiB and TiB, because that is what Talos reports and what Kubernetes requests and limits use. One unit system per product, never both on one page.
- **Bits for network rates** (Mb/s, Gb/s), because that is how links are rated.
- **A space between a number and its unit**: "16 GiB", "250 ms". Percent takes none: "40%".
- **Thousands are grouped** in the reader's locale (`Intl.NumberFormat`), so a count of cores reads at a glance.
- **Relative time for recency**, written out: "3 minutes ago", "2 days ago". The exact time goes in its tooltip.
- **Absolute time wherever someone will correlate it** with logs or another system: detail pages, audit logs, event lists. Year first, 24-hour, in UTC by default and marked as UTC: "2026-11-20 22:36:12 UTC". A product can offer local time as a display setting; a local time then carries its offset ("2026-11-20 15:36:12 −07:00"), never a zone abbreviation, since CST is US Central to one reader and China to another. Day-first and month-first dates mean different days to different readers, since 05/11 is May or November depending on who reads it.
- **Durations take the two largest units**: "25 min", "1 h 20 min", as in a state that has run past its limit ([Iconography](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md#state-glyphs)).
- **Versions are written as the project tags them** (`v1.15.0`), in the mono face like any identifier.

## Components

The system ships no component library. Each product builds its components natively, from the treatments under Colors and the state glyphs here.

### Icons that carry meaning

1. **A shape means one thing.** The circled tick means succeeded, in every product. The bare tick means chosen. Neither stands in for the other.
2. **A state has a shape as well as a colour, and the word stays.** Red and green are the pair most often confused, and they are the pair status leans on hardest. The glyph makes the state readable without its colour and the word makes it readable without the glyph (WCAG 1.4.1). The test: in greyscale, every state on the page still reads.
3. **The glyph names the kind of state, not its colour.** Colour and glyph usually agree, but a colour can cover more than one kind. In progress, off and unknown are all info, so the glyph is what tells them apart.
4. **A glyph beside its word is hidden from assistive technology** (`aria-hidden`), because the word already says it. A glyph with no word needs an accessible name, and a tooltip alone is not one.
5. **Only the in-progress arrows move, and only while something is doing the work** ([Working and waiting](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md#working-and-waiting)). Motion is the loudest thing on a page, so it is kept for the one thing it can say: something is acting right now. A loading spinner is not a state glyph, and it is never the arrows: it is for content the reader has just asked for, such as a download.

### State glyphs

Six kinds. The set is closed: a new state takes the glyph of the kind it belongs to, and a seventh kind is a design question.

| Kind | Means | Shape | Reference | Usual colour |
| --- | --- | --- | --- | --- |
| Succeeded | Done, healthy, ready, applied, true | Circle with a tick | `CheckCircleIcon` | success |
| Failed | Failed, error, not ready, revoked, false | Circle with a cross | `XCircleIcon` | danger |
| Needs attention | Still working, but degraded or at risk, and someone should look | Triangle with an exclamation mark | `ExclamationTriangleIcon` | warning |
| In progress | Changing and expected to settle: booting, scaling, upgrading, destroying, pending | Two arrows in a circle, turning while working ([below](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md#working-and-waiting)) | `ArrowPathIcon` | info |
| Off | Deliberately inactive: off, disabled, powered off, finished, expired | Circle with a bar | `MinusCircleIcon` | info |
| Unknown | The product can't tell: an unreachable source, a machine not yet connected | Circle with a question mark | `QuestionMarkCircleIcon` | info |

Five of the six are circles, told apart by the mark inside. The triangle is the exception on purpose, so the state that wants a look stands out in a column of circles.

A value can take a state glyph when it is a verdict. True and false in a health column are succeeded and failed, drawn in the neutral colour if the product doesn't want them to read as alarms. The shape still says which is which.

**In progress is info.** Colour says whether someone should look, and a change that is going as expected doesn't need anyone. A rolling upgrade that turned every row amber would teach the reader to ignore amber, so the arrows carry the change and the colour stays quiet. This holds whichever way the change is headed: booting and destroying are both info.

A change earns amber when it runs past its limit or puts something at risk while it runs, such as an array rebuilding with reduced redundancy. Either way someone should look, so it becomes needs attention: the triangle in warning, keeping its word with how long it has run or how far it has got ("Rebooting, 25 min", "Rebuilding, 40%"). Amber always comes with the triangle. The product sets the limit for each state and shows it in the tooltip ("Reboots usually finish within 10 minutes"). Limits differ between states and between products because the work does, but the treatment is the same everywhere.

#### Working and waiting

In progress is one kind with one shape, drawn two ways. Turning arrows say something is acting right now, so the arrows turn steadily, once a second, while something is doing the work: upgrading, pulling an image, rebooting, destroying. A state waiting its turn (pending, queued, waiting on an earlier step) keeps them still, so a long queue doesn't become a column of spinners and the motion keeps meaning something. If the product can't tell whether anything is acting, the arrows stay still. A change that runs past its limit takes the triangle, which never moves, so it stops turning.

Whether the arrows turn depends on the state, not on where the glyph sits: a working state turns its arrows in a chip, beside a label and on a count's label alike. Under `prefers-reduced-motion` nothing turns, and the word says the state.

### Where the glyph goes

| Place | Treatment |
| --- | --- |
| Status chip | The glyph at 12px in the state's `-default`, before the word, with 4px of padding before it and 4px between it and the word. It replaces the 8px dot. |
| State beside a label | The same glyph at 12px in the state's `-default`, for an inline indicator such as a connection state on a list row. The word beside it stays neutral. |
| Inline message | A warning or error line in a form or a footer is neutral text led by the state's glyph at 12px in `-default`. The colour sits on the glyph, not the sentence: a paragraph of amber or red text is hard to read, and amber text on light is a dull brown at best. |
| Status count | The number stays neutral, and the glyph sits on its label ([What colour means](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#what-colour-means)). |
| Callout or banner | The same shapes at the callout's icon size, in `-default`: danger takes the circled cross, warning the triangle, success the circled tick. Info and note callouts take a circled "i", which is not a state. |

At 12px, use a solid glyph. Outline strokes blur below 16px.

**A glyph is always drawn in the state's `-default`.** It is a graphic and only has to hold 3:1, which `-default` does on every surface, including the state's own chip and callout. The word beside it takes `-text` in a chip or callout title, and stays neutral elsewhere. On light this puts a lighter glyph beside darker text, which is what keeps a chip from reading as a block of dark green.

## Do's and Don'ts

The system is written to be applied by an agent, so its rules are phrased as tests that can be run against a page rather than as taste. Eight of them explain most of what you will see. The rest, with the values and the exceptions, are in [`docs/style-guide.md`](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md).

1. **Roles, not values.** Code names what a colour is for (`surface-card`, `content-muted`, `status-danger-text`), never a hex or a palette step. Themes swap underneath. ([The two-tier model](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#the-two-tier-model))
2. **Colour means status.** The pastel pill and the coloured word are reserved for a state someone might act on. Anything that is not a state (a version, a count, an ID, a label) loses both and is plain text or a neutral chip. ([What colour means](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#what-colour-means))
3. **Red is spoken for twice**, as the accent and as danger, so it is never decoration, never a chart series, never a syntax colour. Green and amber belong to success and warning for the same reason. ([Accent](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#accent), [Status](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#status))
4. **Categories are not states.** Things with no good or bad meaning (chart series, label groups) take the `series-*` palette, which leads with blue because nothing else in the system is blue. The test is whether a reader would want to act on the segment. ([Series and categories](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#series-and-categories))
5. **One colour per state, everywhere.** If degraded is amber in a status pill, it is amber in the chart above it. The pill is the reference, because it is where the word sits next to the colour. ([One colour per state](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#one-colour-per-state))
6. **Contrast is enforced by the build.** 4.5:1 for text, 3:1 for graphics, every theme, every pair. The one standing exception to the graphics floor is light-theme chart fills, held to 2:1 on the card because a legend or label always carries their value; a chart that relies on colour alone gets no exception. Every exception is listed in `build/contrast.mjs` with a reason, and adding one is an argument, not a way to quiet the check. ([Contrast exceptions](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#contrast-exceptions))
7. **Opacity fades an element, never a colour.** No brightness filters, no ad hoc alpha. A hover or pressed state re-points a role; a disabled composite fades whole. ([Text and icons](https://github.com/siderolabs/talos-design-system/blob/main/docs/style-guide.md#text-and-icons))
8. **A state has a shape as well as a colour.** Every status takes one of six glyphs (succeeded, failed, needs attention, in progress, off, unknown) and keeps its word. The test is whether the page still reads in greyscale. ([Iconography](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md))

Type has its own rules, in [`docs/type-roles.md`](https://github.com/siderolabs/talos-design-system/blob/main/docs/type-roles.md): every piece of text gets a role, and the role resolves onto the scale. Icons that carry meaning have theirs in [`docs/iconography.md`](https://github.com/siderolabs/talos-design-system/blob/main/docs/iconography.md).

### What not to do

- **Don't invent a value.** A size off the scale, a spacing off the menu, or a colour outside the roles is a design question. Leave the closest token in place and raise it.
- **Don't edit tokens to make a product pass.** Changes to this repository go through its own review ([Changing the system](https://github.com/siderolabs/talos-design-system/blob/main/AGENTS.md#changing-the-system)), never through a product migration.
- **Don't reach for primitives.** `--talos-red-5` and the other ramp steps exist so roles can reference them. Application code uses roles.
- **Don't re-decide a product's open questions.** If the product owner lists something as implemented as previewed and still open, implement it as previewed.
- **Don't restructure layouts beyond the guide.** The style guide's navigation grammar and narrow-screen rules say how navigation and a narrowing page behave, and a product follows them when its owner schedules the work. Moving other elements, changing navigation beyond those rules, or reworking a page is a separate conversation.
