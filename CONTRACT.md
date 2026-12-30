# UI consumer contract

> **Summary:** the complete public contract of `@nuxt-layers/ui`: accessible, localisable Vue/Nuxt presentation components, safe rich-text drawing and descriptive component metadata. UI holds no business state, makes no network calls and grants no access. A consumer needs no other document.

## Status

| | |
|---|---|
| **Lifecycle** | **Target contract.** Part of it is implemented; it is not evidence of release or verification |
| **Artefact** | `ui`: presentation artefact, a Nuxt layer |
| **Package** | `@nuxt-layers/ui` |
| **Contract** | `UI`, version `1.0.0-target` (compatibility version `1`) |
| **Implemented** | Package `0.1.0` on `master` provides the subset in the table below |
| **Released** | No |
| **Verified** | The target contract is not verified |
| **Canonical records** | The approved UI conceptual design and this contract. The implementation is built from them; existing code is not an authority |
| **Discovery interfaces** | `component-library`, `interaction-primitives`, `rich-text-rendering`, `component-metadata`, `internationalisation-resources` |

### Implemented package compared with this contract

| Area | Available on `master` as specified | Differs or not yet available |
|---|---|---|
| Entry points (Install) | `.`, `./metadata`, `./tailwind.css`, `./capability` and the eleven *established* component subpaths | `./contracts`, `./errors`, `./context`, `./i18n/*` and every *added* component subpath |
| Established components | `UiButton`, `UiInput`, `UiSelectMenu`, `UiTable`, `UiBadge`, `UiAlert`, `UiEmptyState`, `UiSurface`, `UiWorkspace`, `UiAdaptiveRow`, `UiNavigation` | `UiSurface` renders any runtime `as` value; `UiSelectMenu` does not detect duplicate or empty keys; `UiNavigation` does not enforce one current item; `UiTable` has no sorting or selection |
| Added components, `UiRichText` | | None of them exists |
| Messages, context, diagnostics, error catalogue | | None of them exists |
| Component metadata | The eleven established components | Added components and properties |

Code against this contract. Use a test double (see *Test doubles*), never a permissive stub, for what is missing.

Words follow their RFC 2119 meaning: **must** is mandatory, **should** recommended, **may** optional.

## Contents

