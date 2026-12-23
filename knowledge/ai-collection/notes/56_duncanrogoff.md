# 56 duncanrogoff — Automated Veo 3 "Yeti vlog" videos (n8n)
- n8n: prompt-generator agent with a very detailed SYSTEM MESSAGE built from Veo 3 best practices (subject, context, action, dialogue, shot composition, selfie-stick style, varied settings, natural conversation) -> fal.ai renders -> wait 2 min -> check status loop (if not done, wait again) -> download -> Google Drive.
- Pro tip: poll-and-wait loop for async jobs. Lesson: encode best practices once in a system prompt; loop until verified done.
