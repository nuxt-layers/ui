# Changelog

Major changes, newest first.

## 2026-12-24

- Publish the target public contract `1.0.0-target`. No component or code changed; added components, rich-text drawing, messages, context and error codes are specified and not implemented.
- Declare capability and infrastructure requirements in the common schema forms; the capability declaration's former `id`, `package`, `kind`, `owns`, `excludes` and `dependencies` members are replaced.
- Adopt the shared contribution and agent instructions and repository configuration.
- Fix the export and ownership check to read the package name from `capability.json` `name`.

## 2026-12-06

- Add `UiNavigation` and `UiEmptyState`.

## 2026-12-05

- Replace the first UI foundation with first-party semantic components; theme and token ownership moves to Theme Manager, and the `./theme` and `./tokens.css` entries are removed.
- Add `UiButton`, `UiSelectMenu`, `UiTable`, `UiBadge`, `UiSurface`, `UiAlert`, `UiInput`, `UiWorkspace` and `UiAdaptiveRow`, and component metadata.

## 2026-09-27

- Fix consumption of the layer by installed hosts.

## 2026-09-26

- Establish the UI repository and Nuxt layer.
