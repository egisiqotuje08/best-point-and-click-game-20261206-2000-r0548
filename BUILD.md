# BUILD — best-point-and-click-game-20261206-2000

Judge model: z-ai/glm-5.3-flash. Criteria (in order): 1 Complete playable game in screenshots,
2 Fun & depth (story puzzles, NPC memory, re-readable scene), 3 Feel & polish (instant walk/use,
cursor says what answers back, no waiting), 4 Look & originality, 5 Structure (one job per file).

## 8 concepts scored 1-5 per criterion (C1..C5)

| # | Concept | C1 | C2 | C3 | C4 | C5 | Total |
|---|---------|----|----|----|----|----|-------|
| 1 | The Last Lighthouse Cat — cat relights a dead lighthouse before a ship arrives | 5 | 5 | 5 | 5 | 5 | 25 |
| 2 | Clockwork Tea Room — wind-up hostess has lost her memory spring | 5 | 4 | 4 | 4 | 5 | 22 |
| 3 | Underwater Post Office — deliver letters to shy sea creatures | 4 | 4 | 4 | 5 | 5 | 22 |
| 4 | Moon Garden — botanist coaxes night flowers to bloom for a moth | 4 | 3 | 4 | 5 | 5 | 21 |
| 5 | Night Train Ghost — conductor who forgot his last stop | 5 | 4 | 3 | 4 | 5 | 21 |
| 6 | Baker & the Dragon — bake bread hot enough to warm a cold dragon | 4 | 4 | 4 | 4 | 5 | 21 |
| 7 | Observatory Star Thief — catch whoever steals constellations | 4 | 3 | 3 | 5 | 5 | 20 |
| 8 | Paper Boat River — fold boats that carry wishes downstream | 3 | 3 | 4 | 5 | 5 | 20 |

Top 3: #1 Lighthouse Cat (25), #2 Tea Room (22), #3 Post Office (22).
Winner: #1 — strongest silhouette readability (cat + lighthouse beam), a natural 5-step story
puzzle chain (feed gull -> key -> unlock -> oil -> clean lens -> light), an NPC (Keeper Bram)
whose dialogue recalls every kindness, and a first screenshot that shows character, hotspots,
dialogue and inventory at once.

## Puzzle chain (story logic, no combine-everything)
1. Talk to Keeper Bram: lamp is dead, a gull stole the brass key, the lens is fogged.
2. Take a fish from the dock bucket; give it to the gull — it drops the key (Bram remembers).
3. Take the oil can; unlock the lamp-room door with the brass key.
4. Fill the lamp with oil; clean the lens with the rag (lighting a dirty lens fails, in-story).
5. Take matches from the drawer; light the lamp. Ending: the beam sweeps, the ship passes
   safely, Bram recaps everything you did from memory.

## REVISI VISUAL (7 Des 2026)

Duel visual melawan rival terkuat kalah di kepadatan scene dan identitas visual (C4/C1),
sementara mekanik/puzzle menang (C2). Revisi ini murni visual — mekanik, rantai puzzle,
memori NPC, dan struktur file tidak diubah:

- Scene 1 (screenshot pertama): boardwalk berplang penuh dengan tekstur grain + paku + tiang
  ke air, cottage keeper berjendela hangat + asap cerobong, crates/barrels/rope coils/jaring
  ikan berpelampung, dua lantern post berpendar dengan refleksi di air, kapal jauh berigging
  di horizon, awan berlapis + kawanan camar + bulan berkrater, mercusuar bertekstur batu
  dengan jendela hangat dan buih di karang. Bram dan Nori diperbesar ±40% dengan detail
  wajah/pakaian/garis tabby dan bayangan tanah.
- Hotspot: marker emas berdenyut kini selalu disertai pill label verb yang terbaca di
  screenshot diam (Take Fish, Look at Gull, Talk to Bram, Take Oil Can, Open Lamp Room
  Door, Look at Lighthouse) — tiga hotspot + dialog + inventory 2 objek langsung terlihat.
- Scene 2 lamp room: rak jars/buku/lampu cadangan, peta laut terpaku, jam dinding, lukisan
  mercusuar, gorden jendela, karpet berpola, lensa berlapis prisma dengan pantulan cahaya,
  laci ganda dengan mug dan gulungan peta, tangga berpegangan.
- Scene 3 ending: beam volumetrik berlapis dengan ray dan sparkles, kapal berdetail
  (portholes menyala, rigging, bendera, wake buih), bintang jatuh, props dock foreground.
- Verifikasi: rantai puzzle diuji ulang di Node (CHAIN OK, 15 langkah), nol URL eksternal,
  3 screenshot diambil ulang dengan pola ?shot= yang sama dan diperiksa visual satu per satu.

## Files
- game/index.html — page shell
- game/style.css — layout
- game/js/main.js — game loop, walking, cursor, shot modes
- game/js/scene.js — painted scenes, characters, props
- game/js/dialogue.js — dialogue box and typewriter
- game/js/inventory.js — inventory strip and item icons
- game/js/npc-memory.js — NPC memory flags and recall dialogue
- game/js/puzzles.js — hotspots and story puzzle logic
- game/js/audio.js — generated WebAudio sounds

## Submit ke-2 (7 Dec 2026, run 05:48 WIB)

