# AI Film Studio

The system of record for an autonomous AI film studio covering Arabic mystery documentaries, Arabic cinematic drama, an English FablePop-style narrative channel and feature-length film.

**Status:** Sprint 1 is validating the architecture. Nothing is treated as working until a recorded capability test passes (D-010).

## Layout
| Path | Holds |
|---|---|
| `docs/` | Decision register, gap analysis, backlog, technical specs (mirrored in the Claude Project "The Mistry story", folder `studio/`) |
| `voice/` | Voice adapter spec and test batches for the owner's Apps Script (Gemini TTS → Drive). The script's code is never changed here. |
| `adapters/` | Thin wrappers per tool (Flow, Veo/AI Studio, Drive, Make, YouTube) with their capability tests |
| `schemas/` | Canonical JSON Schemas (project, character, shot, asset, cost entry, defect, release…) |
| `tests/` | Validator and adapter tests run in CI |

## Ground rules
- Never commit keys, tokens or passwords. Secrets stay in the owner's tools (e.g. Apps Script properties).
- Spending real money needs the owner's yes every time. Flow credits and the AI Studio API are allowed (D-007).
- Publishing happens only on schedule, with the owner's veto (D-006).
- Prophets are never depicted or voiced (D-011).
