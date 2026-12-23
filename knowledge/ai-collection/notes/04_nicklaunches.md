# 04 nicklaunches — Make Claude Code check its own work after every edit (slideshow, 10 slides; tested Claude Code 2.1.310)
- Two hooks in .claude/settings.json (committed = team) or settings.local.json (personal). Free, ~20 min.
- PostToolUse matcher "Edit|Write" -> format-and-test.sh: 1) Prettier (silent) 2) ESLint on that one file 3) vitest related (only tests importing the edited file). 2.4–4.1 s per edit. Python: ruff+pytest; Go: gofmt+go test.
- Exit codes: 0 = success, nothing reported; 2 = BLOCK, stderr goes back to Claude as its next instruction; 1 = error, user sees it, Claude doesn't, work continues. "Exit 1 is not a block. Use 2."
- Silence is not a pass: hook prints one JSON line with additionalContext ("formatted, ESLint clean, related tests: 1 passed") so Claude knows it passed.
- Stop hook (lint-before-stop.sh): runs when Claude tries to finish; lints every changed + untracked file; catches files written via shell (printf/sed/heredoc never trigger Edit|Write).
- No endless loops: first line checks stop_hook_active (if true, let it stop); built-in cap: 8 straight Stop blocks then the turn ends.
- Trip the hooks on purpose before trusting them: plant a bug, run headless `claude -p --settings ... --debug-file /tmp/hooks.log`, grep "Hooks:". Runs: 24 s/$0.30, 32 s, 20 s.
- Lesson for us: same principle as "a test that can't fail proves nothing" -> plant the bug and watch the guard fire. Matches our heredoc lesson (shell writes bypass Edit hooks).
