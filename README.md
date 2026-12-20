<p align="center"><img src="https://raw.githubusercontent.com/ormastes/simple/release/1.0.0/assets/brand/simple-iceman.svg" width="72" alt="Simple"></p>

# SPipe

SPipe is a portable LLM-process module for Simple projects: pipeline commands, testing skills, templates, expert directories, setup scripts, a CLI and an MCP server that can be mounted into a host repository.

> Part of the [Simple](https://github.com/ormastes/simple) ecosystem ([simply](https://github.com/ormastes/simply)).

## Requirements

- Node.js 18 or newer (the CLI and MCP server are dependency-free Node entrypoints).
- Optional: a Simple runtime. `bin/spipe` and `bin/spipe-mcp` run the Simple ports in `src/spipe_cli/` and `src/spipe_mcp/`; they look for a runtime via `SPIPE_SIMPLE` (a `simple` binary or a checkout containing `bin/simple`), then `../../bin/simple`. Without one they exit 127. The Node build covers every command and the full MCP tool set.

## Quick start

```sh
node cli/spipe.js info          # package summary
node cli/spipe.js experts       # list expert directories
node cli/spipe.js doctor ../..  # check a host repository's SPipe mounts
node cli/spipe.js release-guide
node mcp/server.js              # MCP server over stdio
```

Installed as an npm package (`@simple-lang/spipe`), the binaries are `spipe` and `spipe-mcp`. Host-repo setup scripts: `scripts/setup-spipe-links.sh`, `scripts/setup-spipe-links.ps1`, `scripts/setup-spipe-workspace.mjs`.

## Host setup

From a host repository with SPipe mounted at `.spipe/spipe`:

```sh
sh .spipe/spipe/scripts/setup-spipe-links.sh
```

For a per-user workspace and shared common checkout, plan first with `node scripts/setup-spipe-workspace.mjs init --interactive --dry-run`, then re-run with `--apply`; `scripts/install-spipe.mjs` installs or updates the common checkout the same way. Ownership and discovery rules: `doc/00_llm_process/knowledge/index.md`; intranet mirrors: `docs/INTRANET_MIRROR_AND_DISCOVERY.md`.

## Layout

| Path | Contents |
|---|---|
| `doc/00_llm_process/` | SPipe docs, skill/command payloads, templates, project/tool/domain experts |
| `cli/`, `mcp/`, `src/` | Node CLI, Node MCP server, Simple ports of both |
| `plugin/`, `skills/`, `schemas/` | Plugin assets, skills, JSON schemas |
| `release/` | Release-process planners |
| `scripts/` | Build check, install and host-link scripts |
| `test/` | Specs (`spipe_cli_parity_spec.spl`, `spipe_mcp_handshake_spec.spl`, ...) |

## Feature areas

- **Guarded release planning** — `release-session-*`, `release-main-fix-discovery-plan`, `release-beta-backport-plan`, `release-forward-port-plan`, `release-candidate-plan`, `release-promotion-plan`, `release-withdrawal-plan`. Each takes one exact JSON object and returns a hashed, non-mutating plan; protected-ref updates, tagging and publication stay with external authorities.
- **Review admission** — `review-request-create` and `review-admission-validate`; see `doc/00_llm_process/spipe/review_admission.md`. `spipe self-review-guide` prints the workflow.
- **LLM fine-tune process** — `fine-tune-init`, `fine-tune-options`, `fine-tune-next`, `fine-tune-report`, `fine-tune-verify`.
- **Subproject experts** — list `host-target|submodule-source` lines in `.spipe/subproject_links.sdn`; the setup scripts create symlinks (Unix) or junctions (Windows).

## Testing

```sh
npm run check      # syntax-check the Node entrypoints
sh scripts/build.sh   # package layout check; run before updating a host submodule pointer
```

## License

MIT; see [LICENSE](LICENSE).
