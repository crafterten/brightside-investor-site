// Pulls the doc text and every hyperlink out of the source docx (pandoc required).
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const DOCX =
  "C:/Users/craft/Downloads/Pay-per-lead offer evidence and Georgia target industries (humanized v6).docx";

const md = execFileSync("pandoc", [DOCX, "-t", "gfm", "--wrap=none"], { encoding: "utf8" });
writeFileSync("content/source.md", md);

const sources = {};
for (const m of md.matchAll(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g)) {
  const name = m[1].replace(/\\/g, "").trim();
  if (!(name in sources)) sources[name] = m[2];
}
writeFileSync("content/sources.json", JSON.stringify(sources, null, 2) + "\n");
console.log(Object.keys(sources).length, "sources");
