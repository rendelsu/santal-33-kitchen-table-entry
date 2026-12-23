import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Santal 33 at the Kitchen Table — 100 g beginner batch
Kit: 0.1 g scale, amber bottle, pipettes, gloves, label.
Weigh into the bottle, heaviest first:
perfumer's alcohol (ethanol) 80.0 g
sandalwood oil 7.5 g
cedarwood oil 3.5 g
ambrox (ambroxan) 2.5 g
iris (orris) accord 2.2 g
leather accord 1.8 g
cardamom oil 1.0 g
violet accord 0.8 g
papyrus accord 0.7 g
Total: 100.0 g (20% fragrance).
Method: add alcohol last, cap, swirl 2 minutes until clear; if ambrox stays cloudy, rest overnight and swirl again. Label with the date. Macerate 14 days in a cool, dark cupboard, shaking 10 seconds daily; then cure 7 days untouched — 21 days total before wearing. Cardamom's spark softens, iris turns powdery, and sandalwood, leather and papyrus settle into dry, creamy wood, like a worn saddle in a sunlit library.
Patch test first: dab a drop on the inner elbow, wait 24 hours, and do not wear it if skin reddens, itches or burns. Keep away from flames, eyes and children; never drink.
`;

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
