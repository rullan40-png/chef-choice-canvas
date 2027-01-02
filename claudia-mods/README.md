# Claudia mods

Claude Code mods (plugin zips) shared between the owner's chats. Not part of the app.

- quick-read 0.7.0: explains and improves the prompt before working, short bold replies, working rules (no automatic stop check), and /contra /revisa /spec /contexto
- claudia-theme 0.4.0: one sunlit yellow (#f6d87a) inside and out, navy green, elvish borders
- session-panel 0.7.0: ON DEMAND with /panel, no model call until opened; screen time, calendar, context graph (this chat only, hover for details), map, commands, files
- context-weather 0.2.1: context-window forecast

Check with `sha256sum -c SHA256SUMS`, then unzip each into its own folder.

## Releasing

Run `claudia-mods/release.sh <dev-mods folder>`: it validates, tests, packages each mod deterministically and rewrites SHA256SUMS.
