// Daftar per bab. Klik kartu untuk membuka keterangan (arti).
import React, { useState } from "react";
import { SANS, useTheme } from "../theme/tokens.js";
import RevealItem from "./RevealItem.jsx";

export default function StudyList({ babs, kind }) {
  const C = useTheme();
  const [open, setOpen] = useState(null);
  if (!babs.length) return <div style={{ color: C.muted, fontSize: 16 }}>Belum ada data untuk level ini.</div>;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {babs.map((b, bi) => (
        <div key={bi} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ color: C.muted, fontSize: 13, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", marginTop: 10 }}>{b.title}</div>
          {b.rows.map((r, i) => {
            const id = `${bi}-${i}`, isOpen = open === id;
            return (
              <RevealItem key={id} index={i}>
                <button onClick={() => setOpen(isOpen ? null : id)} style={{ width: "100%", textAlign: "left", cursor: "pointer", background: C.paperSoft, border: 0, borderRadius: 0, padding: "18px 20px", fontFamily: SANS, color: C.ink }}>
                  <div style={{ fontSize: kind === "kanji" ? 26 : 19, fontWeight: 700 }}>{r[0]}</div>
                  <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>{r[1]}</div>
                  {isOpen && <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.line}`, fontSize: 16, color: C.inkSoft }}>{r[2]}</div>}
                </button>
              </RevealItem>
            );
          })}
        </div>
      ))}
    </div>
  );
}
