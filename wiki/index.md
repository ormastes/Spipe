# SPipe common wiki

This is the stable entrypoint for reusable SPipe knowledge. Research adapters
compose it with authorized company, organization, project, user, and host wiki
roots. Follow links to canonical `doc/` or `raw/` evidence; do not treat runtime
state as knowledge.

## Must know

Research resolves common, company, selected organizations, selected projects,
user, and host in that order. Only active authorized scopes contribute content;
a mount or directory is a locator, not permission. Enter through indexes and
retrieve relevant leaves with bounded traversal.

Canonical global common is `{home}/.spipe`; Simple's preferred project route is
`.spipe/common`. The shared locator retains legacy routes and validates the
project's reviewed common requirement before selecting content.

`raw/` preserves evidence; `wiki/` synthesizes knowledge; `doc/` holds canonical
lifecycle decisions and specifications; `skills/` defines agent procedures.
Keep evidence provenance and applicability when composing scopes. Start from
the [common skills index](../skills/index.md) so Claude, Codex, Gemini, and MCP
adapters use the same discovery and research contract.

Private/local knowledge and runtime live under `{home}/spipe`;
`{home}/spipe/common` links to core `{home}/.spipe`. Respect explicit `SPIPE_HOME` and
`SPIPE_WORKSPACE` roots and retain legacy pins during reviewed migration.

## Routes

- [Simple native test binaries](simple_native_test_binaries.md) — existing
  compiled-test workflow, source discovery versus binary-owned counts, and
  research before replacing a runner or adding a framework.
- [Build and debug continuation](build_debug_continuation.md) — finite independent
  failure collection, parallel repairs, monitored diagnostic exceptions and
  Hello-gated provisional compiler phases.
- [Scope resolution](../doc/00_llm_process/knowledge/llm_wiki_scope_resolution.md) — context, ownership, and runtime contracts.
- [Local setup](../doc/00_llm_process/knowledge/local_ownership_setup.md) — available setup and planned workspace layout.
- [Migration](../doc/00_llm_process/knowledge/local_migration.md) — classify legacy content and preserve pins.
- [Research procedure](../plugin/skills/spipe-research/SKILL.md) — agent research workflow.
- [Raw evidence](../raw/index.md) — provenance and source-material contract.
- [Common skills](../skills/index.md) — bootstrap, compatibility, and agent routes.
- [Dated workspace research](../doc/00_llm_process/knowledge/research/spipe_workspace_ownership_llm_wiki_2026-09-09.md)
  — ownership-aware workspace and LLM-wiki design.
- [Release task naming](release_naming.md) — stable release-task names;
  failed retries append `_N` to the full version (`1.0.0-rc.1_1`, `1.0.0-rc.1_2`), never re-number the release.
- [App store publishing](app_store_publishing.md) — Google, Apple, Microsoft and
  other store accounts, fees, verification, test tracks and deadlines, with links.

`doc/00_llm_process/knowledge/` remains normative documentation about the
knowledge system. Its contents are classified individually before any migration.

## Programming evidence

- [Configured variants and compiler evidence](configured_variants_and_compiler_evidence.md)
  — preserve selected implementation/importer family, distinguish compiler
  generations, and validate aggregates with actual providers and test results.

## Boundary

`runtime/<user>/<host>/` contains reconstructible `cache/`, retained `state/`,
live-process `run/`, and bounded `tmp/`. It is not canonical knowledge; clearing
cache must preserve retained research history. Private scope content is never
published here merely because it was mounted, retrieved, or frequently used.
