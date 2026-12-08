# Changelog

Each release lists two kinds of change. **Act on** is a change to what a component should look like or how it behaves: a product has to change its own code to follow it, and the audit may not notice if it doesn't. **Arrives by itself** is a token value or tooling change that a product picks up by reinstalling.

## Unreleased

Act on:

- **In progress takes info.** Booting, upgrading, scaling, destroying and every other state that is changing as expected take the info colour with the arrows glyph, so amber is left for something someone should look at. A change that runs past its limit, or puts something at risk while it runs (an array rebuilding with reduced redundancy), becomes needs attention: the triangle, in warning. Amber always comes with the triangle. The product sets each state's limit and says it in the tooltip. Everything else that shows a state follows its pill: chart segments, the glyph beside a count, and the 3px status edge on a card or row. In-progress chart segments that used to differ (scaling in amber, destroying in grey) merge into one, and an amber edge on a card for something upgrading goes back to `border-strong`. Iconography, State glyphs; style guide, One colour per state.
- **The arrows turn while something is doing the work.** An in-progress state where something is acting right now (upgrading, pulling an image, rebooting, destroying) turns its arrows steadily, once a second. One that is waiting its turn (pending, queued, waiting on an earlier step) keeps them still. So does one where the product can't tell whether anything is acting, one that has run past its limit and taken the triangle, and every state under `prefers-reduced-motion`. The arrows turn wherever the working state's glyph sits, including on a count's label. In progress stays one kind with one shape, and the other five glyphs never move. A product that drew every in-progress glyph still, as the old rule asked, sorts its in-progress states into working and waiting. Iconography, Working and waiting.
- **Interface copy has rules.** Sentence case for every title, button, tab, label and toast, with proper nouns (etcd, KubeSpan, Talos Director) in their own casing. One meaning per verb across products (remove detaches, delete removes a record, destroy tears down something that runs). Errors lead with "Failed to" and keep the raw error copyable. Empty, loading and unknown are three different states. Binary units for memory and disk, never mixed on one page, and absolute times year first, in UTC unless the reader chooses local time. Nothing checks these, so a product applies them as it touches each page. Renaming a label is a docs change in the same release, since the docs quote labels to find buttons. Style guide, Interface copy.
- **A wizard's footer holds still.** Back takes the left edge and the forward button the right, so neither shifts when the other comes, goes or changes its label. The forward button stays on screen between steps, disabled while the next one loads, and a step the reader started says what it is doing beside it ("Creating schematic"). It reads "Next" until a step acts, then takes that step's verb, never "Done" or "Finished". A last page that is only the result leaves the right slot empty. Omni's installation media wizard groups both buttons on the right, and Talos Director's wizards use four different layouts, so both have work to do here. Style guide, Navigation grammar and Actions.
- **An inline message's glyph is 12px.** A warning or error line in a form or footer is led by the state's glyph at 12px, the same as a glyph beside a label; the guide gave it no size before. `talos-audit` already checks it as a glyph beside its word. Iconography, Where the glyph goes.
- **Narrow screens have rules.** A name that titles a page or identifies a row wraps instead of ending in an ellipsis. A sidebar item, select, menu item or chip that has to shorten a name keeps its end, and an ID keeps its start. Errors and messages under a row wrap rather than living in a tooltip. Below a 40rem (640px) window a detail page's header stacks, with the breadcrumb on its own line in `meta` and the title and one actions menu under it, and the page then scrolls as one under the top bar. Tables and tab rows measure their own width: tabs that don't fit go into a More menu, a segmented sub-page control becomes a select, and a table of records stacks into a list. Omni's container and VM tables already stack (`ResponsiveTable`), and its container errors already wrap. Its machine page header still keeps cluster and machine on one line at one size, its tab row and sub-page control still scroll sideways, and its sidebar ends names in an ellipsis. Style guide, Narrow screens.

Arrives by itself:

