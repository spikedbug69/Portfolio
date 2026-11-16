// Manage certificates.  Usage (run from the project folder):
//   npm run cert -- list
//   npm run cert -- add path/to/file.pdf --title "Google Cybersecurity" --issuer "Google" --category Course --year 2025
//   npm run cert -- remove "Google Cybersecurity"        (or the file name)
//   npm run cert -- remove "Google Cybersecurity" --delete-file
import fs from "node:fs";
import path from "node:path";
const JSON_PATH = "data/certificates.json", DIR = "public/resources";
const [cmd, first, ...rest] = process.argv.slice(2);
const flags = {};
for (let i = 0; i < rest.length; i++) if (rest[i].startsWith("--")) { const k = rest[i].slice(2); flags[k] = rest[i + 1] && !rest[i + 1].startsWith("--") ? rest[++i] : true; }
const load = () => JSON.parse(fs.readFileSync(JSON_PATH, "utf8"));
const save = (l) => fs.writeFileSync(JSON_PATH, JSON.stringify(l, null, 2) + "\n");
const exists = (f) => fs.existsSync(path.join(DIR, f)) ? "ok     " : "MISSING";

if (cmd === "list") {
  load().forEach((c, i) => console.log(`${i + 1}. [${exists(c.file)}] ${c.title} | ${c.issuer} | ${c.category} | ${c.year || "-"} | ${c.file}`));
} else if (cmd === "add") {
  if (!first || !fs.existsSync(first) || !flags.title) { console.log('Usage: npm run cert -- add <file> --title "..." [--issuer ".."] [--category ".."] [--year ".."]'); process.exit(1); }
  const slug = path.basename(first).toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  fs.mkdirSync(DIR, { recursive: true });
  fs.copyFileSync(first, path.join(DIR, slug));
  const l = load().filter((c) => c.file !== slug);
  l.push({ title: String(flags.title), issuer: String(flags.issuer || ""), category: String(flags.category || "Course"), year: String(flags.year || ""), file: slug });
  save(l); console.log(`Added "${flags.title}" -> ${DIR}/${slug}`);
} else if (cmd === "remove") {
  const q = (first || "").toLowerCase(), l = load();
  const hit = l.filter((c) => c.title.toLowerCase() === q || c.file.toLowerCase() === q);
  if (!hit.length) { console.log("No exact match. Run: npm run cert -- list"); process.exit(1); }
  save(l.filter((c) => !hit.includes(c)));
  hit.forEach((c) => { console.log(`Removed "${c.title}"`); if (flags["delete-file"]) fs.rmSync(path.join(DIR, c.file), { force: true }); });
} else console.log("Commands: list | add <file> --title ... | remove <title or file> [--delete-file]");
