# Resources

The external documents this repository relies on. Other documents name these entries instead of linking outside the repository (ADR-0010). *Normative* entries bind the implementation; *Informative* entries do not.

## Governing architecture

Normative. Links follow the latest accepted revision on each default branch; no revision or release is pinned.

| Entry | Governs | Reference |
|---|---|---|
| Architecture instructions | Machine-assisted development entry point | [AGENTS.md](https://github.com/nuxt-layers/architecture/blob/master/AGENTS.md) |
| Development protocol | Development method and acceptance gates | [CONTRIBUTING.md](https://github.com/nuxt-layers/architecture/blob/master/CONTRIBUTING.md) |
| UI conceptual design | Ownership, components, rules, dependencies and acceptance | [presentation-record.md](https://github.com/nuxt-layers/architecture/blob/master/docs/presentation/ui/presentation-record.md) |
| UI descriptor | Interface identifiers and dependencies | [artefact.json](https://github.com/nuxt-layers/architecture/blob/master/docs/presentation/ui/artefact.json) |
| Presentation standard | Theme use, adaptive layout, internationalisation and accessibility | [presentation-standard.md](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/presentation-standard.md) |
| Nuxt layer standard | The Nuxt layer | [nuxt-layer-standard.md](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/nuxt-layer-standard.md) |
| Capability standard | Public contracts, repository files and manifest | [capability-standard.md](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/capability-standard.md) |
| Composition standard | Composition and resource contributions | [composition-standard.md](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/composition-standard.md) |
| Engineering standard | Engineering and verification | [engineering-standard.md](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/engineering-standard.md) |
| Security standard | Protection of access and data | [security-standard.md](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/security-standard.md) |
| Privacy standard | Personal data and storage | [privacy-standard.md](https://github.com/nuxt-layers/architecture/blob/master/docs/standards/privacy-standard.md) |
| ADR-0008 | Independent layer delivery and compatibility | [ADR-0008-independent-layer-delivery.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0008-independent-layer-delivery.md) |
| ADR-0009 | Headless layers, presentation and theme authority | [ADR-0009-headless-capability-layers.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0009-headless-capability-layers.md) |
| ADR-0010 | Documentation rules | [ADR-0010-documentation-style.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0010-documentation-style.md) |
| ADR-0011 | Rich text, help and internationalisation | [ADR-0011-content-rich-text-help-and-internationalisation.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0011-content-rich-text-help-and-internationalisation.md) |
| ADR-0012 | Composition, contract and dependencies | [ADR-0012-trivial-composition.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0012-trivial-composition.md) |
| ADR-0013 | Toolchain | [ADR-0013-development-toolchain-baseline.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0013-development-toolchain-baseline.md) |
| ADR-0016 | Controlled layer specialisation | [ADR-0016-controlled-layer-specialisation-and-composition.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0016-controlled-layer-specialisation-and-composition.md) |
| ADR-0019 | Framework-independent architecture | [ADR-0019-framework-independent-software-architecture.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0019-framework-independent-software-architecture.md) |
| ADR-0021 | Outcome-directed machine-assisted development | [ADR-0021-outcome-directed-machine-assisted-development.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0021-outcome-directed-machine-assisted-development.md) |
| ADR-0022 | Shared information and discovery | [ADR-0022-cohesive-domain-architecture-and-shared-information.md](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0022-cohesive-domain-architecture-and-shared-information.md) |
| Declaration schemas | Shape of the three JSON declarations | [README.md](https://github.com/nuxt-layers/architecture/blob/master/schemas/README.md) |

## Consumed contracts

Normative for the behaviour UI consumes.

| Entry | Provides | Reference |
|---|---|---|
| Theme Manager contract | Semantic vocabulary and stylesheet | [CONTRACT.md](https://github.com/nuxt-layers/theme-manager/blob/master/CONTRACT.md) |
| Rich Text contract | Safe tree, profiles and destination rules | [CONTRACT.md](https://github.com/nuxt-layers/rich-text/blob/master/CONTRACT.md) |
| Error Normalisation contract | Catalogue and safe projection | [CONTRACT.md](https://github.com/nuxt-layers/error-normalisation/blob/master/CONTRACT.md) |

## External specifications

Normative. The edition named is the one relied on. Listing them claims no certification or legal compliance.

| Entry | Used for | Reference |
|---|---|---|
| WCAG 2.2 | Accessibility, level AA | [Recommendation, 12 December 2024](https://www.w3.org/TR/2024/REC-WCAG22-20241212/) |
| WAI-ARIA 1.2 | Roles, states and properties | [Recommendation, 6 June 2023](https://www.w3.org/TR/2023/REC-wai-aria-1.2-20230606/) |
| RFC 5646 | BCP 47 language tags | [RFC 5646](https://www.rfc-editor.org/info/rfc5646/) |
| RFC 4647 | Locale fallback matching | [RFC 4647](https://www.rfc-editor.org/info/rfc4647/) |
| ECMA-402 13th edition | Plural selection and number formatting | [ECMA-402](https://402.ecma-international.org/13.0/) |
| Unicode CLDR 48 | Plural categories and locale data | [CLDR 48](https://cldr.unicode.org/downloads/cldr-48) |

## Informative references

| Entry | Used for | Reference |
|---|---|---|
| ARIA Authoring Practices Guide | Keyboard and focus patterns | [Reviewed source](https://github.com/w3c/aria-practices/tree/f14b2490a6728cda85fd7feafbd148b3c3eaf038/content) |
| Nuxt | Layers and component registration | [Reviewed source](https://github.com/nuxt/nuxt/tree/03c8441d1f410b6be5bc1758cfe880e764f09cf9) |
| Vue | Component and server-rendering behaviour | [Reviewed source](https://github.com/vuejs/core/tree/d690dee2dbbc21ff293777e4b8d6e1b3ff494022) |
| Tailwind CSS | Utility source discovery | [Reviewed source](https://github.com/tailwindlabs/tailwindcss/tree/f95406ebb8d9c53d377e0ebb5467c318704c93cf) |

## Shared repository resources

Provisioned from the latest accepted revision.

| Entry | Provides | Reference |
|---|---|---|
| Shared repository resources | `AGENTS.md` common text, `CLAUDE.md`, `CONTRIBUTING.md`, `.gitignore`, `.editorconfig`, `.gitattributes`, `.node-version`, `.npmrc` and the toolchain catalogue | [docs](https://github.com/nuxt-layers-test/development-tools/tree/master/docs) |
