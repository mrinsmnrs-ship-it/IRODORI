// Daftar kanji + tumpukan flashcard (kanji - arti - kanji - arti) per bab.
import React from "react";
import { SANS, useTheme } from "../theme/tokens.js";
import CardSwap, { Card } from "./CardSwap.jsx";
import StudyList from "./StudyList.jsx";

export default function KanjiPage({ babs }) {
  const C = useTheme();
  // Semua bab di level terpilih digabung jadi satu tumpukan flashcard.
  const cards = babs.flatMap((b, bi) => b.rows.flatMap((r, i) => [
    { id: `k${bi}-${i}`, big: r[0], small: r[1] },
    { id: `a${bi}-${i}`, big: r[2], small: "" },
  ]));
  return (
    <div>
      <StudyList babs={babs} kind="kanji" />
      {cards.length > 0 && (
        <div style={{ marginTop: 44, fontFamily: SANS }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.ink }}>Flashcard</div>
          <div style={{ color: C.muted }}>Ketuk kartu untuk lanjut</div>
          <div key={cards.length} style={{ margin: "20px 0 -34px" }}>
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
