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
