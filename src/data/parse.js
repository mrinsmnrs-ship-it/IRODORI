// Materi disimpan di browser (localStorage). Teks ditempel lewat kotak "Tempel materi".
export const LEVELS = [
  { value: "a1", label: "A1" },
  { value: "a2-1", label: "A2(1)" },
  { value: "a2-2", label: "A2(2)" },
];
const KEY = "nihongo:v1";

export function parseText(text = "") {
  const out = {};
  let lvl = null, kind = null, bab = null;
  for (const l of text.split("\n")) {
    const s = l.trim();
    const m = s.match(/^#*\s*DAFTAR\s+(POLA|FRASA|KANJI)[^(]*\(([^)]+)\)/);
    if (m) {
      kind = m[1].toLowerCase();
      lvl = { A1: "a1", A21: "a2-1", A22: "a2-2" }[m[2].toUpperCase().replace(/[^A-Z0-9]/g, "")] || null;
      bab = null; continue;
    }
    if (/^#*\s*Bab\s*\d+/.test(s)) {
      bab = null;
      if (lvl && kind) {
        bab = { title: s.replace(/^#+\s*/, ""), rows: [] };
        out[lvl] = out[lvl] || {};
        (out[lvl][kind] = out[lvl][kind] || []).push(bab);
      }
      continue;
    }
    if (!bab) continue;
    let c = null;
    if (s.includes("\t")) {
      c = s.split("\t").map((x) => x.trim());
      if (/^(Pola|Frasa|Kanji)$/.test(c[0]) && /^(Romaji|Baca)$/.test(c[1])) continue;
    } else if (s[0] === "|") {
      c = s.slice(1, -1).split("|").map((x) => x.trim());
      if (c.every((x) => /^:?-+:?$/.test(x))) { bab.rows.pop(); continue; }
    }
    if (c && c.length >= 3) bab.rows.push(c);
  }
  return out;
}

export function count(d) {
  let n = 0;
  for (const a in d) for (const k in d[a]) for (const b of d[a][k]) n += b.rows.length;
  return n;
}
export function loadData() {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { return {}; }
}
export function saveData(d) {
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {}
}
