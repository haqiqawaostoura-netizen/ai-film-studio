# Studio baseline 1 — results (29 Nov 2026)
Route: studio voice script (haqiqa.wa.ostoura), model gemini-3.8-flash-tts, key 7, voice Charon + hakawati description.
Output folder: Voice batches/"studio baseline 1 (29 Nov 2026 08.06)" `1E1NiYp2NigW0aTAZRhjmLeBacaCzxlx7`.

| Take | Raw | Script STT check | Fault | Clean |
|---|---|---|---|---|
| hak_01 | 3.43 s | مساء الخير يا سادة يا كرام | none | 3.12 s |
| hak_01__b | 2.63 s | مساء الخير يا سادة يا كرام | none | 2.30 s |
| hak_02 | 9.85 s | ثم بدأت الصحراء رمال بلا نهاية ×2 | **read twice** (1.12 s pause at 4.26 s) | cut at 4.82 s, first reading kept → 4.38 s |

Clean = cut (hak_02 only) → trim silence both ends (−50 dB) → fade in 12 ms / out 45 ms; 24 kHz mono 16-bit.
Run log: 1st attempt failed "GEMINI_KEY_7 is missing" (property name case); after rename the batch file still in the inbox was picked up automatically on the next timer run; STT check job worked (transcripts.json).
Lesson confirmed: a two-sentence line doubles → split into _p1/_p2 in future batches.
Status: technical PASS; **awaiting owner listen** (Fusha, timbre, pace vs Make takes) before the route is marked verified.
