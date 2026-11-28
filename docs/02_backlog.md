# AI Film Studio — Implementation backlog (agile)
Sprints are ~1 week of work sessions. Each item has an acceptance test. Nothing is "done" without evidence in the repo.

## Sprint 0 — Audit & interview (DONE 27 Nov)
- [x] Read the full package; gap analysis (01_gap_analysis.md)
- [x] Owner interview round 1–3; decisions D-001…D-011

## Sprint 1 — Validate the architecture (no production build)
| # | Item | Acceptance | Status |
|---|---|---|---|
| S1-1 | Private repo `haqiqawaostoura-netizen/ai-film-studio`; Claude attaches it; push register, backlog, gap analysis | Repo has /docs with these files; commit visible | DONE 28 Nov — attached with push access; first commit 174741f on main |
| S1-2 | Apps Script voice route: document interface; baseline run with STT + Whisper QC | Interface doc + baseline evidence + owner listen | Interface documented (03_voice_route_apps_script.md, D-012); folders verified; batch `voice/tests/studio_baseline_1.json` ready — **blocked: waiting for owner's dedicated key** (keys 1/3/4 in use by Celly School) |
| S1-3 | Adapter capability tests (dry-run first): Flow export (both accounts), Veo via AI Studio (one short clip, owner approves the cash cost first), Drive, Make inventory, YouTube Studio scheduling, Higgsfield sandbox persistence | Pass/fail table with logs; failures listed with workaround | Drive (Celly account): folder access PASS (read + add) |
| S1-4 | Role→seat→skill map for all 269 roles | CSV in repo; every role mapped once; owner review | |
| S1-5 | Seat design: 12 seats with mandate, inputs/outputs, autonomy tier, reviewer; QC independence rule | Owner approves architecture v1.0 (gate before building) | |
| S1-6 | Canonical JSON Schemas: project, character, location, scene, shot, asset, task, cost-entry, decision, defect, release | Schemas + validator tests pass in CI | |
| S1-7 | FablePop research: watch-log of ≥6 videos (3 high / 3 lower views), plus 2–3 Arabic AI-drama channels | Research doc with timestamps and observable patterns, no copied IP | |
| S1-8 | Move to the haqiqa account (D-013): copy this project's voice archive to a haqiqa-owned Drive folder; owner sets up the Apps Script copy under haqiqa | File counts match; script folders IDs recorded | 28 Nov: Drive connector now on haqiqa. City of Brass copied (76/76 files, 32.5 MB, byte totals match) to Studio/Voice archive/City of Brass. Mystery docs (65 batches, 597 files) → owner runs `tools/copy_voice_archive.gs` once as haqiqa. Other series (Fakkaha, How-It-Works, Asmai, Woodpecker, roundhead, sixty, ep01) left in Celly per owner. Voice script copy under haqiqa still pending |

## Sprint 2 — Core platform (after architecture approval)
- Registry + cost ledger (repo JSON/CSV first; per-project cap check before every paid call; 70/90/100% alerts)
- Voice adapter around the Apps Script Drive contract (thin, no rewrite, never touches Code.gs or keys), with idempotency key, STT check job and Whisper QC
- Flow operator skill (generation, approval, export) hardened from today's method; Veo adapter if S1-3 passes
- QC skill + independent QC seat (rubric, P0–P3, hiss/loudness/lip-sync/transcript checks)
- Media worker: shotlib (grade match, 0.3 s blends, denoise, loudness) packaged with tests

## Sprint 3 — English pilot (60–90 s original, two characters, one location, 8–15 shots)
- Compare Flow vs Veo route on the same shot briefs; log cost per accepted second and failure types

## Sprint 4+ — Scale by line
- Arabic mystery docs on the new studio rails (regression vs current runbook)
- City of Brass ep.2 on the new rails
- English channel launch decision; first 10–15 min episode
- Feature-length planning (sequence-level orchestration) once episode metrics are stable

## Open owner decisions
- OD-1 Apps Script — RESOLVED 28 Nov (Drive contract, D-012); remaining: dedicated studio key, and a copy under the haqiqa account
- OD-2 GitHub repo — created 28 Nov (`haqiqawaostoura-netizen/ai-film-studio`); DONE (attached 28 Nov)
- OD-3 English channel name / brand / voice casting (after research)
- OD-4 Rights jurisdiction and legal review needs (for commercial/feature work)
- OD-5 Make plan: stay on 2 active scenarios or upgrade (cash → ask)
