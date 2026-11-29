/**
 * One-time copy: this studio's mystery-doc voice archive -> haqiqa.wa.ostoura Drive.
 * Run as haqiqa.wa.ostoura@gmail.com at script.google.com (New project, paste, Run copyArchive).
 * Read-only on the source (Celly School "Mystery Docs — Narration", shared to this account).
 * Safe to run again: files already copied are skipped. Run until the log says "ALL DONE".
 * Excludes other series (Fakkaha, How-It-Works, Asmai, Woodpecker, roundhead, sixty, ep01).
 * Expected total: 65 batch folders, 597 files.
 */
const TARGET_PARENT = "1emYikSeGJpTb5NQ9P7J8YBoL3cblbhNZ"; // Studio / Voice archive
const TARGET_NAME = "Mystery docs";
const SOURCE_BATCHES = [
  "1xScebtseuZnRQ4S9Z6R6eilbwOBkmJE6", // Flannan Isles - voice test A01-A02 (18 Oct 2026 16.04)
  "1aN4DGbLkI3lhu-AkOZ4zlIwqX9KtLd5D", // Voice auditions - male narrators (18 Oct 2026 16.27)
  "1b3CyxQ8tzwSRdhWtKKi7_I6nSfrVCHTI", // Voice auditions v2 - mysterious, faster, deeper (20 Oct 2026 08.33)
  "1zTiTzCE83rQ7PwC7Z7LKR6aizbVmX3J9", // Flannan Isles - narration v3 Algenib (20 Oct 2026 08.49)
  "1HVjLGofpcv1Ekolgmzbn-9vGmpEcj0q4", // Mary Celeste - narration v1 Algenib (20 Oct 2026 17.12)
  "1GWYSFktBLxP8PTBAYSYprRx_MT4xI0V3", // Dyatlov Pass - narration v1 Algenib (21 Oct 2026 19.35)
  "1vvwxB9NWsAz7Sdv2dzk6mqWIxxJm0aau", // Shorts CTA Algenib (21 Oct 2026 20.09)
  "1y01NlwcAAGiRVYU3fOmExoIxDaqzw_Pz", // Roanoke - narration v1 Algenib (22 Oct 2026 07.49)
  "1CPSbCJA6tpCUxWOTfeHgfuQSUWmAyEo7", // Roanoke narration retry 2 (22 Oct 2026 10.37)
  "1oCUeNZretYTs9u5Wttd9CvroHjpY1gx7", // Roanoke A01 v2 hook-first (22 Oct 2026 11.06)
  "1qrPRmjBONlBPD3M7YAi1anVpEa7XOo_Q", // Pharaohs curse narration (22 Oct 2026 15.15)
  "1-hSNv3LvRS8_ZT5GR4flobO0MM1GFMym", // Bermuda narration (22 Oct 2026 17.21)
  "1O5k0mGx76FxHNz7OAqVzHiq2SUJeq7cB", // Cambyses narration (22 Oct 2026 17.49)
  "1fvmpsPeuJwr9dWRASbev_V64-apcaKDX", // Lady Be Good narration (22 Oct 2026 18.31)
  "1RViSAINS4Dr_hPFbxe-UWQU2CxA7MFhh", // Iram Ubar narration (22 Oct 2026 19.02)
  "1wuMxUoO2_TFmlzwCOCf9Ykbr3cPSh9i-", // Flight 19 narration (22 Oct 2026 19.39)
  "1hYd3nQ_8P3xlEwaH4IM7gQbMMH2spSIa", // Atlantis narration (22 Oct 2026 20.09)
  "1JOQ2ELyrse1okpgN7CRVR0V3aea36Ma-", // Dancing plague narration (22 Oct 2026 20.41)
  "13rwSI6iKvqZkS-QWSY1iAFru8lFk7peZ", // Dancing plague narration retry (23 Oct 2026 10.22)
  "1UiSmBCR66HoDlmyShO8bAM6B-TPxergl", // Tunguska narration (23 Oct 2026 10.26)
  "1WzX9TuPPlABbAUeh7EGSWeFo-31SmpFw", // Dancing plague narration retry 2 (23 Oct 2026 10.30)
  "1DcyrzOq07BVX3Kb0S0H6GyId8rQrXS7a", // Tunguska narration v2 (23 Oct 2026 10.34)
  "1AvM4AUFuahMn1xN8r3Ng5CD_RGLdDpNH", // Voynich narration v2 (23 Oct 2026 10.41)
  "1hEh3csEAwLVbVSdwlzRy9xTX7hAEQxRC", // Ourang Medan narration v2 (23 Oct 2026 10.50)
  "1wNhi_KShdo2ampyPipUNepDPBYr0JThh", // Earhart narration v2 (23 Oct 2026 10.57)
  "1N-w436iQ8bWHinVNIE9biDlpsf8ku_9f", // E17 Baghdad battery narration v2 (23 Oct 2026 11.05)
  "1qIxmXZsS47B5_AAJ9iHswP0CpzGhtpmX", // E18 Nazca lines narration v2 (23 Oct 2026 11.12)
  "1CRa90gJC3K535zbJnYFoDPUDUkMHxyZq", // E19 Library of Alexandria narration v2 (23 Oct 2026 11.19)
  "1Ea3Ut9MaHdgEzj51YBiO6Ups8ZeutflE", // e16v3_narration (24 Oct 2026 10.05)
  "1Q2CtpKVMnvqcPMLRysh4Bs8TG98qf7oX", // e16v3_narration_retry (24 Oct 2026 10.14)
  "1yQ1t8EdNDQFdNJS7opJIZJlZNjicyGj1", // E20 Oak Island money pit narration v2 (24 Oct 2026 10.17)
  "17jSmfm5aSYlfFNYqzMe1dieMiU7cfrwA", // E21 Alexander tomb narration v2 (24 Oct 2026 10.27)
  "1BjvFkYCgRkQls6xq5tSvnx3bms_7NZSX", // E22 Antikythera mechanism narration v2 (24 Oct 2026 10.36)
  "1oZ2vqb2QTvMS6gsLss0eshW_GiCrM977", // E23 Cleopatra tomb narration v2 (24 Oct 2026 10.45)
  "1wKKqAy6wiEX3MEQOhT-BV5mXouJk1IfG", // e24_prester_john (24 Oct 2026 15.20)
  "1DMV1SfpbD9wzD5bcRycDwR7VbjpW-mH_", // e24_accent_fix (24 Oct 2026 16.38)
  "1uLEtx2T3u0gPgn9pp14PjaBWhRVqDLeA", // e25_nefertiti_1 (25 Oct 2026 08.42)
  "1hlZE9vLuyBWOtMrcIzSg3vBhzFgr72IW", // e25_nefertiti_2 (25 Oct 2026 08.47)
  "1XmelvusgtGg_99pwh4wfJpakeTYsfGX5", // e26_gobekli (27 Oct 2026 08.42)
  "17ki24090XqENH2VObIgIZwYnPKiNMEGb", // e26_gobekli_v2hook (27 Oct 2026 08.55)
  "1Lpnr26kOkIh08mmRHOBJNm-Vnr9auNRk", // e27_pyramids_narration (30 Oct 2026 13.02)
  "1NUBL6ue7Z_F274lA6mKh6NIsqiuDsOhy", // e27_hook_v2 (30 Oct 2026 13.14)
  "16jDiBRl1R750cEzY2QAr59kZdIiSdiFp", // e28_eldorado_nar (1 Nov 2026 08.40)
  "1yppHlqI2tAc1BwUoU12y1R2o5hCHb6MB", // E07 short v2 (1 Nov 2026 21.19)
  "1f4unqGyGzk_e3aWPBJ5vDMBjkdQvNoiX", // E07S3_A02_redo (2 Nov 2026 00.52)
  "1UXmgzFy72bGykEwgd606Rr2sfQQjR_38", // e29_sphinx_narration_1 (3 Nov 2026 08.39)
  "15ZemtTYr5w-TtjeRHuMHhCEEjIB0O53m", // e29_sphinx_narration_2 (3 Nov 2026 08.45)
  "14nmiXNmiHNPWz330NWO8r_2uvRkX8rVl", // e29_A01v2 (3 Nov 2026 08.53)
  "1BGuzqB7-dWMj7MTCsKnKlOf8AMN_Ig-D", // e30_stonehenge (6 Nov 2026 08.39)
  "1-f1vdcEOQq1lYxr8l5ZUYs9YDShTOTPR", // E105 narration (7 Nov 2026 16.29)
  "1F8UGylwYXMJthmCuT_rkwxYzdXAfhFab", // E105 A03 retake (7 Nov 2026 16.44)
  "1KdaLi-ey-vBuvcgOXtkk7EtItGn3igIC", // E105 accent fix (7 Nov 2026 20.21)
  "1Uq5tuXz1cAXMU6xHGNY816MSqbnNtyTL", // e31_siwa_narration (8 Nov 2026 08.40)
  "1Okk2Ue82XswuNZG3jihR7QmRmovcuN4T", // Shorts E10-E12 (8 Nov) (8 Nov 2026 16.35)
  "1GAFdEudzffmZmB9BTKHpEgIbOVRCr1Mg", // Shorts E11-E12 (8 Nov) (8 Nov 2026 16.43)
  "1gI9VGlH-mguYNzO3bTZjV9VB5KFn2srW", // Shorts E12 (8 Nov) (8 Nov 2026 16.49)
  "1CAl6qXxJTO0rcEKtQVxfbfSNIVXRVZNp", // Shorts retakes (8 Nov) (8 Nov 2026 16.56)
  "1uDr9IcKskthOqczmmGLGDCRgqnie2aDW", // e32_narration (10 Nov 2026 08.39)
  "1kBQV8kSnM1fXM4oxKBPnyqcGiD6bvETw", // e32_A01b (10 Nov 2026 08.45)
  "10rkj8A24HfEmGzS0MJ9B8y_6I8g9vnbc", // e33_zerzura (13 Nov 2026 08.39)
  "1hXfuS7ob1h_wqIIOanANwsqsL_iYRGg1", // e33_A01_revoice (13 Nov 2026 08.45)
  "1ygA8XfHNyaOzIk5NrWz_mVwwRI0fVo7_", // e34_ninth_legion (15 Nov 2026 08.38)
  "1lzbYAM_8li4EMxhz2SdmvJgYLgcAE-Si", // e35_hanging_gardens (20 Nov 2026 12.00)
  "17zoI1PufIQVC8LNqzz5HXizOOwSUvyeV", // e36_narration (22 Nov 2026 20.18)
  "1rI_lPy01WHyxtgCW-4SUXJQ5bZxh0xF_", // e37_babel (24 Nov 2026 08.40)
];

