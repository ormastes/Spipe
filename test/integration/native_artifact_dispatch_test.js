import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { closeSync, mkdtempSync, openSync, readSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const native = process.env.SPIPE_NATIVE_CLI;
const options = { skip: !native && "set SPIPE_NATIVE_CLI to the compiled submodule CLI" };

// bin/spipe can fall back to source. Reject scripts even if renamed.
if (native) {
  assert.ok(isAbsolute(native), "SPIPE_NATIVE_CLI must be absolute");
  const fd = openSync(native, "r");
  try {
    const prefix = Buffer.alloc(2);
    readSync(fd, prefix, 0, prefix.length, 0);
    assert.notEqual(prefix.toString(), "#!", "use the native executable, not a wrapper");
  } finally {
    closeSync(fd);
  }
}

function workspace(t) {
  const cwd = mkdtempSync(join(tmpdir(), "spipe native artifact "));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  return cwd;
}

function dispatch(cwd, args, host) {
  const env = { ...process.env, SPIPE_MODULE_ROOT: root };
  for (const key of Object.keys(env)) {
    if (key.toUpperCase() === "SPIPE_ARTIFACT_HOST") delete env[key];
  }
  if (host) env.SPIPE_ARTIFACT_HOST = host;
  const result = spawnSync(native, ["artifact", ...args], {
    cwd, env, encoding: "utf8", input: "host input", timeout: 10000, windowsHide: true,
  });
  assert.ifError(result.error);
  return result;
}

test("native artifact dispatch preserves argv, cwd, streams and status for one hop", options, (t) => {
  const cwd = workspace(t);
  // The absolute Node executable must receive "artifact" as its first argument
  // in this directory to find the probe. Never dispatch to a real host ledger.
  writeFileSync(join(cwd, "artifact"), [
    "if (process.env.SPIPE_ARTIFACT_HOST !== undefined) process.exit(99);",
    "process.stdout.write(process.argv.slice(2).join('\\0'));",
    "process.stdin.pipe(process.stderr);",
    "process.exitCode = ({ init: 0, ensure: 41, settle: 127 })[process.argv[2]];",
  ].join("\n"));
  for (const [operation, status] of [["init", 0], ["ensure", 41], ["settle", 127]]) {
    const args = [operation, "--owner", "alpha beta", "", "x\"y\\", "$HOME & %PATH% ; *", "--", "한글"];
    const result = dispatch(cwd, args, process.execPath);
    assert.equal(result.status, status, operation + ": " + result.stderr);
    assert.equal(result.stdout, args.join("\0"));
    assert.equal(result.stderr, "host input");
  }
});

test("native artifact dispatch requires an explicit absolute host", options, (t) => {
  const cwd = workspace(t);
  for (const host of [undefined, "spipe", "./spipe.exe"]) {
    const result = dispatch(cwd, ["ensure"], host);
    assert.equal(result.status, 3);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /SPIPE_ARTIFACT_HOST.*absolute/);
  }
  const missing = dispatch(cwd, ["settle"], join(cwd, "missing.exe"));
  assert.equal(missing.status, 3);
  assert.equal(missing.stdout, "");
  assert.match(missing.stderr, /cannot start SPIPE_ARTIFACT_HOST/);
});

test("native artifact dispatch checks the operation before the host", options, (t) => {
  const cwd = workspace(t);
  for (const args of [[], ["delete"]]) {
    const result = dispatch(cwd, args);
    assert.equal(result.status, 2);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /Usage: spipe artifact/);
  }
});
