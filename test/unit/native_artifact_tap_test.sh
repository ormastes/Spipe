#!/bin/sh
set -eu

ROOT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)"
parser="$ROOT_DIR/scripts/check-native-artifact-tap.awk"
scratch="$(mktemp -d)"
trap 'rm -rf "$scratch"' EXIT

cat > "$scratch/probe.mjs" <<'EOF'
import test from "node:test";

test("first TAP case", () => {});
test("second TAP case", () => {});
test("third TAP case", () => {});
EOF

node --test --test-reporter=tap "$scratch/probe.mjs" > "$scratch/node.tap"
awk -f "$parser" "$scratch/node.tap"

reject() {
  if awk -f "$parser" "$2"; then
    printf 'TAP guard accepted %s\n' "$1" >&2
    exit 1
  fi
}

if ! awk '/^# (tests|pass|fail|cancelled|skipped|todo) / { print; rows++ }
           END { exit (rows != 6) }' "$scratch/node.tap" > "$scratch/footer.tap"; then
  printf '%s\n' 'Expected six count rows in Node TAP' >&2
  head -n 40 "$scratch/node.tap" >&2
  exit 1
fi
reject 'a summary without verdicts' "$scratch/footer.tap"
sed 's/^ok 2 - /not ok 2 - /' "$scratch/node.tap" > "$scratch/contradiction.tap"
reject 'a failure with an all-passing summary' "$scratch/contradiction.tap"
sed 's/^ok 2 - .*/& # SKIP unavailable/' "$scratch/node.tap" > "$scratch/skip.tap"
reject 'a skipped verdict with a zero-skipped summary' "$scratch/skip.tap"
sed '/^# pass /p' "$scratch/node.tap" > "$scratch/duplicate.tap"
reject 'a duplicate count' "$scratch/duplicate.tap"

printf '%s\n' 'spipe_native_artifact_tap_test=pass'
