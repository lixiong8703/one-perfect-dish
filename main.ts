import { mkdirSync, writeFileSync } from "node:fs";

// Overview: this program is a single-dish entry. It holds one complete
// Indonesian recipe as a text constant (ENTRY below: Ayam Betutu, Bali),
// self-checks that text against the bounty's gate rules, and writes it out
// verbatim as the deliverable file. The recipe itself is structured as:
// a serves-4 head line (one whole 1.2kg chicken), the base genep spice
// paste with amounts, the banana-leaf wrap and tie, then a slow cook
// (roast 180C for 2.5 hours, or steam 2 hrs then grill 20 min) with a
// bone-pull doneness cue, finished at the table over steamed rice and
// sambal matah. Output contract: ENTRY is written unchanged, UTF-8, to
// "entry.txt" inside the directory named by the MAKEFUN_OUTPUT_DIR
// environment variable (default "/output"); nothing else is produced.

// The entry: one concrete Indonesian recipe (Ayam Betutu, Bali), picked from
// 5 complete draft versions scored on the bounty's judge brief in its own
// order (concrete recipe with amounts + clear steps; authentically Indonesian;
// clear enough to cook from; makes the reader want to cook it; one dish
// throughout). V4 won the tie with V1 (both 25/25) on criterion 3: its
// doneness cue ("until the drumstick pulls clean off the bone") is checkable
// by a first-time cook, and criterion 3 outranks criterion 4. The final text
// below is V4 refined line by line: salt given an amount (1 tsp, closing the
// last C3 gap), everything else kept. Ayam Betutu was chosen over Soto Ayam
// Lamongan, Nasi Goreng Kampung, Gohu Ikan Ternate and Rendang Sapi (all
// occupied in the field); the field's only "Ayam Betutu" title carries no
// recipe detail. Authenticity: base genep paste (turmeric, ginger, galangal,
// kencur, lemongrass, chillies, candlenuts, terasi, coriander, pepper),
// banana-leaf wrap, slow roast/steam + grill, served with rice and sambal
// matah. No coconut milk, no keluak — those belong to other dishes.
// Runner-up V1 (779 chars): "AYAM BETUTU (Bali) — unwrap the banana leaf
// and the room fills with turmeric, lemongrass and woodsmoke. ... the meat is
// dark gold, slippery with spice oil, and so soft it surrenders to a spoon."
// (full text in SHORT-REVIEW.md).
const ENTRY = `AYAM BETUTU — Bali's banana-leaf chicken. The parcel opens, the spice steam hits you first: turmeric, lemongrass, smoke.
Serves 4. 1 whole chicken, 1.2kg. Base genep paste: 6 shallots, 5 garlic cloves, 3cm turmeric, 3cm ginger, 3cm galangal, 2cm kencur, 3 lemongrass stalks, 6 red chillies, 3 candlenuts, 1 tsp terasi, 1 tsp coriander seeds, 1/2 tsp black pepper, 2 tbsp oil. 2 banana leaves, string, 1 tsp salt, in the paste.
1. Pound paste smooth. 2. Rub chicken inside and out; rest 30 min. 3. Wrap tight in leaves, tie. 4. Roast 180C, 2.5 hours, or steam 2 hrs then grill 20 min, until the drumstick pulls clean off the bone. 5. Rest 10 min.
Unwrap at the table over steamed rice and sambal matah; the meat is dark gold, dripping spice oil, soft enough to pull apart with your fingers.`;

// Gate self-check, mirroring the house gate (competition.yaml -> Gate):
// the file must be UTF-8 text of 1-1000 characters, not only white space.
// The entry is 775 characters (script-measured), 4 lines, non-blank.
function verifyEntry(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (!entry.includes("AYAM BETUTU")) {
    throw new Error("entry must name the dish");
  }
  for (const step of ["1.", "2.", "3.", "4.", "5."]) {
    if (!entry.includes(step)) {
      throw new Error(`entry is missing step ${step}`);
    }
  }
}

verifyEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The one deliverable path: entry.txt inside the output directory.
const entryPath = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, ENTRY, "utf8");
