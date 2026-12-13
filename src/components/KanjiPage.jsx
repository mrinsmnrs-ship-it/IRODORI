// Daftar kanji + tumpukan flashcard (kanji - arti - kanji - arti) per bab.
import React, { useMemo, useState } from "react";
import { Shuffle } from "lucide-react";
import { SANS, useTheme } from "../theme/tokens.js";
import CardSwap, { Card } from "./CardSwap.jsx";
import StudyList from "./StudyList.jsx";

export default function KanjiPage({ babs }) {
  const C = useTheme();
  const [seed, setSeed] = useState(0);
  // Tumpukan flashcard dipasang setelah daftar selesai tampil, supaya klik tab Kanji tidak tertahan.
  const [ready, setReady] = useState(false);
  // Semua bab di level terpilih digabung jadi satu tumpukan flashcard.
  // Yang diacak adalah urutan PASANGAN (kanji + artinya), jadi kanji dan artinya tetap berurutan.
  const cards = useMemo(() => {
    const pairs = babs.flatMap((b, bi) => b.rows.map((r, i) => ({ bi, i, r })));
    // Kanji yang sama (tulisan + bacaan) di beberapa bab cukup muncul sekali.
    const seen = new Set();
    for (let n = 0; n < pairs.length; n++) {
      const key = `${pairs[n].r[0]}|${pairs[n].r[1]}`;
      if (seen.has(key)) pairs.splice(n--, 1);
      else seen.add(key);
    }
    if (seed > 0) {
      for (let n = pairs.length - 1; n > 0; n--) {
        const j = Math.floor(Math.random() * (n + 1));
        [pairs[n], pairs[j]] = [pairs[j], pairs[n]];
      }
    }
    return pairs.flatMap(({ bi, i, r }) => [
      { id: `k${bi}-${i}`, big: r[0], small: "" },
      { id: `a${bi}-${i}`, big: r[2], small: r[1] },
    ]);
  }, [babs, seed]);
  return (
    <div>
      <StudyList babs={babs} kind="kanji" onDone={() => setReady(true)} />
      {ready && cards.length > 0 && (
        <div style={{ marginTop: 44, fontFamily: SANS }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: 700, color: C.ink }}>Flashcard</div>
              <div style={{ color: C.muted }}>Ketuk kartu untuk lanjut</div>
            </div>
            <button type="button" aria-label="Acak kartu" title="Acak" onClick={() => setSeed((n) => n + 1)} style={{ width: 40, height: 40, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, border: 0, background: "#3a3a3a", color: C.ink, cursor: "pointer", borderRadius: 0 }}>
              <Shuffle size={18} strokeWidth={2} />
            </button>
          </div>
          <div key={`${cards.length}-${seed}`} style={{ margin: "20px 0 -34px" }}>
            <CardSwap width={240} height={252} cardDistance={22} verticalDistance={26} depth={60} skewAmount={4} visibleCards={4} autoplay={false} loop={false} parallax={0.1} hoverSpread={0.08} cardRadius={16}>
              {cards.map((c) => (
                <Card key={c.id}>
                  <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: 16, textAlign: "center", color: C.ink }}>
                    <div style={{ fontSize: c.id[0] === "k" ? 44 : 24, fontWeight: 700 }}>{c.big}</div>
                    {c.small && <div style={{ fontSize: 16, color: C.muted }}>{c.small}</div>}
                  </div>
                </Card>
              ))}
              <Card key="selesai">
                <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: 16, textAlign: "center", color: C.ink }}>
                  <div style={{ fontSize: 24, fontWeight: 700 }}>Kartu habis</div>
                  <div style={{ fontSize: 14, color: C.muted }}>Tekan tombol acak untuk mulai lagi</div>
                </div>
              </Card>
            </CardSwap>
          </div>
        </div>
      )}
    </div>
  );
}
