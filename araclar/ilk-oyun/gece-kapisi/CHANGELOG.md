# CHANGELOG — Gece Kapısı

## v35.0 (Draft) — Non-AI High-Res Item & Reveal Assets
- **Eşya & Eşik Tezgâhı Varlıkları (Sıfır AI):** `tas.webp` (`220×114 → 640×297` RGBA, CMA `#1957.33` CC0 1.0 bakır-patina tonlaması), `tuz.webp` (`220×124 → 580×382` RGBA, CMA `#1948.206` CC0 1.0 kâse + Wikimedia Commons `File:Halite_crystal.jpg` PD kaya tuzu kristalleri), `tezgah_wood.webp` (`1280×112 → 1280×160` RGBA `q=92`, `kapi-kapali.webp` meşe damarından 1894 mum ışığı tezgâhı).
- **Pencere İfşa & Shader:** `goz-ifsa.webp` (`320×180 RGB → 640×360 RGBA` gümüş-jelatin ıslak plaka göz detayı, 1880s `rahip/normal.webp` kaynağı); WebGL2/GL Compatibility uyumlu `shaders/prop_1894.gdshader` (ince 1894 mum ışığı speküler parıltısı ve kabartma derinliği).
- **Lisans & Kaynak İzlenebilirliği:** `LICENSES.txt` tüm yeni/yükseltilmiş varlıkların tam kaynak URL ve CC0/PD/CC BY-SA lisans bilgileriyle güncellendi.

## v34.6.0 — Tüm Dalgalar: Performans, Tema, Ses & Görsel Bütünlük
- **Görsel & Sahne:** `Buzlu Pencere` düz siyah `+` çerçevesi kaldırıldı; yerine katmanlı **1894 meşe pencere kasası, pervaz, dövme demir köşebentler, orta mandal + perçinler ve buz sarkıtları** eklendi. `Hancı Girişi` arka planına loş sıcak han içi dokusu kondu ve üst HUD hayalet sızıntısı kesildi.
- **UI & Modal:** `pause_panel` altına tam ekran tıklama engelleyen `pause_scrim` eklendi; ortak **`themes/gece_1894.tres`** Godot teması projeye bağlandı.
- **Normal Map & Shader:** 11/11 karakter normal mapleri `GaussianBlur(4.5)` + Sobel `1.05` ile pürüzsüzleştirildi; `candle_25d_portrait.gdshader` içine açık renk elbise/yüz patlamasını önleyen yumuşak roll-off eklendi.
- **Ses & Boyut:** `default_bus_layout.tres` içinde `Master` bus `AudioEffectLimiter` ve ayrı `Voice` bus eklendi. `shotgun/pump_00..13.png` → **WebP** dönüştürüldü, `dark_ambient_1..3.ogg` `3.24 MB → 1.44 MB` küçültüldü (`−1.80 MB`).
- **Paket & Web:** `export_presets.cfg` içinde test/audit scriptleri ve geliştirme klasörleri dışlandı, Web HTML açılış arka planı `#090708` ve meta açıklaması eklendi.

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
