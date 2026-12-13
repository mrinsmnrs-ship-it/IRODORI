// Ubah materi satu halaman menjadi teks yang bisa diedit, dan sebaliknya.
import { parseText } from "./parse.js";

const HEAD = {
  pola: ["Pola", "Romaji", "Arti"],
  frasa: ["Frasa", "Romaji", "Arti"],
  kanji: ["Kanji", "Baca", "Arti"],
};
const line = (cells) => `| ${cells.map((c) => String(c).replace(/\|/g, "／")).join(" | ")} |`;
const isSep = (s) => /^\|(\s*:?-+:?\s*\|)+$/.test(s);

export function toText(babs, kind) {
  return babs
    .map((b) => [b.title, line(HEAD[kind]), "|---|---|---|", ...b.rows.map(line)].join("\n"))
    .join("\n\n");
}

// Mengembalikan { babs } atau { error } supaya tidak ada baris yang hilang diam-diam.
export function fromText(text, kind, levelValue, levelLabel) {
  const lines = text.split("\n").map((s) => s.trim()).filter((s) => s && !/^#*\s*DAFTAR\s/.test(s));
  let inBab = false;
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i];
    if (/^#*\s*Bab\s*\d+/.test(s)) { inBab = true; continue; }
    if (isSep(s) || isSep(lines[i + 1] || "")) continue;
    const cells = s.includes("\t") ? s.split("\t") : s[0] === "|" ? s.slice(1, -1).split("|") : [];
    if (!inBab || cells.length < 3 || (s[0] === "|" && !s.endsWith("|"))) {
      return { error: `Baris ini belum sesuai format: “${s}”` };
    }
  }
  const header = `DAFTAR ${kind.toUpperCase()} (${levelLabel})`;
  const babs = parseText([header, ...lines].join("\n"))[levelValue]?.[kind] || [];
  return babs.some((b) => b.rows.length) ? { babs } : { error: "Tidak ada bab dan baris yang terbaca." };
}
