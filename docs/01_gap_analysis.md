# AI Film Studio — Sprint 0 audit and gap analysis
27 Nov 2026 · Author: Claude (Chief Studio Architect) · Status: DRAFT for owner review

## 1. What the package is (read in full: CLAUDE.md, START_HERE, README/MASTER_HANDBOOK, operations 01–08, 19 department manuals, role register, all 269 role files)
- MASTER_HANDBOOK.md is the README plus operations 01–08 plus the 19 department manuals concatenated (848 lines). No content beyond the other files.
- The 269 role files are generated from one template. Measured: each file is 3.0–3.6 KB, but apart from the title and a one-line job description, the text is shared boilerplate (only ~4 lines per file are unique). There is no role-specific craft method, prompt, example, rubric or tool recipe.
- Role register: 161 "AI functional agent", 105 "virtual equivalent / consolidated support" (physical set roles: grips, drivers, caterers…), 3 "human retained".
- Strong parts worth keeping: gate model G0–G9, RACI, autonomy tiers T0–T4, job state machine + idempotency rules, QC rubric with P0–P3 defects, finance formulas (accepted-second cost, forecast at completion, 70/90/100% alerts), the "tests before autonomy" list, evidence boundaries.
- Self-declared: "design and knowledge base, not a tested operational studio"; no schemas, code, tests, adapters or verified integrations.

## 2. What already exists and is proven in our production (not in the package)
| Asset | Evidence |
|---|---|
| Arabic mystery-doc pipeline (long + 3-min Shorts), builders build3/4/5, runbook, performance learnings, scheduled-upload-with-veto | 7+ episodes produced and published on «بين الحقيقة والأسطورة» |
| Cinematic drama pipeline (City of Brass ep.1, 8:39) | Flow stills → Flow video with native lip-sync speech → shotlib edit → denoise → loudness → QC by Whisper |
| Skills: cinematic-story-writer, cinematic-director-dp, cinematic-post-sound, mystery-doc-director, mystery-doc-shots-edit-sound, mystery-doc-qc | Used in production; far deeper than the package's role files |
| Gemini TTS via Make scenario 8029546 (Charon, Algenib, Enceladus…) | Hundreds of lines, incl. 18 today |
| QC tooling: Whisper large-v3 transcript check, mumble/quiet-run scan, TTS tail-burst strip, LUFS, hiss measurement, contact sheets | Used daily |

## 3. Critical gaps and contradictions
| # | Gap | Severity | Proposed handling |
|---|---|---|---|
| G1 | **Voice route contradiction.** Package says the owner replaced Make TTS with Google Apps Script. Every verified voice job so far (incl. today) ran through Make 8029546. No Apps Script source, URL or test exists in the project or chat history. | Blocking for voice architecture | Owner to supply the script source / deployment; until verified, Make 8029546 stays the only *proven* route (but no new Make voice work will be built). |
| G2 | **269 roles ≠ 269 agents.** Templated specs add no craft; running them as agents would multiply cost and noise. | High | Keep the register as a coverage map; build ~12 agent *seats* and ~25–30 deep *skills* by clustering roles; every role maps to one seat+skill. |
| G3 | **No persistent home.** Cloud sandboxes reset (Higgsfield sandbox lost all files today; Claude workspace is per-session). No registry, ledger or asset index outside chat. | High | Choose one system of record (decision D-005). |
| G4 | **Google Flow has no API.** Today's route = Chrome extension + Flow agent + approval clicks + an undocumented asset-redirect export. Brittle: 3 generations failed/timed out, layout changes, popup extensions interfere. | High | Treat Flow as a manual/semi-automated queue; test Veo through Google AI Studio API as the automatable route (paid — needs approval). |
| G5 | **Make plan limits.** Only 2 active scenarios; had to pause "Huroof" today. | Medium | Inventory scenarios; decide plan/consolidation. |
| G6 | **Higgsfield usage rule.** Owner forbids generation credits; sandbox + CDN only. Package lists Higgsfield as a generation route. | Medium | Record as decision; Higgsfield = compute/storage only unless owner changes it. |
| G7 | **Cost control is manual.** Flow credits tracked by hand in the approvals log; no reservation or automatic stop. | High | Build a ledger + per-project cap check before every paid call. |
| G8 | **Governance oversized** for a one-owner channel (10 gates, ~19 seats per feature). | Medium | Right-size by format tier (Short / Episode / Feature). |
| G9 | **FablePop study unverified** (no playback; third-party estimates). English comedy-drama, different language and audience from current channels. | Medium | Research sprint: watch-log 6+ videos, compare with Arabic AI drama channels. |
| G10 | **Missing functions:** thumbnail/title packaging, localization, YouTube analytics loop, music strategy (owner removed music), lip-sync policy, character-consistency method, multi-account Flow credit policy, security of credentials. | Medium | Add to backlog as skills/tests. |
| G11 | **QC independence.** Today the same agent writes and checks. | Medium | Separate QC subagent with its own rubric; owner remains final for release. |

## 4. Proposed target architecture (for validation, not built)
- **Control plane:** Claude (this Project + Claude Code subagents + scheduled tasks) as producer/director/orchestrator; system of record per D-005.
- **Seats (agents):** Producer/Line Producer & Finance · Showrunner/Writer · Director/DP · Visual Generation operator (Flow/Veo) · Voice & Sound · Editor/Finisher · Independent QC · Packaging & Release · Research & Rights · Analytics & Learning · Workflow/Platform engineer · Continuity & Asset registry.
- **Skills:** clustered from the 269 roles + our proven skills (story, director-dp, post-sound, mystery-doc trio) + new ones (packaging, localization, analytics, cost control, Flow operator, Veo operator, voice operator, QC rubric, lip-sync, continuity).
- **Adapters (each must pass a capability test before use):** Apps Script TTS (pending), Make 8029546 TTS (verified, legacy), Flow via Chrome (verified, fragile), Veo/Gemini API via AI Studio (untested), Higgsfield sandbox+CDN (verified), YouTube Studio via Chrome (verified), Drive (verified via Make).
- **Format tiers:** T-S (≤3 min Shorts), T-E (8–40 min episodes), T-F (feature, later).
