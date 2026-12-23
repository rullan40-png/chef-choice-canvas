# AI collection: what 58 TikToks teach, together

Source: a public TikTok collection of 58 saved AI videos. Each video was downloaded, transcribed (Whisper, checked against TikTok's own captions), its frames or slides read, and noted one by one in `notes/`. Claims were checked at the source (`notes/zz_VERIFICATION.md`).

- **49 videos about AI**, studied and used.
- **9 not about AI** (anime/MBTI edits, Stroop effect, a day-trading course): noted, not used for working rules.
- Numbers in brackets are video numbers (`notes/NN_*.md`).

## 1. Ten lessons the collection agrees on

1. **Context is king: write it once, in plain files.** The agent reads the brand voice, the offer, the customer and the rules *before* working, and output stops being generic. [24, 9, 18, 27, 26]
   → Our MEMORIA.md is the right base. Missing: a context folder per business (customer avatar, real customer questions, voice samples).
2. **Separate the builder from the breaker.** One agent builds, another only tries to break it, a third reviews. Arguing is the point. [12, 5, 30]
   → Same as our "a test that can't fail proves nothing". Add: before a big decision, ask for the strongest case *against* it (counter to sycophancy, verified in [5]).
3. **Enforce rules with checks, not reminders.** Hooks that run lint and tests after every edit, and a Stop hook that won't let Claude finish while something fails. Habits override instructions. [4, 1]
   → Verified against the official docs: only exit code 2 blocks. Plant a bug and watch the guard fire before trusting it.
4. **Silence is not a pass.** A check must say out loud that it passed; a job must be polled until it is really done. [4, 56]
5. **Move repeated work into scripts; keep the model for judgment.** Claude writes the script once, then the script runs for free. [3, 56, 29]
   → We already did this: frozen theme, setup-script auto-install.
6. **Spec before output.** Ask for a JSON or structured spec, edit it, *then* generate. Same with a build plan before code. [15, 41, 35, 44, 12]
7. **Consistency comes from fixed anchors**: a locked seed, one reference image, one voice, one design system or brand skill. Reject outputs that break the anchor. [44, 35, 51, 52, 18]
8. **Learn from outliers and data, not averages.** Study videos with more views than subscribers, build a rubric from winning hooks, then use it to grade new work. Marketing is a loop, not a funnel. [43, 30, 9, 21]
9. **A human approves outward actions; agents get the least access.** Drafts instead of sends, approval before posting, permissions per connector. Models behave differently when they think they're being tested. [27, 9, 54, 0, 18]
10. **Start small and sell value.** One small product first. Simple agents (RAG, email drafts, leads) sell best. Name the exact gap you hit, then learn that. [12, 54, 29, 57]

## 2. Be skeptical of

- **Income claims** are unverified everywhere: [3, 14, 24, 25, 32, 37].
- **Ethically or legally gray tactics**:
  - reusing other people's videos [10]
  - "stealing" data, and calls that pretend to be your assistant [17]
  - removing watermarks, fake rescue videos [37]
  - fake-ID tools [13]
  - face swaps without disclosure [36, 55]
- **Hype framing**: "killed the finance industry" [20], "scariest thing" [0]. Read the source instead.

## 3. Tools by job (from the videos; check before buying)

- **Claude itself:**
  - Cowork, Code, Artifacts, Design, Skills, Projects and Connectors, Chrome, Dispatch [18, 27]
  - plugins from marketplaces [20]
  - MCP connectors by URL [31]
- **Agent and repo picks** [22]:
  - markitdown (documents to markdown)
  - awesome-mcp-servers
  - crewAI
  - skyvern (browser tasks)
  - mcp-use
  - goose
  - ponytail (less code)
  - video-use (video editing by agent) [28]
- **Images and video:**
  - ChatGPT Image, Nano Banana Pro, Google Flow / Veo 3 [15, 36, 56]
  - Kling 3.0, Seedance, Higgsfield [7, 35]
  - Leonardo [44], HeyGen [55], Midjourney, Topaz, Magnific [42]
- **Voice and music:** ElevenLabs (clone, video-to-voice) [35, 55]; Suno, Udio [42]
- **Marketing ops:**
  - Metricool (scheduling), ManyChat (DMs), Looker Studio (analytics), Surfer (SEO) [9]
  - Google Search Console: Generative AI report [2]
  - Whop ads [6], clipping platforms [21]
- **Automation:** n8n + fal.ai [56, 57]; Telegram reports [26, 29]; NFC triggers [29]

## 4. What this changes in how we work (all projects)

- **Context:**
  - Keep MEMORIA.md for style and rules.
  - Add, per business, a context folder: customer avatar, real customer questions, voice samples, offer.
  - Have Claude read it before writing anything.
- **Verification:**
  - Ask "what would break this?" and "argue against it" before agreeing.
  - Use the long-document check: contradictions, numbers that don't add up, claims that change. [18]
- **Enforcement:** turn the most important rules into hooks (exit 2), and trip each hook on purpose once.
- **Cost:** when a task repeats, have Claude write a script for it.
- **Marketing (La Valentina):**
  - Run the loop research → content → distribution → analytics → research.
  - Write hooks from outliers, then grade them with a rubric.
  - Keep a fixed brand kit as a skill.
