# 03 oogwaybusiness — Make Claude Code do things for ~0 usage
- Core trick: don't have Claude do repetitive manual tasks itself each time (posting, titles, descriptions, images). Have Claude Code WRITE SCRIPTS once (cheap), then scripts run repeatedly for zero model usage.
- Prompt: "Which specific steps in my workflow can be done with Python or other scripts so you don't spend usage? Don't lower quality or speed."
- Claims: 100 TikTok Shop posts + 10 3D videos/day on ~$700/mo of subscriptions, "$30k/mo" (unverified).
- Lesson for us: same as our frozen theme (computed once, stored as literal) and setup-script auto-install: move repeatable work into deterministic code; reserve the model for judgment.
