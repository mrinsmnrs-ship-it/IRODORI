// Daftar kanji + tumpukan flashcard (kanji - arti - kanji - arti) per bab.
import React, { useState } from "react";
import { SANS, useTheme } from "../theme/tokens.js";
import CardSwap, { Card } from "./CardSwap.jsx";
import StudyList from "./StudyList.jsx";

export default function KanjiPage({ babs }) {
  const C = useTheme();
  const [sel, setSel] = useState(0);
  const bab = babs[Math.min(sel, babs.length - 1)];
  const cards = (bab?.rows || []).flatMap((r, i) => [
    { id: `k${i}`, big: r[0], small: r[1] },
    { id: `a${i}`, big: r[2], small: "" },
  ]);
  return (
    <div>
      <StudyList babs={babs} kind="kanji" />
      {bab && (
        <div style={{ marginTop: 44, fontFamily: SANS }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.ink }}>Flashcard</div>
          <div style={{ color: C.muted, marginBottom: 12 }}>Ketuk kartu untuk lanjut</div>
          <select value={sel} onChange={(e) => setSel(+e.target.value)} style={{ width: "100%", padding: 12, background: C.paperSoft, color: C.ink, border: `1px solid ${C.line}`, borderRadius: 0, fontFamily: SANS, fontSize: 15 }}>
            {babs.map((b, i) => <option key={i} value={i}>{b.title}</option>)}
          </select>
          <div key={`${sel}-${cards.length}`} style={{ margin: "20px 0 -34px" }}>
            <CardSwap width={240} height={252} cardDistance={22} verticalDistance={26} depth={60} skewAmount={4} visibleCards={4} autoplay={false} parallax={0.1} hoverSpread={0.08} cardRadius={16}>
              {cards.map((c) => (
                <Card key={c.id}>
                  <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: 16, textAlign: "center", color: C.ink }}>
                    <div style={{ fontSize: c.id[0] === "k" ? 44 : 24, fontWeight: 700 }}>{c.big}</div>
                    {c.small && <div style={{ fontSize: 16, color: C.muted }}>{c.small}</div>}
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      )}
    </div>
  );
}
