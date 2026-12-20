# SPipe

SPipe is the portable LLM process module for Simple projects. It packages the
pipeline commands, SPipe testing skill, templates, expert directories, setup
scripts, and integration docs that can be mounted into a host repository.

## Layout

- `doc/00_llm_process/spipe/` - SPipe testing and loop docs.
- `doc/00_llm_process/skill_command/` - command and skill command payloads.
- `doc/00_llm_process/template/` - reusable expert/skill templates.
- `doc/00_llm_process/project_expert/` - project and subproject experts.
- `doc/00_llm_process/tool_expert/` - tool integration experts.
- `doc/00_llm_process/domain_expert/` - domain experts.
- `.claude/`, `.codex/`, `.gemini/` - agent command payloads.
- `plugin/`, `mcp/`, `cli/` - reserved package roots for SPipe plugin,
  MCP, and CLI code.
- `scripts/` - host-repo setup and link scripts.

## CLI and MCP

The package exposes two dependency-free Node entrypoints:

```sh
node cli/spipe.js info
node cli/spipe.js experts
node cli/spipe.js doctor ../..
node cli/spipe.js release-guide
node cli/spipe.js release-capabilities
node cli/spipe.js review-capabilities
node mcp/server.js
```

`doctor` checks both reusable SPipe process surfaces and host mount invariants
such as `.spipe/doc`, `.spipe/spipe_project`, `.spipe/spipe`, and
`examples/spipe`.

When installed as an npm-style package, the binaries are `spipe` and
`spipe-mcp`.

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
node --test test/integration/native_artifact_dispatch_test.js
```

Require three passes and zero skips. Missing inputs, a digest mismatch or
an unexpected executable header fail before launch. Header checks cover
Windows PE, Linux ELF and macOS Mach-O. The harness trusts the supplied digest,
so computing it from an unverified candidate defeats the admission check.
This Node harness launches the executable directly and uses Node as a host
probe in a temporary workspace. It does not exercise the host ledger or
qualify the Simple parity suite.

### Runtime requirements (Simple build)

Stage 1 of the Simple-language migration ports the executable surfaces to
Simple:

- `bin/spipe` / `bin/spipe.cmd` run `src/spipe_cli/main.spl`, porting the core
  subcommands (`info`, `experts`, `link-plan`, `doc-root`, `doc-link`,
  `doctor`, `skill`, `fine-tune-guide`, `fine-tune-model-guide`,
  `fine-tune-template`) with byte-identical stdout. Unported subcommands
  (release/review planning, remaining fine-tune family) exit 3 with a pointer
  to the Node CLI.
- `bin/spipe-mcp` / `bin/spipe-mcp.cmd` run `src/spipe_mcp/main.spl`, an
  MCP stdio server with the same tool advertisement as `mcp/server.js`; the
  doc/read tools and the `spipe://skill` resource are native Simple, while the
  release/review planning tools return a `-32000 not yet ported` error until
  their stage lands.

Both wrappers prefer an admitted native executable at
`build/simple-bin/spipe{,-mcp}` (sha256 sidecar admission) and otherwise run
the sources on a Simple runtime in interpreter mode. A runtime is discovered
via, in order:

1. the `SPIPE_SIMPLE` environment variable (path to a `simple` binary or to a
   checkout containing `bin/simple`);
2. `../../bin/simple` relative to this module (the host Simple checkout when
   SPipe is mounted at `<host>/.spipe/spipe-migration`).

`SIMPLE_LIB` is inherited or defaults to the host checkout's `src`. With no
discoverable runtime the wrappers exit 127; the Node build remains the
fallback for unported commands and for the full 27-tool MCP surface
(`node cli/spipe.js …`, `node mcp/server.js`). `scripts/build.sh` skips the
Simple smoke checks (without failing) when no runtime is present.

Protected release operations include guarded local session mutation, but not
protected-ref or publication authority. With `SPIPE_RELEASE_SESSION_TOKEN`
configured, the CLI and MCP server can fetch an exact target, create one owned
worktree/branch, verify its live Git path/branch/HEAD/base/uniqueness, and rebase
that clean owned branch. Other release tools plan periodic fix discovery,
explicit beta backports, mandatory forward-ports, immutable candidates, and
promotion without rebuild. They never select or cherry-pick a fix, update a
protected ref, build, tag, push, delete, or publish.

Shipped CLI/MCP beta-backport planners support only an exact patch-equivalent
cherry-pick (`adaptation_reason` must be `none`, and the verified adaptation
receipt must be empty). Adapted backports fail closed as unsupported until an
authenticated adaptation-review broker is configured and exposed publicly.

## Guarded release operations

Each planner accepts one exact JSON object and returns a hashed, non-mutating
plan:

```sh
node cli/spipe.js release-session-plan '<json>'
node cli/spipe.js release-session-start '<json>'
node cli/spipe.js release-session-status '<json>'
node cli/spipe.js release-session-sync '<json>'
node cli/spipe.js release-main-fix-discovery-plan '<json>'
node cli/spipe.js release-beta-backport-plan '<json>'
node cli/spipe.js release-forward-port-plan '<json>'
node cli/spipe.js release-candidate-plan '<json>'
node cli/spipe.js release-candidate-verified-plan '<json>'
node cli/spipe.js release-promotion-plan '<json>'
node cli/spipe.js release-withdrawal-plan '<json>'
```

