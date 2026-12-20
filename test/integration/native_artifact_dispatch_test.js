import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const native = process.env.SPIPE_NATIVE_CLI;
const expected = process.env.SPIPE_NATIVE_CLI_SHA256;

function isPE(bytes) {
  if (bytes.length < 64 || bytes.readUInt16LE(0) !== 0x5a4d) return false;
  const pe = bytes.readUInt32LE(0x3c);
  if (pe < 64 || pe + 26 > bytes.length || bytes.readUInt32LE(pe) !== 0x4550) return false;
  const flags = bytes.readUInt16LE(pe + 22);
  const optionalSize = bytes.readUInt16LE(pe + 20);
  return (flags & 0x2002) === 2 && bytes.readUInt16LE(pe + 6) > 0 && // executable, no DLL
    optionalSize >= 2 && pe + 24 + optionalSize <= bytes.length &&
    [0x10b, 0x20b].includes(bytes.readUInt16LE(pe + 24));
}

function isELF(bytes) {
  if (bytes.length < 52 || bytes.readUInt32BE(0) !== 0x7f454c46) return false;
  const type = bytes[5] === 1 ? bytes.readUInt16LE(16) : bytes.readUInt16BE(16);
  return [1, 2].includes(bytes[4]) && [1, 2].includes(bytes[5]) && bytes[6] === 1 &&
    [2, 3].includes(type); // ET_EXEC or position-independent ET_DYN
}

function isMachO(bytes) {
  // Modern macOS uses 64-bit little-endian executables, including universal slices.
  const executableAt = (offset) => offset + 32 <= bytes.length &&
    bytes.readUInt32LE(offset) === 0xfeedfacf && bytes.readUInt32LE(offset + 12) === 2;
  if (executableAt(0)) return true;
  if (bytes.length < 8) return false;
  const magic = bytes.readUInt32BE(0);
  if (magic !== 0xcafebabe && magic !== 0xcafebabf) return false;
  const width = magic === 0xcafebabe ? 20 : 32;
  const count = bytes.readUInt32BE(4);
  if (!count || 8 + count * width > bytes.length) return false;
  for (let i = 0; i < count; i++) {
    const pos = 16 + i * width;
    const offset = width === 20 ? bytes.readUInt32BE(pos) : Number(bytes.readBigUInt64BE(pos));
    if (!executableAt(offset)) return false;
  }
  return true;
}

// Format checks exclude wrappers. Identity comes from an independent admission receipt.
function requireAdmittedCLI() {
  assert.ok(native && isAbsolute(native) &&
    (process.platform !== "win32" || /^[a-z]:[\\/].*\.exe$/i.test(native)),
  "SPIPE_NATIVE_CLI must be an absolute native executable path");
  assert.ok(expected && /^[a-f0-9]{64}$/i.test(expected),
    "SPIPE_NATIVE_CLI_SHA256 must be the SHA-256 from the trusted admission receipt");
  const bytes = readFileSync(native);
  const actual = createHash("sha256").update(bytes).digest("hex");
  assert.equal(actual, expected.toLowerCase(), "native CLI SHA-256 mismatch");
  const check = { win32: isPE, linux: isELF, darwin: isMachO }[process.platform];
  assert.ok(check && check(bytes), "expected a native executable for " + process.platform);
  console.log("Verified native CLI", native, actual);
}

requireAdmittedCLI();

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

test("native artifact dispatch preserves argv, cwd, streams and status for one hop", (t) => {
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

test("native artifact dispatch requires an explicit absolute host", (t) => {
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

test("native artifact dispatch checks the operation before the host", (t) => {
  const cwd = workspace(t);
  for (const args of [[], ["delete"]]) {
    const result = dispatch(cwd, args);
    assert.equal(result.status, 2);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /Usage: spipe artifact/);
  }
});