function copyArchive() {
  const start = Date.now();
  const parent = DriveApp.getFolderById(TARGET_PARENT);
  const it = parent.getFoldersByName(TARGET_NAME);
  const root = it.hasNext() ? it.next() : parent.createFolder(TARGET_NAME);
  let copied = 0, skipped = 0;
  for (const id of SOURCE_BATCHES) {
    const src = DriveApp.getFolderById(id);
    const dIt = root.getFoldersByName(src.getName());
    const dst = dIt.hasNext() ? dIt.next() : root.createFolder(src.getName());
    const have = new Set();
    const ex = dst.getFiles();
    while (ex.hasNext()) have.add(ex.next().getName());
    const files = src.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      if (have.has(f.getName())) { skipped++; continue; }
      f.makeCopy(f.getName(), dst);
      copied++;
      if (Date.now() - start > 5 * 60 * 1000) {
        Logger.log("Time limit near: copied " + copied + ", skipped " + skipped + ". Press Run again to continue.");
        return;
      }
    }
  }
  Logger.log("ALL DONE: copied " + copied + " this run, skipped " + skipped + " already there.");
}

// Clean-up (29 Nov 2026): an overlapping second run created 11 duplicate batch folders and
// repeat copies inside folders. trashDuplicateFolders() trashed the 11 folder twins (each a
// subset of its twin); trashRepeatFiles() kept the oldest copy per name and trashed 113
// same-name/same-size repeats. Result: 597 unique mystery-doc files + 76 City of Brass.
// Lesson: never run this kind of copy twice at the same time; a lock would prevent it.
