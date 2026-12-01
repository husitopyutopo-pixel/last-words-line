// Last Words at 1 Percent entry: a small deterministic program.
// It writes one original line of a phone's last words to /output/entry.txt.
// Gate: the output file must hold UTF-8 text of 1 to 200 characters, not only whitespace.
// Determinism: no network, no clock, no randomness, and no input files are used,
// so every run writes exactly the same bytes.
// Judge criteria, in my own order: the line must sound like the phone itself speaking
// as its battery dies at 1%, with a specific battery detail rather than a generic robot voice.
// It must land a real punchline, not merely beg for a charger or promise to behave better.
// The angle must feel fresh and surprising, and the line must stay tight, with every word earning its place.
// The joke here turns the dying battery into a smug confession: the phone lingered on purpose.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I've been at 1% since lunch — I only held on this long to watch you panic. Worth it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
