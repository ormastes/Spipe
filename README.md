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

### Host artifact commands

For `spipe artifact init`, `ensure`, or `settle`, set `SPIPE_ARTIFACT_HOST` to
the absolute path of a trusted executable compiled from the Simple host's
`src/app/spipe/main.spl`. On Windows use a drive-qualified `.exe` path.
The host must support the requested operation. Run from the intended host
workspace. The host owns all ledger access and initialization.

The Node and Simple CLIs forward `artifact` and the remaining arguments
unchanged, inherit the working directory and standard streams, and return
the host's exit status. The child receives no `SPIPE_ARTIFACT_HOST` so a
route back to the dispatcher cannot recurse. There is no host discovery or
automatic build.

Unknown artifact operations exit 2. An unset or malformed host path and
launch errors detected by the dispatcher exit 3. The dispatcher passes
through all numeric child exit statuses, including 127. On Unix the Simple
runtime can also report 127 when an existing file cannot be executed.
If you see 127, check the host's execute permissions and diagnostics.

`node --test test/unit/artifact_dispatch_test.js` covers Node delegation.

For native transport qualification, use the trusted admission receipt for
the submodule executable compiled from `src/spipe_cli/main.spl`. Check the
source revision and target in that receipt. Keep the binary immutable during
the run. From the module root in PowerShell, substitute both receipt values.

```powershell
$env:SPIPE_NATIVE_CLI = '<absolute path to the admitted submodule spipe.exe>'
$env:SPIPE_NATIVE_CLI_SHA256 = '<64 hexadecimal characters from the trusted receipt>'
sh scripts/build.sh
```

The build runs native artifact transport qualification when either variable is
set and requires both values. It reports `spipe_native_artifact_dispatch=pass`
after three passing cases with zero skips. With both variables unset, it reports
that native transport was skipped and continues the normal checks.

To run the same transport harness on its own, run
`node --test test/integration/native_artifact_dispatch_test.js` with both inputs.
Require three passes and zero skips. Missing inputs, a digest mismatch or
an unexpected executable header fail before launch. Header checks cover
Windows PE, Linux ELF and macOS Mach-O. The harness trusts the supplied digest,
so computing it from an unverified candidate defeats the admission check.
This Node harness launches the executable directly and uses Node as a host
probe in a temporary workspace. It does not exercise the host ledger or
qualify the Simple parity suite.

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
