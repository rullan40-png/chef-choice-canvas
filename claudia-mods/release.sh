#!/usr/bin/env bash
# Packages the Claudia mods for every chat: validate, test, zip, checksum.
# Lesson #3 of the AI collection: a repeated task becomes a script, run the same way every time.
#
#   claudia-mods/release.sh <dev-mods folder> [mod ...]
#
# Unchanged mods give byte-identical .plugin files (fixed file times, sorted entries),
# so SHA256SUMS changes only for mods that really changed.
set -euo pipefail

SRC=${1:?usage: release.sh <dev-mods folder> [mod ...]}
shift
MODS=("$@")
[ ${#MODS[@]} -eq 0 ] && MODS=(quick-read claudia-theme session-panel context-weather)
OUT=$(cd "$(dirname "$0")" && pwd)
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

for mod in "${MODS[@]}"; do
  dir="$SRC/$mod"
  [ -f "$dir/.claude-plugin/plugin.json" ] || { echo "✗ $mod: no plugin.json in $dir" >&2; exit 1; }
  claude plugin validate "$dir" >"$WORK/validate.txt" 2>&1 || { cat "$WORK/validate.txt" >&2; echo "✗ $mod: validation failed" >&2; exit 1; }
  if [ -d "$dir/tests" ]; then
    (cd "$dir" && claude plugin test . >"$WORK/test.txt" 2>&1) || { tail -20 "$WORK/test.txt" >&2; echo "✗ $mod: tests failed" >&2; exit 1; }
    tests=$(grep -E '^ [0-9]+ pass' "$WORK/test.txt" | tr -d ' ')
  else
    tests="no tests"
  fi
  # The package: everything but the editor-only types and the tests.
  cp -RP "$dir" "$WORK/$mod"
  rm -rf "$WORK/$mod/.claude-plugin/types" "$WORK/$mod/tests"
  claude plugin validate "$WORK/$mod" >/dev/null 2>&1 || { echo "✗ $mod: the package itself does not validate" >&2; exit 1; }
  find "$WORK/$mod" -exec touch -h -d '2026-01-01 00:00:00 UTC' {} +
  rm -f "$OUT/$mod.plugin"
  (cd "$WORK/$mod" && find . -type f | LC_ALL=C sort | zip -q -X -D "$OUT/$mod.plugin" -@)
  version=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['version'])" "$dir/.claude-plugin/plugin.json")
  echo "✓ $mod $version ($tests)"
done

(cd "$OUT" && sha256sum ./*.plugin | sed 's#\./##' >SHA256SUMS)
echo "SHA256SUMS updated"
