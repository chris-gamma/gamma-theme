#!/usr/bin/env bash
# Stop hook: when the code changed since the last check, run the theme's checks on the
# pinned Node and hand any failure back to Claude. Each state is checked once;
# changes to Markdown and docs/ alone, committed or not, don't trigger a run.
set -uo pipefail
input=$(cat)
[ "$(jq -r '.stop_hook_active // false' <<<"$input")" = true ] && exit 0
cd "${CLAUDE_PROJECT_DIR:-$PWD}" || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0
state=${CLAUDE_STOP_CHECK_STATE:-"$(git rev-parse --git-dir)/claude-stop-check"}
head=$(git rev-parse HEAD)
untracked=$(git ls-files --others --exclude-standard)
key=$( { echo "$head"; git diff HEAD; [ -n "$untracked" ] && xargs -d '\n' sha1sum <<<"$untracked"; } | sha1sum | cut -c1-40)
last_key=$(sed -n 1p "$state" 2>/dev/null); last_head=$(sed -n 2p "$state" 2>/dev/null)
[ "$key" = "$last_key" ] && exit 0
code() { grep -vE '(^$|\.md$|^docs/)' || true; }
dirty=$( { git diff --no-renames --name-only HEAD; echo "$untracked"; } | code)
since=$( { git diff --no-renames --name-only "${last_head:-none}" HEAD 2>/dev/null || echo unknown; } | code)
if [ -z "$dirty$since" ]; then
  printf '%s\n%s\n' "$key" "$head" > "$state"; exit 0
fi
nvm_bin="$HOME/.local/share/nvm/v$(tr -d '[:space:]v' < .nvmrc 2>/dev/null)/bin"
[ -d "$nvm_bin" ] && PATH="$nvm_bin:$PATH"
report=""
export SHOPIFY_CLI_NO_ANALYTICS=1
tc=$(npx --no-install shopify theme check --no-input --output json --fail-level error 2>&1)
if [ $? -ne 0 ]; then
  # The JSON is one line; skip anything else the CLI prints around it, such as agent hints.
  errors=$(jq -Rr --arg root "$PWD/" 'fromjson? | select(.issues?) | .issues[] | select(.severity == "error") | "\(.filePath | ltrimstr($root)):\(.startRow) \(.check): \(.message)"' <<<"$tc" 2>/dev/null | head -n 20)
  report+=$'Theme Check errors (npm run check:json for all of them):\n'"${errors:-$(head -c 1500 <<<"$tc")}"$'\n\n'
fi
if ! out=$(npm run --silent check:js 2>&1); then report+=$'JavaScript types (npm run check:js):\n'"$(tail -n 20 <<<"$out")"$'\n\n'; fi
if ! out=$(npm test --silent 2>&1); then report+=$'Unit tests (npm test):\n'"$(tail -n 30 <<<"$out")"$'\n\n'; fi
if ! out=$( { git diff --check && git diff --cached --check; } 2>&1); then report+=$'Whitespace (git diff --check):\n'"$(head -n 20 <<<"$out")"$'\n'; fi
# Record the commit only when it passed as committed, so one that failed, or passed with uncommitted fixes, is checked again.
[ -z "$report$dirty" ] || head=$last_head
printf '%s\n%s\n' "$key" "$head" > "$state"
[ -z "$report" ] && exit 0
jq -n --arg r "The repository checks failed on the current changes. Fix them, or say why they can't pass:"$'\n\n'"$report" '{decision: "block", reason: $r}'
