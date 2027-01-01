# SPipe common skills

This is the stable entrypoint for procedures used by Claude, Codex, Gemini,
MCP, and other SPipe integrations. An agent should locate the common checkout
first, then read this index and the task-relevant skill before acting.

## Common checkout

The canonical global common checkout is `{home}/.spipe`. In the Simple repository,
the project route is `.spipe/common`; `.spipe/spipe` and
`.spipe/spipe_project` remain compatibility routes for reviewed existing
pins. A project-local route must not silently upgrade or replace the global
checkout.

Private/local knowledge and runtime live under `{home}/spipe`;
`{home}/spipe/common` links to core `{home}/.spipe`. Respect explicit `SPIPE_HOME` and
`SPIPE_WORKSPACE` roots and retain legacy pins during reviewed migration.

## Required bootstrap

1. Locate common using the shared resolver or its documented compatibility
   adapter.
2. Resolve the workspace and explicitly active, authorized scopes.
3. Read scope `index.md` and `wiki/index.md` before traversing leaves.
4. Load only the task-relevant skill and preserve mandatory restrictions.
5. Follow `wiki/` references to `doc/` or `raw/` when needed.
6. Treat `runtime/` as validated execution state/cache, never canonical truth.

## Routes

- [Configured variants and compiler evidence](../wiki/configured_variants_and_compiler_evidence.md)
  — programming guidance for stable interfaces, selected variants and actual
  aggregate/runtime/cache evidence; managed skill bodies remain generated.

- [SPipe research skill](../plugin/skills/spipe-research/SKILL.md) — scope-aware
  evidence-grounded research and owner-correct write-back.
- [SPipe skill](../plugin/skills/spipe/SKILL.md) — executable SPipe specs and
  review-admission rules; see the [Simple native test workflow](../wiki/simple_native_test_binaries.md)
  for existing compiled-runner and listing behavior.
- [Developer accounts](../plugin/skills/developer-account/SKILL.md) — enrollment, recovery and local signing access.
- [App store publishing](../plugin/skills/app-store-publish/SKILL.md) — developer
  registration, signing, checks and staged release for the Google, Apple,
  Microsoft and other stores.
- [SPipe loop](../plugin/skills/spipe-loop/SKILL.md) — finite failure collection,
  parallel repair and truthful diagnostic continuation.
- [Agent/plugin bootstrap](../docs/PLUGIN_AGENT_BOOTSTRAP.md) — Claude,
  Codex, Gemini, and MCP discovery contract.
- [Knowledge-system research](../doc/00_llm_process/knowledge/research/spipe_workspace_ownership_llm_wiki_2026-09-09.md)
  — design and migration decisions.
- [Windows host, antivirus, and install/deploy](../doc/00_llm_process/tool_expert/windows_host_antivirus/skill.md)
  — scoped Defender exclusions, third-party AV limits, end-user signing.
- [Local CI receipt signing](../doc/00_llm_process/tool_expert/local_ci_receipt_signing/skill.md)
  — sign-locally/skip-server-recheck pattern, the decision/execution trust
  split, per-host signer enrollment, and the saturated-queue limit.

Compatibility skill trees under `plugin/skills/` and
`doc/00_llm_process/skill_command/skills/` remain valid until all consumers
use the top-level common surfaces.
