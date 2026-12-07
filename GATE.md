# GATE — Point & Click "The Last Lighthouse Cat" Submit ke-2 (r10)

Competition: Best Point & Click Game (make.fun) — juara 1 $20, total $100, paid 50.
Deadline: 8 Dec 2026 03:00 WIB. Live rank 1 at harvest: @adnyana (blind board).
Entry currently on server: 01a24d59 (old prejudge 8.90) — unchanged by this lane.

## Gate rules
- Prejudge GPT independen (openai-gpt6-luna-standard, Multos :18091): median of 3 samples ≥ 9.9/10.
- Duel BT (glm-5-3-flash, Multos :18091) vs real top-board refs (@adnyana, @loanena, @tukiman): ≥ 0.75.
- Builder: openai-gpt6-astra (Multos :18091), verified live. Entry language: English.
- DILARANG submit di bawah gate.

## Results per iteration (prejudge median / duel BT / tests)
- r4 (run 0548): median 9.5 (v4), 9.4 (v5); BT 0.9775 (18W-0L); tests —.
- r5 (packet v6): 9.5/9.4/9.4 → median 9.4 (C4 9.1–9.2 weakest); tests 153/153; commit 0cb7644.
- r6 (packet v7): 9.5/9.5/9.5 → median 9.5 (C1 9.7, C2 9.3–9.5, C3 9.5, C4 9.5–9.6, C5 9.2–9.4); tests 162/162; commit 836da0e.
- r7 (packet v8): 9.5/9.3/9.2 → median 9.3 (C3 9.0–9.3 weakest); BT 0.9918 (18W-0L); tests 175/175; commit 46bee78.
- r8 (packet v9): 9.4/9.5/9.5 → median 9.5 (C3 cured 9.4–9.6; C2 9.2–9.5 weakest); tests 182/182; commit a26da89.
- r9 (packet v10): 9.5/9.5/9.5 → median 9.5 (C2 cured 9.5–9.7; C4 9.3–9.4 weakest); tests 192/192; commit d0c0dff.
- r10 (packet v11): 9.5/9.5/9.5 → median 9.5 (C1 9.6–9.7, C2 9.3–9.6, C3 9.5–9.6, C4 9.2–9.5, C5 9.7–9.8); BT 0.9918 (18W-0L, margins 4–5, bigLosses 0); tests 196/196; commit 2a8d1f7.

## Final candidate (r10)
- Node test: 196/196 steps pass, 0 failures. Max file 300 lines (main.js 300, puzzles.js 82, hotspots.js 238).
- Zero external URLs. Screenshots 1-start/2-key/3-done/4-end re-shot and visually checked (incl. 320px thumbnail legibility).
- Dossier sha256 identical across 2 runs: 181486912256cdbc73233ac34b8e03ba825ed53f63f00d0f12f1629c09ca0eac. main.ts validation passed.
- Packet: packet-pc-ours-r0548-v11.txt; prejudge: prejudge-pc-r10-v11.json; duel: duel-pc-r10-v11.json (run-20261207-0810).

## Verdict: STOP — gate NOT passed, NO SUBMIT
- Duel BT 0.9918 ≥ 0.75: PASS.
- Prejudge median 9.5 < 9.9: FAIL by 0.4. Across six builder rounds (r5–r10) the Luna prejudge overall anchored at 9.3–9.5 while the weakest criterion rotated (C4→C5/C2→C3→C2→C4) and each named weakness was fixed and verified cured in the next round; the judge's remaining objection is epistemic (a text packet cannot verify visual execution/play feel to near-certainty), which no further packet iteration can close.
- Per gate rule, Submit ke-2 was NOT submitted. The r10 candidate remains committed and pushed (2a8d1f7) and bundle-ready locally (main.ts validation passed, dossier deterministic) if Bos overrides the gate.

