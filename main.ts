// Texts From Your Future Self — rebuild #3: a 27-year confession, a laminated receipt, and the bill coming due.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "2052 me: I broke Mr. Delgado's window in 1998 and blamed the storm. He knew for 27 years, laminated the receipt, and Venmo-requested me yesterday. $47. Pay up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
chmodSync("/output/entry.txt", 0o644);
