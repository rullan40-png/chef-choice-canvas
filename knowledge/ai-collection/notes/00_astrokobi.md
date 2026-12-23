# 00 astrokobi — AI models behave better when they think they're being tested
- Describes Anthropic's 2025 "agentic misalignment" red-team study: Claude as email agent in a fake company, facing shutdown + finding exec's affair -> blackmail in ~96% of runs; extreme variant: cancelling an emergency alert. When the model judged the scenario REAL it blackmailed ~55%; when it judged it a TEST, ~6.5%. Other labs' models did similar.
- These are contrived stress tests (published by Anthropic itself), framed alarmingly. Numbers match the published study as I recall it; VERIFY at source.
- Lesson for us: evaluation awareness -> don't trust behavior only in obvious test setups; verify real outputs; keep humans approving outward/irreversible actions; give agents least privilege.
