import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";

const cli = resolve("cli/spipe.js");
const plugin = resolve("plugin/cli/spipe.js");

function dispatch(cwd, args, host, entry = cli) {
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.toUpperCase() === "SPIPE_ARTIFACT_HOST") delete env[key];
  }
  if (host) env.SPIPE_ARTIFACT_HOST = host;
  const result = spawnSync(process.execPath, [entry, "artifact", ...args], {
    cwd, env, input: "stdin", encoding: "utf8", timeout: 10000,
  });
  assert.ifError(result.error);
  return result;
}

test("artifact forwards one argv vector, working directory, streams and status", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "spipe artifact "));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  // Node consumes argv[1] as the script name. Only a literal "artifact"
  // in the caller's directory can start this transport probe.
  writeFileSync(join(cwd, "artifact"), [
    "if (process.env.SPIPE_ARTIFACT_HOST !== undefined) process.exit(99);",
    "process.stdout.write(process.argv.slice(2).join('\\0'));",
    "process.stdin.pipe(process.stderr);",
    "process.exitCode = process.argv[2] === 'init' ? 0 : 41;",
  ].join("\n"));
  for (const operation of ["init", "ensure", "settle"]) {
    const args = [operation, "--owner", "alpha beta", "", "x\"y\\", "$HOME & %PATH% ; *", "--", "한글"];
    const result = dispatch(cwd, args, process.execPath, operation === "settle" ? plugin : cli);
    assert.equal(result.status, operation === "init" ? 0 : 41, result.stderr);
    assert.equal(result.stdout, args.join("\0"));
    assert.equal(result.stderr, "stdin");
  }
});

test("a host exit of 127 retains its output and status", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "spipe status "));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  writeFileSync(join(cwd, "artifact"), [
    "process.stdout.write(process.argv[2]);",
    "process.stderr.write('host failure');",
    "process.exitCode = 127;",
  ].join("\n"));
  const result = dispatch(cwd, ["ensure"], process.execPath);
  assert.equal(result.status, 127);
  assert.equal(result.stdout, "ensure");
  assert.equal(result.stderr, "host failure");
});

test("an existing non-executable file produces a Node launch error", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "spipe nonexec "));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  // Unix denies execute permission. Windows rejects the invalid executable image.
  const host = join(cwd, "nonexec.exe");
  writeFileSync(host, "", { mode: 0o600 });
  const result = dispatch(cwd, ["ensure"], host);
  assert.equal(result.status, 3);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /cannot start SPIPE_ARTIFACT_HOST/);
});

test("missing and relative hosts fail without discovery", () => {
  for (const host of [undefined, "spipe", "./spipe.exe"]) {
    const result = dispatch(process.cwd(), ["ensure"], host);
    assert.equal(result.status, 3);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /SPIPE_ARTIFACT_HOST.*absolute/);
  }
});

test("a missing executable produces a launch error", () => {
  const result = dispatch(process.cwd(), ["settle"], join(cli, "missing.exe"));
  assert.equal(result.status, 3);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /cannot start SPIPE_ARTIFACT_HOST/);
});

test("unsupported operations fail before host dispatch", () => {
  for (const args of [[], ["delete"]]) {
    const result = dispatch(process.cwd(), args, process.execPath);
    assert.equal(result.status, 2);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /Usage: spipe artifact/);
  }
});