[Purpose](#purpose-and-boundaries) · [Install](#install) · [Settings](#settings) · [Host passes](#host-passes) · [Client and server functions](#client-and-server-functions) · [Permissions](#permissions) · [Screens](#screens) · [Headless surface](#headless-surface) · [Provided to and consumed from others](#provided-to-and-consumed-from-others) · [Test doubles](#test-doubles) · [Verification](#verification) · [Compatibility](#compatibility) · [You will hit this](#you-will-hit-this) · [Open reconciliation](#open-reconciliation)

## Purpose and boundaries

| UI owns | UI never owns or does |
|---|---|
| Generic component behaviour, public component types and local interaction state | Semantic tokens, themes, contrast validation or appearance preferences (Theme Manager) |
| Keyboard, focus, reflow and accessibility behaviour of its components | The application shell, branding, routes, journeys, account or tenant context (host) |
| Safe drawing of rich-text trees | The rich-text format, parsing or tree rules (Rich Text); editing (Content Editor) |
| Its interface messages and presentation error codes | Domain data, rules, decisions, permissions, execution or outcomes (the presenting owner) |
| Descriptive component metadata | Page composition or block registration (Page Builder); Help discovery; reference resolution; diagnostics storage |

A component shows what it is given and reports what the user asked for. An emitted event is an **intent**, never proof that anything happened.

## Install

```json
"@nuxt-layers/theme-manager": "github:nuxt-layers/theme-manager#master",
"@nuxt-layers/error-normalisation": "github:nuxt-layers/error-normalisation#master",
"@nuxt-layers/ui": "github:nuxt-layers/ui#master"
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  extends: ['@nuxt-layers/theme-manager', '@nuxt-layers/ui'],
  css: ['~/assets/css/main.css'],
})
```

```css
/* app/assets/css/main.css: the host's one Theme Manager stylesheet entry */
@import '@nuxt-layers/theme-manager/presentation.css';
@import '@nuxt-layers/ui/tailwind.css';
```

Add `"@nuxt-layers/rich-text": "github:nuxt-layers/rich-text#master"` to use `UiRichText`. Nothing else changes: UI registers the component when that package and `zod` 4, which the host supplies, resolve, and does not register it otherwise.

- UI is composed once. There is no plugin to call, initialisation, readiness, migration or shutdown.
- Nuxt, Vue and Vue Router are host peers. The layer adds no other component framework, theme, CSS reset or font.
- Use components by name in templates or import them from Nuxt's `#components`. These are the supported typed imports.
- `tailwind.css` only declares where UI's utility classes are. It defines no token. A relative `@source` to the installed package's components is not a supported substitute.
- A consumer's lockfile records resolved revisions; hosts follow `master` during development.

A missing or incompatible Nuxt or Vue fails composition. A component name already registered by another layer must be resolved by the host before release; UI does not rename silently.

### Entry points

| Entry | Gives | Framework |
|---|---|---|
| `.` | The Nuxt layer | Nuxt |
| `./contracts` | Every public type, `UI_LIMITS`, `UI_MESSAGE_DEFAULTS` | None |
| `./errors` | `uiErrorCatalogue`, `normaliseUiError` | None; needs Error Normalisation |
| `./context` | `provideUiContext`, `useUiContext` (also auto-imported) | Vue |
| `./metadata` | Component metadata JSON | None |
| `./i18n/*` | Message catalogues | None |
| `./tailwind.css` | Utility source discovery | Tailwind CSS |
| `./capability` | Capability declaration JSON | None |

Each component also has a subpath: `./button`, `./input`, `./select-menu`, `./table`, `./badge`, `./alert`, `./empty-state`, `./surface`, `./workspace`, `./adaptive-row`, `./navigation` (**established**), and `./field`, `./field-group`, `./textarea`, `./checkbox`, `./radio-group`, `./select-list`, `./search-select`, `./dialog`, `./confirm-dialog`, `./menu`, `./disclosure`, `./tabs`, `./tooltip`, `./list`, `./pagination`, `./progress`, `./status`, `./toolbar`, `./link`, `./image`, `./context-marker`, `./rich-text` (**added**). These subpaths identify component source for discovery. Direct TypeScript imports from them are not supported.

No other import path is public.

## Settings

None. UI reads no environment variable, runtime configuration, cookie or browser storage. Wording, locale, direction, diagnostics and help markers are supplied through properties or the optional context below. Properties and slots configure one instance and are not platform settings.

## Host passes

Nothing is required beyond composing Theme Manager. No database, caller, access, mail, event, task, clock or file port applies.

### Optional context

```ts
export interface UiContext {
  locale?: string                                   // BCP 47; default 'en-GB'
  direction?: 'ltr' | 'rtl'                         // default: inherited from the document
  message?(key: UiMessageKey, parameters: Readonly<Record<string, string | number>>): string | undefined
  diagnostic?(diagnostic: UiDiagnostic): void
  markers?: UiContextRegistry                       // see UiContextMarker
}
export declare function provideUiContext(context: MaybeRefOrGetter<UiContext>): void
export declare function useUiContext(): Readonly<ComputedRef<UiContext>>
```

- Call `provideUiContext` in a component's setup, normally the host's root. It applies to that subtree. A nearer provider overrides only the members it defines.
- The context is per request and per application instance. UI keeps no module-level mutable state.
- `message` returning `undefined` or a blank string means "use UI's default".
- `diagnostic` is fire-and-forget. UI ignores its result and catches its exceptions without emitting a further diagnostic. The host owns correlation, throttling, intake and retention, normally through Logging.
- Without a context every component works with `en-GB` defaults, no diagnostics and inert help markers.

## Client and server functions

UI exposes no HTTP route, server operation, job, event or message subscription. Its surface is components, composables and pure values.

### Rules common to every component

| Rule | Effect |
|---|---|
| Controlled values | The caller owns `modelValue`, selections, sort, page, open state and results. A component emits the requested change and shows it only when the property changes |
| Local state | Focus, active option, transient open state and drafts belong to one instance and are released on unmount. A draft survives ordinary property updates and is dropped when its value, options' owner or context is replaced |
| No mutation | Arrays and objects passed in are never changed |
| Keys | Nonempty, unique in their collection, opaque, at most `UI_LIMITS.key`. No personal data. A key never implies identity or permission |
| Text | All caller text is drawn as escaped text. No property accepts HTML, CSS or an expression |
| Attributes | Native attributes, `class` and listeners not named as properties or events pass to the component's root element. Utility classes may adjust layout; they never replace semantic colour |
| Disabled and busy | No activation or change intent is emitted by the component's own interaction. Source enforcement is still required |
| Repeated intents | A component may emit the same intent again. The presenting owner gates pending work and handles idempotency, concurrency, conflicts, retry and commit certainty |
| Cancellation | Closing, unmounting or cancelling never cancels a source operation. UI retries nothing |
| SSR | The same properties, locale and theme give equivalent server and client content. Nothing depends on browser-only code to be readable |
| Removal | When the focused item is removed, focus moves to the next item, else the previous, else the container; no unrelated item is selected |

**Invalid input.** A missing required label, a duplicate or empty key, an unknown variant or a malformed value never produces an unlabelled or unsafe action. UI reports `ui.invalid_input` or `ui.unsupported`, and falls back as stated below, or draws the affected control inert. Established components keep their published fallbacks. UI never throws to its caller for bad properties.

### Shared types

```ts
export type UiKey = string
export interface UiOption { key: UiKey; label: string; description?: string; disabled?: boolean }
export interface UiColumn { accessorKey: string; header: string; sortable?: boolean }
export interface UiSort { key: string; direction: 'ascending' | 'descending' }
export interface UiNavigationItem {
  key: UiKey; to: RouteLocationRaw; label: string; accessibleLabel?: string; current?: boolean
}
export type UiDestination =
  | { kind: 'route'; to: RouteLocationRaw }
  | { kind: 'url'; href: string }
export interface UiMenuItem { key: UiKey; label: string; disabled?: boolean; destination?: UiDestination }
export interface UiTab { key: UiKey; label: string; disabled?: boolean }
export interface UiListItem { key: UiKey; label: string; disabled?: boolean }
export type UiTone = 'neutral' | 'success' | 'info' | 'warning' | 'error' | 'notification'
export type UiState =
  'loading' | 'refreshing' | 'pending' | 'empty' | 'success' | 'failed'
  | 'denied' | 'unavailable' | 'stale' | 'partial' | 'uncertain'
export type UiDismissReason = 'escape' | 'close-control' | 'backdrop'
export type UiPage =
  | { kind: 'page'; page: number; pageSize: number; total?: number }              // page from 1
  | { kind: 'cursor'; pageSize: number; previousCursor?: string; nextCursor?: string }
export type UiPageRequest =
  | { kind: 'page'; page: number; pageSize: number }
  | { kind: 'cursor'; cursor: string | null; pageSize: number; direction: 'previous' | 'next' | 'first' }
export interface UiContextReference {
  key: string; parent?: string
  role: 'screen' | 'section' | 'field' | 'action' | 'error'
}
```

A **URL destination** is safe only when it is `https://` with a host and no user information, `mailto:` with one address and no query, or a site-relative path starting with exactly one `/`; at most 2 048 characters, with no control character, whitespace, backslash or malformed percent escape. Anything else is inert and reported as `ui.reference_unavailable`. A safe form is not authorisation: supply only destinations the current user may use.

### Established components

Names, properties, defaults, slots and events in this table do not change.

| Component | Properties (default) | Slots and events | Behaviour |
|---|---|---|---|
| `UiButton` | `type`: `button` (default), `submit`, `reset`; `variant`: `primary` (default), `secondary`, `link`, `danger`, `quiet`; `disabled`, `busy`, `touchTarget` (all `false`) | default; `click(event: MouseEvent)` | Native button. `busy` disables it and sets `aria-busy`. `touchTarget` gives at least 44 × 44 CSS pixels. `link` is a button style, not a destination |
| `UiInput` | `modelValue: string` (required); `type`: `text` (default), `search`, `email`; `disabled`, `required` (`false`) | `update:modelValue(value: string)` | Native input, full width. `id`, `placeholder`, `maxlength`, `readonly`, `autocomplete`, `aria-describedby`, `aria-invalid` pass through. The caller supplies a visible label |
| `UiSelectMenu` | `modelValue: string` (required); `items: readonly string[]` (required); `itemLabels?: Readonly<Record<string, string>>`; `placeholder` (`''`); `emptyOption`, `disabled`, `required` (`false`) | `update:modelValue(value: string)` | Native select with keyboard type-ahead. Items are unique, nonempty values; `''` means no choice. A blank option is drawn when `placeholder` or `emptyOption` is set, and is disabled when `required` without `emptyOption`. `itemLabels` changes display only. Only `''` or a listed item is ever emitted |
| `UiTable<T extends object>` | `data: readonly T[]`, `columns: readonly UiColumn[]`, `label: string` (all required); `rowKey?: keyof T & string`; added properties below | `cell({ row, column, value, text })`; added events below | Labelled semantic table in a focusable, horizontally scrolling region. Rows keep the given order. Only own properties are read. Strings, numbers and booleans show as text, arrays join with `, `, anything else is empty. Without a usable `rowKey` value the row index keys the row: give a stable key for changing lists |
| `UiBadge` | `tone: UiTone` (`neutral`) | default | Passive, borderless pill. No focus, click, hover or live announcement. Unknown tone draws `neutral` |
| `UiAlert` | `tone`: `error`, `success`, `info` (default), `warning`; `title?: string`; `focusOnMount` (`false`) | default | `role="alert"` for `error`, otherwise `status`. Only an error alert takes focus on mount. Unknown tone draws `info` |
| `UiEmptyState` | `title: string` (required); `description?: string` | `icon`, `actions` | For a confirmed empty result only, never loading, failure or refusal. The icon is decorative |
| `UiSurface` | `as`: `section` (default), `article`, `aside`, `div`; `labelledBy?: string`; `bordered` (`true`) | default | Semantic panel. Any other `as` value draws `section` |
| `UiWorkspace` | none | `toolbar`, `navigation`, default | Navigation sits beside content from 48rem of available width, above it below that. Its CSS container is named `workspace`. The caller owns landmarks |
| `UiAdaptiveRow` | none | default, `actions`, `details` | Actions sit beside content from 34rem of row width, below it otherwise; details keep full width. One DOM order |
| `UiNavigation` | `label: string`, `items: readonly UiNavigationItem[]` (required) | `icon({ item })` | Labelled `nav` of real Nuxt links with `aria-current="page"` and a visible indicator on the current item. At most one item is current; if several are marked, the first counts. `accessibleLabel` includes the visible label. Caller supplies only authorised destinations |

#### Added `UiTable` properties

All are optional and off by default, so existing uses do not change.

| Property | Default | Behaviour |
|---|---|---|
| `sort?: UiSort \| null` | `null` | A column with `sortable: true` gets a header button and `aria-sort`. Activating it emits `update:sort`: ascending, then descending, then `null`. UI never reorders `data` |
| `selectable` | `false` | A checkbox per row. Needs a `rowKey` whose values are unique strings, otherwise no selection control is drawn and `ui.invalid_input` is reported |
| `selectedKeys?: readonly string[]` | `[]` | Emits `update:selectedKeys(keys)`. Keys outside `data` are kept |
| `selectAll` | `false` | A header checkbox covering only the rows supplied; it shows mixed for a partial selection |
| `rowLabelKey?: keyof T & string` | `rowKey` | Names each row's checkbox |

### Added components: forms and choices

| Component | Properties (default) | Slots and events | Behaviour |
|---|---|---|---|
| `UiField` | `label: string` (required); `description?: string`; `error?: string \| readonly string[]`; `required`, `disabled` (`false`) | default `({ id, describedBy, invalid, required, disabled })` | Draws the visible label, description and errors. Bind the slot values to one control: `:id`, `:aria-describedby`, `:aria-invalid`. It never edits or validates the value |
| `UiFieldGroup` | `legend: string` (required); `description?`, `error?` as above; `disabled` (`false`) | default `({ describedBy, invalid })` | `fieldset` and `legend` with group errors |
| `UiTextarea` | `modelValue: string` (required); `rows` (`4`); `disabled`, `required` (`false`) | `update:modelValue(value: string)` | Native multiline input; native attributes pass through. No trimming or coercion |
| `UiCheckbox` | `modelValue: boolean \| 'mixed'`, `label: string` (required); `description?`; `disabled`, `required` (`false`) | `update:modelValue(value: boolean)` | Native checkbox. `mixed` shows the indeterminate state and activation emits `true` |
| `UiRadioGroup` | `legend: string`, `options: readonly UiOption[]`, `modelValue: string \| null` (required); `description?`, `error?`; `disabled`, `required` (`false`) | `update:modelValue(key: string)` | Native radios with arrow-key behaviour. `null` or an unknown key selects nothing |
| `UiSelectList` | `modelValue: readonly string[]`, `options: readonly UiOption[]` (required); `size` (`5`); `disabled`, `required` (`false`) | `update:modelValue(keys: readonly string[])` | Native multiple select. Emits keys in option order. Needs a label, normally `UiField` |
| `UiSearchSelect` | `label: string`, `options: readonly UiOption[]`, `selected: readonly UiOption[]`, `query: string` (required); `multiple`, `clearable`, `disabled`, `required`, `readOnly` (`false`); `state`: `ready` (default), `loading`, `unavailable` | `update:query(value: string)`, `update:selected(options: readonly UiOption[])` | Combobox with listbox, below |

`UiSearchSelect` follows the WAI-ARIA combobox pattern. Typing emits `update:query`; UI never filters, fetches or orders, so the caller supplies the matching `options` and discards stale responses. Down and Up move the active option, Enter selects it, Escape closes the list and, when already closed, clears the query. Selected entries stay shown when they are not among `options`; with `multiple` each can be removed. `loading`, `unavailable` and "no matches" (`ready` with no options) are distinct and announced, and the result count is announced. Single selection emits an array of at most one.

### Added components: dialogues, menus and disclosure

| Component | Properties (default) | Slots and events | Behaviour |
|---|---|---|---|
| `UiDialog` | `open: boolean`, `title: string` (required); `description?`; `modal`, `dismissible` (`true`); `placement`: `centre` (default), `start`, `end`; `busy` (`false`); `returnFocusTo?: () => HTMLElement \| null` | default, `actions`; `dismiss(reason: UiDismissReason)` | Below |
| `UiConfirmDialog` | `open`, `title`, `description`, `confirmLabel` (required); `cancelLabel?`; `tone`: `primary` (default), `danger`; `pending`, `confirmDisabled` (`false`) | default; `confirm()`, `cancel()`, `dismiss(reason)` | Modal confirmation. The cancel control emits `cancel`; Escape and close emit `dismiss`; neither ever emits `confirm`. `danger` focuses cancel first. `pending` disables both and shows confirm as busy |
| `UiMenu` | `label: string`, `items: readonly UiMenuItem[]` (required); `disabled` (`false`) | `trigger`; `select(key: string)` | Menu button named by `label`; `trigger` replaces its visible content. An item with a `destination` is a link; any other is an action emitting `select`. Arrow, Home, End, type-ahead and Escape; focus returns to the trigger |
| `UiDisclosure` | `title: string` (required); `open?: boolean` | default; `update:open(open: boolean)` | Button with `aria-expanded`. Controlled when `open` is supplied, otherwise it starts closed and keeps its own state. Hidden content cannot be focused |
| `UiTabs` | `label: string`, `tabs: readonly UiTab[]`, `modelValue: string` (required); `activation`: `manual` (default), `automatic` | `panel({ tab })`; `update:modelValue(key: string)` | In-place section selection, never route navigation. Arrow keys, Home and End. Only the selected panel is drawn. An unknown `modelValue` shows the first enabled tab without emitting |
| `UiTooltip` | `text: string` (required) | default `({ describedBy })` | Supplementary text on hover and keyboard focus, hoverable and persistent, dismissed by Escape without moving focus. Never the only label or instruction |

**`UiDialog`.** The caller controls visibility: the dialogue never closes itself, and `dismiss` asks the caller to. When modal it traps focus and makes the background inert; when not, page navigation stays available. Focus moves to the first focusable content, else the title, and returns on close to the opener, else `returnFocusTo()`, else the main landmark. `dismissible: false` or `busy: true` suppresses Escape, the close control and the backdrop. `backdrop` applies only to modal dialogues. `start` and `end` draw a side drawer that follows text direction and fills narrow containers. A closed dialogue renders nothing; one open during server rendering becomes modal on hydration.

### Added components: data, progress and outcomes

| Component | Properties (default) | Slots and events | Behaviour |
|---|---|---|---|
| `UiList<T extends UiListItem>` | `label: string`, `items: readonly T[]` (required); `ordered`, `selectable`, `selectAll` (`false`); `selectedKeys?: readonly string[]` | `item({ item, selected })`; `update:selectedKeys(keys)` | Ordered or unordered list. Selection covers only enabled supplied items; keys outside them are kept |
| `UiPagination` | `label: string`, `page: UiPage` (required); `pageSizes?: readonly number[]`; `disabled` (`false`) | `change(request: UiPageRequest)` | Previous and next, position and optional page size. Changing size asks for page 1, or the first cursor page (`cursor: null`, `direction: 'first'`). Cursors are opaque |
| `UiProgress` | `label: string` (required); `value?: number`; `max` (`100`) | none | Determinate for a finite `value` from 0 to a finite positive `max`, otherwise indeterminate; a supplied invalid value also reports `ui.invalid_input` |
| `UiStatus` | `state: UiState` (required); `message?: string`; `action?`: `retry`, `refresh`; `actionLabel?: string`; `announce` (`true`) | default; `action(kind: 'retry' \| 'refresh')` | Shows the caller's qualified state with UI's wording unless `message` is given; the slot holds details |
| `UiToolbar` | `label: string` (required) | default | Labelled `role="toolbar"` with one tab stop, arrow-key movement between enabled items, Home and End, and no keyboard trap; wraps in narrow containers |

`UiStatus` states stay distinct and no state is ever presented as another:

| State | Tone | Announcement when `announce` |
|---|---|---|
| `loading`, `refreshing`, `pending` | info, with indeterminate indicator | polite |
| `success` | success | polite |
| `empty` | neutral | polite |
| `failed` | error | assertive |
| `denied`, `unavailable`, `stale`, `partial`, `uncertain` | warning | polite |

Filtering uses `UiInput`, `UiSelectMenu` or another control with the caller's state; UI adds no query engine.

### Added components: links, images and help markers

| Component | Properties (default) | Slots and events | Behaviour |
|---|---|---|---|
| `UiLink` | `destination: UiDestination` (required) | default | A real link. External `https` links get `rel="noopener noreferrer"` and open in the same window unless the caller passes `target`. An unsafe destination draws the slot as plain text |
| `UiImage` | `alt: string` (required); `src?: string`; `decorative` (`false`); `caption?: string`; `width?`, `height?: number` | none | `src` is an `https` URL or site-relative path; loads lazily with `referrerpolicy="no-referrer"`. `decorative` uses empty alternative text; otherwise `alt` must be nonblank. With no usable or loadable source, the alternative text is shown |
| `UiContextMarker` | `context: UiContextReference` (required) | default, `assistance({ context })` | Below |

```ts
export interface UiContextRegistry {
  register(marker: UiContextReference): UiContextHandle
}
export interface UiContextHandle {
  update(change: { marker?: UiContextReference; focused?: boolean }): void
  release(): void
}
```

`UiContextMarker` wraps content with a source-owned context key without depending on Help. With a `markers` registry in context it registers on mount in the browser, updates on change and focus, and releases on unmount; the `assistance` slot is drawn only then. Without one it is inert: no registration, no slot, no change to layout or focus. A registry exception is contained and the content still works. Keys carry no content, user data or permission.

### Rich text

```ts
export interface UiRichTextReferences {
  documents?: Readonly<Record<string, { destination: UiDestination }>>   // by documentId
  assets?: Readonly<Record<string, { src?: string; href?: string }>>     // by assetId
}
```

| Component | Properties (default) | Behaviour |
|---|---|---|
| `UiRichText` | `nodes: readonly RichTextNode[]`, `profile: RichTextProfile` (required); `references?: UiRichTextReferences`; `headingBase` (`2`, 1 to 6) | Draws the safe tree on server and browser |

`RichTextNode` and `RichTextProfile` are Rich Text's types.

1. **Check before drawing.** UI rejects a tree that is not plain data, has accessors or cycles, exceeds 10 000 nodes or 1 000 000 characters of text in total, or fails `validateRichTextTree(1, nodes, profile)` (depth at most 64). Nothing of a rejected tree is drawn: a localised "content unavailable" state appears, with no detail, and `ui.content_invalid` or `ui.limit_exceeded` is reported.
2. **Every node kind is drawn** as its semantic element: text, paragraph, emphasis, strong, deletion, block quote, list and item (with order and start), heading, code (as text), link, document link, image, table (first row as column headers, with alignment, in a labelled scrolling region), break and rule. `inline` produces phrasing content only.
3. **Headings** map depth 1 to `headingBase`, capped at level 6, to fit the surrounding outline.
4. **References** are resolved only from `references`, which the presenting owner builds for the current user and context. A link to `asset:<id>` uses `assets[id].href`; an image uses `assets[id].src` and the node's alternative text; a document link uses `documents[documentId].destination`. An ordinary link is used when its destination is safe.
5. **A missing, revoked or unsafe reference** shows the link's text or the image's alternative text, not actionable, with no identifier or reason. It affects nothing else. `ui.reference_unavailable` is reported.
6. UI never parses source, draws raw HTML, fetches a document or asset, or loads an image that was not supplied as a reference. Ordinary `https` links are followed only when the user activates them.

**Non-page output (conditional).** For email or a full-content feed the design allows one function over the same tree and rules. It is **not offered** until such a consumer is recorded in the conceptual design; its signature is fixed so that it is added compatibly:

```ts
export declare function renderRichTextFragment(input: {
  nodes: unknown; profile: RichTextProfile; headingBase?: number
  references?: UiRichTextReferences        // absolute https destinations only
}): { ok: true; html: string } | { ok: false; code: 'ui.content_invalid' | 'ui.limit_exceeded' }
```

It will be deterministic, non-interactive, escaped and without scripts, styles or tracking. It will not publish or send.

### Limits

```ts
export declare const UI_LIMITS: Readonly<{
  key: 256; label: 500; description: 2000; queryLength: 500
  options: 500; listItems: 500; selectedKeys: 10000
  tableRows: 500; tableColumns: 20
  menuItems: 50; tabs: 20; pageSizes: 10; errors: 20
  richTextNodes: 10000; richTextCharacters: 1000000; urlLength: 2048
}>
```

`label` and `description` bound the added components' strings. Limits apply to **added** components and to `UiTable` only while sorting or selection is used; established behaviour is not restricted. An over-limit collection is refused with a visible "too much to show" state and `ui.limit_exceeded`; nothing is silently truncated. Window or page larger data.

Acceptance targets on a recorded reference desktop browser, excluding data retrieval and start-up: p95 local action to visible feedback within 100 ms, p95 render or update of 100 × 20 primitive cells within 200 ms, and no unexpected growth after 100 mount and unmount cycles.

### Messages

UI ships `i18n/en-GB.json` as an `interface-messages` resource contribution, namespace `ui`, declared in its package `resources`, access `public`, schema version `1`: a flat object from key to a string, or to an object of CLDR plural categories selected by `count`. Placeholders are `{name}` and accept only a count, number or caller-approved string, inserted as text.

```ts
export type UiMessageKey = keyof typeof UI_MESSAGE_DEFAULTS
```

| Key (parameters) | `en-GB` default |
|---|---|
| `ui.state.loading`, `.refreshing`, `.pending` | Loading…; Refreshing…; Working… |
| `ui.state.empty`, `.success`, `.failed` | Nothing to show; Done; Something went wrong |
| `ui.state.denied`, `.unavailable`, `.stale` | You do not have access; Unavailable at the moment; This information may be out of date |
| `ui.state.partial`, `.uncertain` | Only part of the information is shown; The outcome is not yet known |
| `ui.state.content_unavailable`, `.no_matches`, `.too_much` | Content unavailable; No matches; Too much to show |
| `ui.control.close`, `.cancel`, `.clear`, `.retry`, `.refresh` | Close; Cancel; Clear; Try again; Refresh |
| `ui.control.previous`, `.next`, `.page_size`, `.show_options`, `.select_all` | Previous; Next; Items per page; Show options; Select all |
| `ui.control.select_row` (`label`), `.remove_selected` (`label`), `.sort_by` (`column`) | Select {label}; Remove {label}; Sort by {column} |
| `ui.accessibility.results_count` (`count`), `.selected_count` (`count`) | {count} result(s), {count} selected, with plural forms |
| `ui.accessibility.page_position` (`page`), `.page_position_total` (`page`, `total`) | Page {page}; Page {page} of {total} |
| `ui.accessibility.table_region`, `.required` | Table; Required |
| `ui.invalid_input`, `ui.unsupported`, `ui.content_invalid` | This information is not valid; This cannot be shown; Content unavailable |
| `ui.reference_unavailable`, `ui.limit_exceeded`, `ui.render_failed` | Link unavailable; Too much to show; This could not be displayed |
| `ui.message_unavailable` | Information unavailable |

Resolution: an explicit property, then `context.message`, then the catalogue for the effective locale, its parent, then `en-GB`. A missing key fails visibly in development and shows the generic `ui.message_unavailable` wording in production; a raw key is never an accessible name. Added components take every other word from the caller. Established components use no UI message. Formatting of numbers uses ECMA-402 for the effective locale; dates, currencies and domain values arrive already formatted.

### Errors and diagnostics

```ts
export declare const uiErrorCatalogue: Catalogue     // Error Normalisation; source 'ui', revision '1'
export declare function normaliseUiError(inputCode: unknown, context?: Context, disclosure?: Disclosure): Result
export type UiErrorCode =
  'ui.invalid_input' | 'ui.unsupported' | 'ui.content_invalid' | 'ui.reference_unavailable'
  | 'ui.limit_exceeded' | 'ui.render_failed' | 'ui.message_unavailable'
export interface UiDiagnostic {
  code: UiErrorCode
  severity: 'warning' | 'error'
  component: string        // public component name
  release: string          // UI package version
  correlation?: string     // only a trusted opaque value from the host
}
```

`normaliseUiError` is Error Normalisation's `normaliseError` over this catalogue, with its results and disclosure rules; an unknown code gives its generic `unclassified` projection. `inputCode`, `code` and `messageKey` are the same token.

| Code | Category | Retry | Severity | When and what happens |
|---|---|---|---|---|
| `ui.invalid_input` | `invalid` | `no` | warning | Invalid properties or local constraint: input rejected; correct it |
| `ui.unsupported` | `invalid` | `no` | warning | Unsupported variant, format or metadata: affected surface not drawn or uses the stated fallback |
| `ui.content_invalid` | `invalid` | `no` | error | Unsafe, invalid or cyclic tree: content not drawn |
| `ui.reference_unavailable` | `unavailable` | `conditional` | warning | No usable approved reference: inert; refresh from the source |
| `ui.limit_exceeded` | `invalid` | `no` | warning | A limit was exceeded: collection refused; narrow it |
| `ui.render_failed` | `internal` | `unknown` | error | Unexpected rendering or hydration fault: that presentation failed; the domain outcome is unknown |
| `ui.message_unavailable` | `unavailable` | `no` | warning | Missing or invalid message: fallback wording |

- UI reports each code at most once per component instance. Normal user corrections are not reported.
- No diagnostic, message or error holds a value, route, user content, stack, secret, actor or tenant identifier.
- A failure in one component leaves unrelated components usable and never claims that an action succeeded or failed at its source.
- Errors from other sources arrive already normalised: resolve their message and pass text to `UiAlert`, `UiField` or `UiStatus`.

### Component metadata

`./metadata` is read-only JSON: `{ schemaVersion: 1, components: [{ id, export, props, slots, events }] }`, where each property gives `type` or `enum`, with `default`, `required` and `items` where they apply. It lists every component the installed version provides and matches its properties, defaults, slots and events. Consumers ignore unknown members and refuse an unknown `schemaVersion`. It is for discovery and authoring tools. It is not a registry, a validator or permission to run anything; Page Builder and others validate their own declared properties and actions.

## Permissions

None. UI declares no permission, role, risk level or assurance requirement, and makes no access decision.

- Supply only data and destinations the current user may see. A hidden or disabled element protects nothing: protected values must not reach properties, hydration data, markup or caches of an unauthorised user.
- On sign-out, lost permission, tenant or account change, or data withdrawal, unmount or replace protected views. UI then drops drafts, selections, overlays and callbacks, and ignores late results.
- Keep account, tenant, organisation and group contexts apart in your own state. UI holds none and reads no identifier as authority.
- UI sets no cookie, uses no browser storage, adds no tracking and puts no data in URLs or titles. It creates no audit evidence.
- The host and source apply transport security, content security policy, anti-framing, caching, referrer, autocomplete, consent and retention rules.

## Screens

None. UI has no page, route, navigation entry, dashboard, help topic or presentation switch; do not compose it to have no components drawn. Presenting artefacts own their screens and help.

Components meet WCAG 2.2 AA with the composed theme in light, dark and forced-colour modes: semantic HTML, keyboard and touch operation, visible unobscured focus, names, announcements, reduced motion, zoom and reflow from 320 CSS pixels, and right-to-left text. Component conformance is not whole-page conformance.

## Headless surface

Not applicable: UI is presentation only and no headless artefact may depend on it. A screen that uses UI, or replaces a component with its own, must still:

- decide nothing from presentation state and have every operation authorised by its source;
- use Theme Manager's semantic vocabulary only, with no second palette, theme or reset;
- label every control and keep essential instructions and error correction without optional help;
- distinguish loading, empty, denied, failed, unavailable, stale, partial and uncertain;
- draw rich text only from safe trees, never as HTML.

## Provided to and consumed from others

| Other | Direction and interface | Exchanged and owner | If absent or failing |
|---|---|---|---|
| Theme Manager | UI consumes `SemanticPresentationTheme` 1 through the host: utility vocabulary and `presentation.css` | Effective theme; Theme Manager owns it | Required for application screens. Unstyled native semantics are for diagnosis only, not a supported deployment |
| Error Normalisation | UI consumes `normalise-error` in `./errors` | UI's catalogue in, safe projection out | A host peer dependency. Importing `./errors` without it fails the build |
| Rich Text 1 | UI consumes `validateRichTextTree`, the tree and profile types and destination rules (`safe-content-tree`, `validate-content-tree`, `validate-link-destination`) | Trees and references; the source owns content and resolution | `UiRichText` is not registered. No substitute format. An incompatible version fails the build |
| Host and presenting artefact | Consumes UI: properties, slots, events, context | Already-authorised data in, intents out; the source owns data and outcomes | Absent optional properties stay absent; invalid required ones fail safely |
| Help | Optional host composition through `UiContextRegistry` | Context keys, owned by each source | Markers inert. UI never imports Help |
| Localisation, Profile | Optional, through `context.locale`, `direction` and `message` | Locale and wording overrides | `en-GB` |
| Logging, Observability | Optional, through `context.diagnostic` | `UiDiagnostic` | Nothing is sent |
| Page Builder, Content Editor, Help and capability screens | Consume components and metadata | Their data stays theirs | Their presentation is disabled; their headless functions are unaffected |

UI depends on no artefact that depends on UI. All dependencies are one-way.

### Content Editor presentation facet — UI compatibility 1 (target, additive)

Content Editor's presentation needs, taken from its target design and the *UI conceptual design* ([RESOURCES.md](RESOURCES.md)), are met by the components above. They leave the established primitives unchanged, and UI takes no Content Editor dependency and makes no persistence or IAM call. This is no claim of availability, release or verification.

- **Components.** `UiToolbar` and `UiRichText` as described above, with the existing accessible primitives and native labelled inputs and status controls where appropriate.
- **Registration and theme.** Through the public Nuxt layer and `#components`, with `tailwind.css` and Theme Manager's `presentation.css`. No private CSS variable or theme API, direct theme assignment or extra theme layer; geometry and keyboard behaviour are UI's, and Content Editor needs no further Theme Manager contract.
- **References.** Supply only current, authorised source mappings, using a site-relative route or a safe HTTPS destination that also passes Rich Text's destination validation; never interpolate an arbitrary URL or executable content. They are scoped to the caller's context: a changed epoch clears them.
- **Outcomes.** `UiRichText` changes no source. Its unavailable state for an absent or rejected tree is localised and is not successful validation.
- **Doubles.** Reproduce the semantic structure, keyboard interaction, the disabled property and unsafe or missing reference behaviour; do not mock the owner's permission.

## Test doubles

A consumer can develop before the added components exist by registering doubles under the same names in a test or development composition. A conforming double:

- accepts the same properties and defaults, draws the same slots with the same slot values and emits the same events with the same payloads;
- is controlled: it shows a new value, selection or open state only when the property changes;
- emits nothing when disabled or busy, never closes a dialogue itself, and never emits `confirm` on cancel or dismiss;
- keeps the labels, roles, `disabled` and state distinctions that the consumer's tests rely on;
- draws caller text only as text; for rich text, reproduces rejection of invalid or over-limit trees and inert missing references, and never injects HTML;
- reproduces inert markers without a registry, and register, update and release with one;
- holds no state between instances or requests and calls no network.

A double proves nothing about accessibility, layout or performance, and is never used in production.

## Verification

Tests and builds run in CI or on the owner's environment. Acceptance evidence shows at least:

- a minimal themed Nuxt host installs from this document alone, within 50 lines, with no private import or wrapper;
- the established names, properties, defaults, slots, events and metadata still work for existing consumers;
- every component family: input, validation, repeated activation, pending and uncertain outcomes, focus return, dismissal, keyboard and touch, selection and paging intents, safe links and images, state reset;
- every rich-text node and profile with server and browser equivalence; hostile, cyclic, excessive and unsupported trees; unsafe destinations and missing references;
- isolation across concurrent server requests, multiple instances, context replacement and delayed results;
- all seven error codes, unknown exceptions, message fallback, and absent Rich Text, help registry and diagnostic adapter;
- the limits and performance targets with recorded environment;
- light, dark and forced colours, 320, 390, 768, 1024, 1440 and 1920 CSS pixels, narrow containers, tablet orientations, zoom, right-to-left, screen readers, no serious or critical axe finding, and recorded manual review;
- real journeys in presenting consumers, including refusal, context change and source failure.

## Compatibility

- Additive changes are compatible: new components, optional properties with unchanged defaults, events, slots, message keys, metadata members and entry points.
- Removing or renaming any of these, changing a default, payload, meaning or limit downwards, adding a required property or peer, or widening what content or destinations are accepted is breaking. It needs migration guidance, affected-consumer acceptance and owner approval.
- Internal DOM structure and utility classes are not public, except the elements, roles, attributes and container name stated here.
- The legacy `./theme` and `./tokens.css` entries of the former `@nuxt4-layers/ui` package are retired and are not to be restored.
- Declare a compatible version range for UI as a peer, not an exact version, so that additive releases install.

## You will hit this

- **Import `tailwind.css` in the same stylesheet entry as Theme Manager's `presentation.css`**, or UI's classes are never generated.
- **Nothing changes until you update the property.** An unhandled `update:` or `dismiss` leaves the component as it was.
- **`''` is reserved** in `UiSelectMenu`: it is never an item.
- **A table without a stable `rowKey`** can move focus and content to the wrong row when data changes; selection refuses to work without one.
- **Use links for destinations and buttons or tabs for in-place selection.** For a simple in-place choice, a `quiet` `UiButton` with `aria-pressed` shows the selected state.
- **A badge is not an alert** and its tone proves nothing about approval or success.
- **`UiEmptyState` means confirmed empty.** Use `UiStatus` for everything else.
- **`UiRichText` needs references you resolved** for this user, now. Never reuse them across users or tenants.
- **Disabled is not secure.** Check on the server.

## Open reconciliation

None blocks building a consumer or a double. Each blocks the stated mode until closed.

| Item | Owner | Blocks |
|---|---|---|
| Consumer request from User: a labelled date and date-time input (`UiInput` types are `text`, `search` and `email`). Not part of this contract | UI | Nothing; User uses native inputs styled with semantic classes |
| Rich Text's published package does not yet provide `validateRichTextTree` of its approved compatibility 1 target (provider implementation work, not a missing contract) | Rich Text | Implementing and accepting `UiRichText` against the real provider |
| Theme Manager's contract lists colour vocabulary but not the type-scale, spacing, radius and focus-width utility names that UI uses from `presentation.css` | Theme Manager | Independent verification of themed geometry |
| An adapter from Help's `ContextScope` to `UiContextRegistry` (roles `field`, `action` and `error` map to Help's `element` level) is not yet published | Help | Contextual help through markers |
| No Content Editor contract is on its default branch; the facet for its safe preview and toolbar follows its design | Content Editor | Nothing in UI |
