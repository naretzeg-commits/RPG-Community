# CHANGELOG — Gece Kapısı

## v5.0.0 — Director's Cut
- **1894 Visuals & Atmosphere:** Dual-layer foreground/background snow parallax, per-character `eye_y` candle-glint calibration in `candle_25d_portrait.gdshader`, door-open wind gust lantern sway, smooth `SceneFadeLayer` crossfade transitions.
- **Replayability & Depth:** **Custom Night Sandbox** with deterministic shareable `SEED` codes, **Dawn Watchman Grade (`S / A / B / C / F`) & Score Breakdown**, **Warm Haven Synergy** (Wood + Tea → `+1 Attention`), rare **"Letter Slid Under the Door"** event, 1-click **Next Night** & **Retry Night** buttons.
- **Web & QA:** Custom 1894 dark-amber HTML5 loading theme + `deploy_web_ready.bat`, `DirectorCutTests.gd` (Seed determinism, S–F grade math, synergies, Door Letter).

## v4.0.0 — Steam & Tactile Masterpiece Release
- **Tactile Inspections:** Interactive Lantern Shadow Sweep, Pocket Watch Stutter-Catch (`[C]` / click +3 Sanity), Half-Lament 2-Verse Selector, weighted iron bolt damping.
- **New Content:** **Night 4 — Kör Yıldız Tutulması** (6 doors bonus siege), **6 Collectible 1894 Innkeeper Diary Pages** + Journal **Archive (N/6)** tab, **3 Hearth Alliances** (Selim+Kenan, Zübeyde+Leyla, Bekir+Derviş), random siege ambience, window frost re-freeze.
- **Cinema, Controls & Store:** Ink-stamp pulse animation, New Ending brass seal, full **Gamepad (Xbox / DualSense)** support, **`F12` Photo Mode** (`user://screenshots/`), `publish_itch.bat` & `steam_app_build.vdf`, `LocalizationAudit.gd`, `RegressionSuite.gd` v4 (1000-run Zübeyde invariant).

## v3.0.0 — Commercial Indie Release Candidate
- **Visuals & Shaders:** Real-time `hearth_fire.gdshader` (amber/cold-blue mimic flame), outdoor visitor silhouette behind frosted window glass, 256px 6-layer Windows `icon.ico` (0 export warnings).
- **Audio & Voice:** 3-slider mixer (Ambience / Foley / Character Voice), 8-character foley entry signatures, 4-test specific sound cues, 3-tier dynamic tension pitch layer, 0.8s vacuum silence before timber slam.
- **Gameplay Depth:** 3-choice Hearth Accusation Crisis v2, Hot Tea hospitality (+6 Sanity), Back-Window Tap event, 3 Difficulty Modes (`Hikâye Nöbeti`, `Klasik Bekçi`, `Kör Ayaz`), 12 Achievements, 7th Secret Epilogue (*"Hancı'nın Vasiyeti"*), Journal contradiction highlighting.
- **Narrative & Localization:** Multi-night guest memory across all 8 characters (TR + EN), skippable 1894 atmospheric prologue intro, 100% EN dossier verification.
- **QA & Store:** `RegressionSuite.gd` (500-run Zübeyde invariant + all systems), `press_kit/` store copy & screenshots.

## v2.1.0 – v2.3.0
- Mastered 5 real Turkish voice recordings for Kâtip Selim (`selim_1`, `selim_korku`, `selim_peek`, `selim_mimic_1/2`) with two-throat mimic DSP, exact TR/EN text sync, and real-time voice-peak lip-sync.
- Per-beat physical door knock recoil, Hearth dead-still mimic tell, oil refill loop, F1 Quick Controls, 2-step Save Reset, Night 3 Final Gate climax.

## v2.0.0
- Modular refactor (`SaveManager`, `DoorStage`, `HearthStage`, `EventDirector`, `JournalOverlay`), `candle_25d_portrait.gdshader`, `frost_vignette.gdshader`, Door Peek `[V]`, Learned Mimic v2, `PlaythroughTest.gd`, `VisualAudit.gd`.