- **`talos-audit` checks state glyph size.** A state glyph in a chip or beside its word is 12px, as the iconography guide has said since the glyphs replaced the dot; the audit now reports one that isn't, with the words it sits beside. A glyph is recognised by its `status-*-default` colour. A glyph standing alone isn't checked, nor one of 20px or more (a callout or banner) or 8px or less (the dot), nor whether a glyph is solid or the right shape. It runs with the role checks, so a page that passed before can report findings now. Integration guide, Verifying a page.
- **`dist/DESIGN.md`**, the system in the [DESIGN.md format](https://github.com/google-labs-code/design.md) for AI design and coding tools that can't read this repository: every theme's colour roles, the type roles, spacing and radii as tokens, and the rules from the guides as prose. Generated from `tokens/` and the guides on every build, and checked by the format's own linter in `npm test`. Exported as `@siderolabs/talos-design-system/DESIGN.md`. Integration guide, AI design and prototyping tools.

## 0.10.0

Act on:

- **The UI typeface is Inter**, in place of Manrope. The dependency is `@fontsource-variable/inter`, the family is `Inter Variable`, and `--talos-font-sans` names it. A product that imports `fonts.css` through a bundler needs nothing more. A product that copied the font files (the docs site does) copies Inter's `files/` and licence instead and deletes the Manrope files; the integration guide has the commands. A product that names `Manrope` itself rather than using the token switches to `Inter Variable`. Inter's widths and vertical metrics differ from Manrope's at the same size, so check dense layouts (table columns, chips, truncated labels) by eye, since the audit does not see overflow. The system serves Inter's upright face only, so the no-italic rule stands. Integration guide, Typefaces; style guide, Typography.

## 0.9.0

Act on:

- **The typefaces are Fontsource dependencies**, `@fontsource-variable/manrope` and `@fontsource-variable/jetbrains-mono`, instead of files under `fonts/`, which is gone along with the `./fonts/*` export. The families are now `Manrope Variable` and `JetBrains Mono Variable`, and the font tokens name them. A product that imports `fonts.css` through a bundler needs nothing more. A product that copied `fonts/` (the docs site does) copies the packages' `files/` instead, with the new file names `mintlify.css` expects; a product that names `Manrope` or `JetBrains Mono` itself rather than using the tokens switches to the new names. Integration guide, Typefaces.

Arrives by itself:

- **`no-off-menu-spacing` reports fewer false positives.** A word that starts like a spacing utility (`my-cluster`) is no longer read as one, a class inside markup in a string (`'<div class="p-8">'`) no longer takes the quote with it, and the Tailwind v4 trailing `!` (`p-0!`) is stripped. A product with these in its suppressions baseline can drop them.

## 0.8.0

Act on:

- **Stylelint covers every stylesheet**, not only SCSS: plain CSS (a Tailwind entry file included), SCSS and Vue `<style>` blocks. A product, Tailwind or not, runs it over every stylesheet kind it has, for example `stylelint "src/**/*.{css,scss,vue}"`, and records what it finds in its suppressions baseline. The SCSS and Vue syntaxes ship with the package, so a product that installed `postcss-scss` or `postcss-html` and set `customSyntax` for them can drop both. Integration guide, Enforcement.

Arrives by itself:

- **TypeScript declarations** for the `eslint`, `stylelint` and `audit` entry points, so an `eslint.config.ts` needs no `declare module`. A typed stylelint config spreads the shipped one rather than listing it in `extends`; the integration guide has the shape.
- **`no-raw-color` ignores HTML character references** such as `&#8230;` and text inside comments, which it used to report as hex colours.

## 0.7.0

Act on:

- **No italic in UI text.** Manrope has no italic, and a browser asked for one slants the upright face. Emphasis is weight or colour, and a disabled or placeholder state is its colour role. Code comments stay italic, now in JetBrains Mono's own italic. Style guide, Typography.
- **`fonts.css` points at `../fonts/`**, the package's own layout, so a bundler that imports it from the package serves the files with no copying. A product that copied `dist/fonts.css` somewhere and put the fonts beside it re-points its `url()`s.

Arrives by itself:

- **`tailwind-spacing.css`**, the spacing steps as Tailwind utilities and nothing else, for a product adopting spacing before type. Imported beside `tailwind-colour.css`. Integration guide, Tailwind v4 consumers.
- **`talos-migrate-spacing`**, which renames Tailwind spacing utilities that are already on a step (`p-4` to `p-compact`) and lists the ones between steps. A product using `tailwind-merge` adds the step names to its config; the integration guide has the snippet.
- **Cyrillic, Cyrillic Extended and Greek** for both typefaces, and **JetBrains Mono italic**. 15 files, 186 kB in the package; a page downloads only the subsets its characters need, so an English-only page fetches the same two files as before.

## 0.6.2

Act on:

- **A chart whose segments are states takes `status-*-chart`**, not `-default`. This was the intent when `-chart` arrived in 0.5.0, but three sentences in the style guide and `AGENTS.md` still said `-default`. Only light changes: there `-chart` is the lighter step that sits with the series (warning `#EBA42C` rather than mustard `#B87C06`). On dark the two are the same colour.

## 0.6.1

Act on:

- **A status chip that needs an action stays a chip.** The action (mute, acknowledge, retry) is a separate neutral control beside it, and a muted item stops being a status. Style guide, "When a status needs an action".
- **Links in tables and lists keep their text colour.** A record name that opens its record stays `body-strong` in `content-emphasis`; other linked cells stay `body` in `content-default`; hover underlines in `accent-text`. Style guide, Accent.
- **A status edge on a card or row is `status-*-default` in both themes.** Style guide, Status.
- **Key/value values are `body`, not `body-strong`**, and an audit log's action column is `mono`. Type roles, worked examples.

Arrives by itself:

- `talos-audit` gains a `roles` check, on by default: status chips that are the whole of a button or link, and accent text standing alone in a table cell. A page that passed 0.6.0 can report findings here without any of its code changing.
- `AGENTS.md` has an upgrade procedure.

## 0.6.0

Act on:

- Nothing required. **Dim** is an optional second dark theme; a product that offers it adds a fourth choice to the theme menu.

Arrives by itself:

- `[data-theme="dim"]` in `tokens.css`, and dim entries in the SCSS and JSON outputs.

## 0.5.0

Act on:

- **Theme choice is a Light, Dark and System menu** from one icon button at the right end of the top bar, default System, stored under `theme`, applied before first paint. A two-state toggle does not qualify. Style guide, "Choosing a theme".
- **Status chips carry a glyph, not a dot.** Six state glyphs in `docs/iconography.md`; the dot stays only for levels, chart legends and category chips. Marker dots are 8px, not 6px.

Arrives by itself:

- On light, `status-*-text` is lifted and `status-*-default` becomes a separate, lighter graphic step (warning `#B87C06`, success `#0A9D49`, danger `#F14F47`). Anything drawn in `-default` gets lighter.
- Light series colours refitted. Chip edges and light status surface borders fitted to a contrast floor.

## 0.4.0

Act on:

- **A selected segment is a neutral thumb**: `surface-inert` on a `surface-inset` track, `border-strong` ring, `content-emphasis` label. Not the accent fill, which now means something is switched on.
- **Charts take `series-1` onward in order**, and code highlighting takes the `syntax-*` roles.

Arrives by itself:

- New roles: `series-*`, `on-series-*`, `syntax-*`, `highlight-*`, `border-control`, `border-focus`, `surface-scrim`, `shadow-focus`.

## 0.3.4

Arrives by itself:

- `tailwind-colour.css`, a colour-only Tailwind theme for products adopting colour before type and spacing.
