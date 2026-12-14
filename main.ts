import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";
mkdirSync("/output", { recursive: true });
// run-length encode each of the n input lines
for (const f of readdirSync("/input")) {
  if (!f.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + f, "utf8").trim().split("\n");
  const n = parseInt(lines[0], 10);
  const out = lines.slice(1, 1 + n).map((s) =>
    s.replace(/(.)\1*/g, (m) => m.length + m[0])
  );
  writeFileSync("/output/" + f.slice(0, -3) + ".out", out.join("\n") + "\n");
}