External protected authorities remain responsible for reviewed integration,
signed annotated tag creation, exact single-tag push, and publication.

## Server-side review admission

`review-request-create` creates a closed non-mutating request for a repository,
pull request, isolated session, or feature. Requests cannot supply a head SHA.
`review-admission-validate` accepts only a current, unexpired receipt verified
by a configured dedicated broker whose integration ID is pinned by the server.
See `doc/00_llm_process/spipe/review_admission.md` for the receipt and trust
boundary. Neither command replaces release or npm environment approvals.

GitHub forbids a pull-request author from submitting an `APPROVED` review on
their own PR. SPipe therefore uses the separate short-lived
`SPipe Self Review Admission` required check; it never claims a GitHub approval.
The closed request must carry current user-authorization actor/timestamp/receipt
evidence which the broker authenticates. Ordinary reviewed code/text is then
default-eligible, subject to operator JSONL deny/constrain policy and fixed
secret/ruleset/signing/review-authority restrictions. The broker binds the exact
head, base, diff, ruleset, policy, receipts, and expiry, and registers fail-closed
status invalidation; changed or expired input requires fresh authorization,
review, and evaluation. Denials return an exact reason code and remediation.
Run `spipe self-review-guide` whenever an agent searches for `self approve`,
`approve PR`, or `author cannot approve`; it prints the exact review, protected
dispatch, and exact-head polling workflow.

The CLI also owns the reusable LLM fine-tune process. It can initialize host
attempt registries, record data downloads, model research, base-model choice,
tuning method, training script, eval results, retry decisions, and app/server
handoff evidence:

```sh
node cli/spipe.js fine-tune-init
node cli/spipe.js fine-tune-options
node cli/spipe.js fine-tune-next <attempt_id>
node cli/spipe.js fine-tune-report <attempt_id>
node cli/spipe.js fine-tune-verify <record.sdn>
```

Final requirement generation remains user-gated. Use
`fine-tune-select-requirements` only after the user chooses one feature option
and one NFR option.

## Build Check

Run the package layout check before publishing or updating a host submodule
pointer:

```sh
sh scripts/build.sh
```

Host repositories that mount SPipe as submodules should also keep the parent
index entries as gitlinks. In the Simple host, run:

```sh
sh scripts/check-spipe-submodule-gitlinks.shs --check
```

## Local knowledge ownership

SPipe supports common, company, organization, project, user, and host knowledge
without copying owner-controlled repositories. Plan a first-user workspace
interactively, then review and apply the same choices. Run these commands from
the identified core checkout; deployment scripts expand the quoted literal
`"{home}"` to the current account home on Windows, Linux, macOS, and BSD.
It is a script path value, not shell substitution:

```sh
node scripts/setup-spipe-workspace.mjs init --interactive --dry-run --common "{home}/.spipe" --root "{home}/spipe"
node scripts/setup-spipe-workspace.mjs init --interactive --common "{home}/.spipe" --root "{home}/spipe" --apply
```

The default common checkout is `{home}/.spipe`; private workspace state is under
`{home}/spipe`, with `{home}/spipe/common` routing to the common checkout. Install or
update common using an approved Internet or intranet source (plan first):

```sh
node scripts/install-spipe.mjs --source auto --checkout "{home}/.spipe" --workspace "{home}/spipe"
node scripts/install-spipe.mjs --source auto --checkout "{home}/.spipe" --workspace "{home}/spipe" --apply
```

After cloning an ordinary project, register its existing Git root without
copying or modifying it:

```sh
node scripts/setup-spipe-workspace.mjs init --interactive --dry-run \
  --project my-project --project-path /path/to/my-project
```

Set `SPIPE_HOME` for an explicit common checkout. Otherwise discovery checks a
project `.spipe/common`, compatibility project mounts, `{home}/.spipe`,
`{home}/spipe/common`, legacy `{home}/spipe`, legacy `{home}/.spipe/common`, then an identified
direct checkout. Set `SPIPE_WORKSPACE` for an explicit private workspace; its
default is `{home}/spipe`. Existing legacy setup scripts remain compatibility adapters.
For a dedicated intranet mirror, see
`docs/INTRANET_MIRROR_AND_DISCOVERY.md`; mirror publication always requires an
explicit reviewed apply operation.

See `doc/00_llm_process/knowledge/index.md` for ownership and update rules.

## Host Setup

From a host repository with this project mounted at `.spipe/spipe`:

```sh
sh .spipe/spipe/scripts/setup-spipe-links.sh
```

By default this links reusable SPipe surfaces into `doc/llm_process`. Host
repositories can override the process-doc root with `.spipe/config.sdn`:

```sdn
docs:
  host_process_doc: doc/00_llm_process
```

The Unix setup script also accepts `--doc-root PATH` or `SPIPE_DOC_ROOT=PATH`.

On Windows PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .spipe\spipe\scripts\setup-spipe-links.ps1 -DocRoot doc\00_llm_process
```

Use `--force` or `-Force` only when replacing existing host directories with
links to this module.

## Subproject Experts

For repositories with subprojects stored as Git submodules, create
`.spipe/subproject_links.sdn` in the host repo. Each non-comment line links a
host expert target to a source directory inside the submodule:

```sdn
doc/00_llm_process/project_expert/example|examples/example/doc/00_llm_process/project_expert/example
```

The Unix setup script creates symlinks. The PowerShell setup script creates
Windows junctions.
