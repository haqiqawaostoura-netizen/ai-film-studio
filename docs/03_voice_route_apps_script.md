# Voice route — owner's Apps Script (Gemini TTS → Drive)

## STUDIO INSTANCE (current, 29 Nov 2026) — use this one
- Apps Script project "Studio voice lines (Gemini TTS to Drive)" in **haqiqa.wa.ostoura@gmail.com**, a copy of the Celly School script with one change: `ROOT_ID` = Studio folder `1WFw1IzUvbAjU8ZLr6MzEvwKW7qMiyAp1`. `setup()` run 28 Nov; 5-min timer active.
- Folders: Voice inbox `1ZTckzP1NQH-IaYJJQIyeTgV-i0bj_1Bo` · done `1xxHAycB-NJMlDZBj-w9-982E-CEUbRKe` · Voice batches `1oetIZjerh-OYQrQgPQFiJR__Ht3mRydr`.
- Keys: studio-only keys 7, 8, 9 (owner-added). Script property names must be exactly `GEMINI_KEY_7` / `_8` / `_9` (upper case). The Celly School keys 1/3/4 are not used by the studio.
- First test 29 Nov: "FAILED - no key.txt" → "Script property GEMINI_KEY_7 is missing" (properties were added as `Gemini_key_7`…). Pending owner rename.
- Voice archive (copied, owned by haqiqa): Studio/Voice archive/City of Brass (76 files) and /Mystery docs (597 files, 65 batches).

The Celly School instance below stays the reference for the contract; its folder IDs are no longer used by the studio.

Status: **interface documented, folders reachable (28 Nov 2026); baseline test not yet run.** Per D-010, the route stays "unverified" until the baseline below passes.

## What it is
- Apps Script project "Celly School voice lines (Gemini TTS to Drive)", account cellyschool.official@gmail.com.
- Runs on a 5-minute timer. No web app, nothing to click. The studio talks to it only through Google Drive.
- The code is owner-owned. **Claude never edits Code.gs without asking.** If the timer is missing, the owner runs `setup()` once.

## Drive folders (checked 28 Nov 2026 — all exist, owner cellyschool.official, connector can add files)
| Role | Name | ID |
|---|---|---|
| Input | Voice inbox | `1ek3krhG31DgYDhC1lR456J0HU6ztWN2Y` |
| Finished batch files | Voice inbox/done | `1ToBkCYcsGR1py2T2zpT_h7c8KYtY7aPG` |
| Output | Voice batches | `1aGTyinMyWVP1El7VbemX9pK8JbXnvF7z` |

Connector limits: canEdit/canTrash/canMove = false on these folders, so Claude can only add files and read. Clean-up is the owner's or the script's job.

## Recording job (the adapter contract)
1. Write the batch JSON. Save it with Drive `create_file` into Voice inbox (`contentMimeType: application/json`, `disableConversionToGoogleType: true`).
2. Wait: up to 5 min before the first run, then ≈5 s per line. Each run works ≤5 min and the next run carries on.
3. Done when the batch file is in `done`. Output: folder `"<batch_name> (<date time>)"` in Voice batches, one `<file_name>.wav` per line, plus `<batch_name>.zip` at the end.
4. Download each wav with `download_file_content` (zips > 10 MB can't be downloaded this way).

```json
{
  "batch_name": "<project> voice <n>",
  "model": "gemini-3.8-flash-tts",
  "key": 3,
  "voice": "<narrator description — ONLY for non-Celly narrators>",
  "lines": [
    {"file_name": "line_01", "style": "warm, calm", "text": "Words only.", "voice_name": "Charon"},
    {"file_name": "line_01__b", "style": "warm, calm", "text": "Words only.", "voice_name": "Charon"}
  ]
}
```

## Rules
- `key` ∈ {1, 3, 4}; it defaults to 1. **Keys are shared with Celly School, so ask the owner which key before each job.** Split a big job into one batch per key.
- Quota: 100 recordings per key per model per day; it resets 07:00 UTC (10:00 Qatar). An exhausted batch pauses and resumes by itself.
- One model per project, so the voice never drifts. Studio default: `gemini-3.8-flash-tts` (to be confirmed by baseline).
- `text` holds the words only, no [tags]. Emotion and delivery go in `style`.
- One sentence per line. Longer text becomes `name_p1`, `name_p2`…, joined with a 0.45 s gap.
- A second take has the same text with the suffix `__b`.
- Celly's voice is built in (Sulafat + fixed description), so a Celly batch never has a top-level `voice`. A different narrator needs a top-level `voice` description, so there is **one narrator per batch** (assumption until tested: the top-level description applies to every line).
- Before any big batch, test 3–4 lines with a new voice and let the owner listen.
- Never type, read or copy a key. Keys live in Script properties GEMINI_KEY_1/3/4 and are added by the owner.

## Speech-to-text check job
```json
{"batch_name": "<project> check <n>", "key": 3, "check_folders": ["<output folder ID>"]}
```
This writes `transcripts.json` in the folder. Compare it with the script and flag any take that:
- reads the line twice (≈2× length with a ~1 s pause → cut at the pause and keep the first reading);
- repeats the last sentence;
- adds words;
- reads the style notes aloud;
- drops a first or last word.

Single-syllable lines go to the owner's ear. Our faster-whisper large-v3 QC (qc.py) runs as a second, independent check.

## Failures
- `FAILED - <file_name>.txt`: the line failed twice. Resend only those lines.
- `FAILED - no key.txt`: the key number doesn't match a Script property. Tell the owner.
- Progress: batch file still in inbox = recording; in done = finished; count the wavs.

## Post-processing (every take)
Strip the WAV header, trim silence at both ends, fade in 12 ms and fade out 45 ms. **Never hand-cut "noise" after the last word**, because that cuts real word endings. Character processing (e.g. the mountain chain in City of Brass) runs after this clean.

## Baseline test (S1-2) — pending owner's key choice
- Batch "studio baseline 1": hakawati (Charon), 2 City of Brass lines + 1 `__b` take, Arabic. Compare against the Make 8029546 takes of the same lines (timbre, pace, doubles, tashkeel accuracy).
- Pass = all takes clean on the STT check + Whisper QC, and the owner approves by ear.
- On pass, D-012 makes this the verified studio voice route and Make 8029546 is retired for new work.
