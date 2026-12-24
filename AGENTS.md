# Machine-assisted development instructions

Retrieve and apply the current accepted architecture instructions, development protocol and applicable accepted decisions and standards (entries *Architecture instructions*, *Development protocol* and the decision rows in [RESOURCES.md](RESOURCES.md)). Use the approved conceptual design and this repository's [CONTRACT.md](CONTRACT.md) to establish ownership, scope and interfaces. Consume other artefacts only through their published public contracts.

Work within the authorised scope; preserve unrelated work and report evidence, limitations and material decisions in the owning pull request. Do not execute tests or builds, merge protected branches, or change accepted architecture without explicit authorisation. Do not invent missing contracts or claim unverified functionality. Keep repository-specific instructions limited to genuine local requirements.

## Repository-specific requirements

UI is a presentation artefact: a Nuxt layer of generic components, their messages, error codes and descriptive metadata. It owns no business data, theme, route, permission, network call or durable state. [CONTRACT.md](CONTRACT.md) opens with the status table; keep it accurate and keep lifecycle status there. The *UI conceptual design* and the contract are what code is built from: resolve a conflict at its source, not by local reinterpretation. Items under *Open reconciliation* need their owners; do not settle them locally or invent another artefact's interface.

Change the contract, [capability.json](capability.json), [component-metadata.json](component-metadata.json), [infrastructure-requirements.json](infrastructure-requirements.json), [README.md](README.md) and the package exports together.

When implementing:

- keep the eleven established components' names, properties, defaults, slots and events compatible;
- use `app/` for components and composables, `shared/` for framework-free types, limits and catalogues, and root `i18n/` for messages;
- style only with Theme Manager's semantic utilities; add no theme, token, reset, palette or `<style>` colour;
- never draw raw HTML, evaluate caller content, fetch data, use browser storage or keep module-level mutable state;
- add no component framework or third-party dependency without the licence, security, accessibility and substitutability review the design requires;
- register `UiRichText` only when Rich Text resolves, and add no parser or second format;
- declare Error Normalisation as a peer dependency and Rich Text as an optional peer;
- in the first implementation change, synchronise the toolchain with the accepted catalogue (manifest, record and lockfile together) and make the export check in `scripts/` read `name`, not `package`, from `capability.json`;
- demonstrate the contract's verification section before claiming behaviour; behaviour is accepted in real presenting consumers, not only in this repository.

Checks are run by CI or the owner: the `check` script in [package.json](package.json) is type-checking and the export and ownership check in `scripts/`.