Revision of Submit ke-1 (prejudge 8.90, duel 18W-0L). Model penulis: openai-gpt6-astra.
Changes per REVISI-SPEC: scene.js monolith (700 lines) split into paint-kit / characters /
scene-harbor / scene-lamp / scene-end / scene coordinator (no file >300 lines); named story
puzzles (feedGullForKey, unlockLampRoomDoor, fillLampWithOil, cleanLensWithRag, lightTheLamp);
silver-fish deduction (Look in Bucket -> Take Fish); optional Keeper's Logbook whose final
entry reveals Bram's lucky button (ending changes); bramRemembers(m, deed); walk 560 px/s,
double-click run 900 px/s, typewriter 120 char/s; pill 17px, cursor label 21px, folded
stitched rag icon, lens status chip 16px; 4 screenshots (1-start, 2-gull, 3-play, 4-end).
Verification: Node chain test 26/26 steps pass (test-chain.mjs); dossier deterministic
(sha256 identical across 2 runs); main.ts validation passed (14 source files, 4 screenshots).

## Submit ke-2 r3 (7 Dec 2026, builder revision round 3)

Coordinator gate on r2: duel GLM BT 0.9775 pass; prejudge GPT median 9.1 < 9.9 — C2
(linear chain, optional content was flavor) and C4 (limited visual evidence) named.
Model penulis: openai-gpt6-astra (Multos). r3 closes C2 with consequential choice:

- Two key routes: silver fish (feedGullForKey) OR trade Bram's lucky button
  (tradeButtonForKey — button leaves inventory, gull wears it, ending scene shows it).
  Fish route can still find and keep the button. endingRecap has 3 variants
  (button-traded "He wears my luck now — fair trade" / button-kept "brought luck" /
  button-never-found "No lucky button"); bramGreeting is route-aware.
- Logbook readable from the start on Bram's harbor bench (benchWithLogbook): first
  entry opens both deductions (bucket "Look in Bucket" -> "Take Fish" after logbook
  or Bram; bench drawer -> "Take Lucky Button") and the oil->rag->matches order;
  entries change after each deed, so revisiting the harbor rewards re-reading.
- 6 authored premature-action responses, each hinting the correct step: locked door
  without key, rag on gull, rag before oil (no longer cleans), matches before clean,
  fish on lens, bench drawer before the logbook names it.
- Marker priority: essential hotspots full gold ring + 17px pill; optional
  (logbook, telescope, window, lighthouse, bench drawer) smaller dimmer ring + 14px pill.
- Screenshots restaged: start (logbook hotspot + choice goal), gull (post-trade, key
  glinting, gull wearing button), play (lamp room), end (button-traded variant).
Verification: Node test 89/89 steps pass, 0 failures (both routes to ending, 3 ending
variants, 6 failure flags, logbook deductions); no file >300 lines; zero external URLs
in game/; dossier sha256 identical across 2 runs (49f2be93…); main.ts validation passed.

## Submit ke-2 r4 (7 Dec 2026, builder revision round 4)

Coordinator gate on r3: duel BT 0.9775 pass; prejudge GPT median 9.4 < 9.9 — visual
evidence named (logbook clue in play, click-to-walk moment, failure response, route
consequence beyond dialogue+sprite). Model penulis: openai-gpt6-astra (Multos :18091;
upstream 429 at 07:12 WIB cleared 07:17 WIB, generation 32.8s). Gate cap is 4
screenshots (judge sheet = 1 large + 3 small), so the five requested evidences are
merged: fail staged in the lamp room (lamp + failure in one frame), end staged on the
trade route (gull wearing button + collectible in one frame).

- shot=logbook: real logbook act opens a two-page Keeper's Logbook panel (left page
  "The gull hoards bright things. Silver turns his head…" + button, right page lamp
  order, Nori footer); cat frozen mid-stride toward the bench (walkPhase 1.57, front
  paw lifted — drawCatNori now lifts paws while walking); verb cursor + hover outline
  on the logbook hotspot; "Take Lucky Button" pill already open. Shot staging freezes
  movement so the stride survives to the captured frame.
- shot=fail: real premature act (rag on dry lens) in the lamp room — wipedBeforeOil
  dialogue "The rag only smears dry salt. Oil first, as the logbook says…", rag still
  selected in inventory, "Clean Lens with Rag" cursor, "the lamp is dry" chip.
- Route keepsake: after the lamp is lit the gull leaves a collectible on the dock —
  Silver Scale (trade route) or Bottle Cap (fish route), hotspot "Take Silver Scale"
  / "Take Bottle Cap" -> inventory item + distinct Bram closing line per route
  ("trades fair to the end" vs "hoards bright things still"); endingRecap points at
  the glint; objective chip tracks it. End shot shows the trade-route scale glinting.
- Screenshots: 1-start (cover), 2-logbook, 3-fail, 4-end; r3 gull/play shots retired
  (evidence merged above). Contact-sheet preview checked at judge scale.
Verification: Node test 109/109 steps pass, 0 failures (r4 adds logbook clue text,
fail-act equivalence, both keepsakes taken, Bram lines differ, glint recap); no file
>300 lines (puzzles.js 299); zero external URLs in game/; dossier sha256 identical
across 2 runs (3610cde3…); main.ts validation passed (4 screenshots, all <256 KiB).