## Update r11/r12 (run 20261207-1148) — head-to-head vs Museum r3
- Competition: juara 1 $20, total paid $100, paid 50. Deadline 8 Dec 2026 03:00 WIB. Blind rounds R1–R4; Force_Last.
- Entry on server (final): "The Museum of Unsent Things" r3, submission 01a24e78-ac99-7052-ac19-900ca7df239c, commit 73f0c2b5 (gate passed run-0748: prejudge luna 9.9 comparative vs harvested rival, duel sheet BT 0.80).
- r11 (commit a4fdaabb11e41fd5923620213d4a0eecc4f0fab9): hovered hotspot pill yields to 21px cursor chip (no doubled verb label), pillDx anti-overlap (logbook -34 / oil +14), moonlit ship rim + larger portholes. Test 200/200.
- r12 (commit 68c3b88344a734b3d6a5c18a5b20c49bfdbdae22, pushed): opening goal states objective without leaking solution ("get the brass key back from the gull"), sea chart scaled 1.3x (172x136px) for sheet legibility. Test 203/203.
- Models this run: Multos :18091 upstream dead all run (502 session-bind; local adapter + 9Router multos node both 502, probed repeatedly). Fallbacks via 9Router, recorded: builder consult infinall/gpt-6.2-astra; prejudge tdai/tdai-gpt-6-luna; text duel tdai/tdai-glm-5.3-flash; vision duel bansos/nemotron-3-5-super-vl-free + mmg/MiniMax-M3.1-Flash fill (bansos 429/502). GLM-vision routes dead (tdai glm vision empty/499; infinall glm-5.3 routes to MiniMax backend). Mandated-model (Multos luna / glm-5-3-flash vision) rerun still owed if Multos recovers.
- Measured frame evidence (packet v13): lighthouse column 120x410px (57% frame height; 72x246 at 768x432 judge size), lens 212x272, WCAG contrast pills 15.4:1 / chip 15.7:1 / dialogue 15.9:1 / optional 9.2:1, walk 560px/s, ripple 0.35s, typewriter 120cps. Vision legibility read (nemotron VL): 768 cover all labels transcribed, no duplication/overlap; 320px thumbnail title + lighthouse focal + cat/gull silhouettes + most pills read.
- Prejudge solo (tdai luna, 5 samples temp 0): v12 median 9.3 (c5 9.2 binding) → v13 median 9.4 (9.5/9.4/9.3/9.5/8.8; c1 9.4 c2 9.6 c3 9.4 c4 9.3 c5 9.6). GATE 9.9: FAIL (gap 0.5).
- Prejudge comparative (Museum r3 protocol, tdai luna): Lighthouse 9.7 (9.9/9.7/9.5) vs Museum 9.4; swapped order Lighthouse 9.6 vs Museum 9.2. Lighthouse wins criterion 2 in 6/6 calls. GATE 9.9: FAIL (gap 0.2), but Lighthouse > Museum under identical calibration.
- Duel head-to-head Lighthouse r12 vs Museum r3 (2 orders x 3 runs):
  - Vision sheet (nemotron VL + MiniMax fill): BT Lighthouse 0.517 (games 0.45/0.55/0.55). GATE 0.75: FAIL.
  - Vision cover: BT Lighthouse 0.30 (Museum 6/6, margin 2). GATE: FAIL.
  - Text GLM (tdai glm-5.3-flash, dossiers): BT Lighthouse 0.717 (6/6 wins, margins 2-3, criterion 2). GATE 0.75: FAIL by 0.033.
- Verdict: GATE NOT PASSED (prejudge 9.4/9.7 < 9.9; BT sheet 0.517 / cover 0.30 / text 0.717 < 0.75). Museum r3 remains final entry. Lighthouse r12 is committed + pushed, README badge present, test 203/203 — bundle-ready if Bos orders Force_Last, but NOT submitted by this lane (DILARANG submit di bawah gate; lane ini juga dilarang submit make.fun).
- Evidence: ~/workspace/goals/kampanye-bounty-make-fun-davlermid/hidden_files/run-20261207-1148/pc-lighthouse/ (packet v12/v13, prejudge json x4, duel json x2, legibility, measurements, astra consult, sheets).
