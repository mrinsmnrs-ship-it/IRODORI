// Daftar per bab. Tampilan kartu disamakan dengan TradeCard di web jurnal:
// kotak #1c1c1c, header 80px, klik untuk membuka keterangan (arti) dengan
// animasi grid-template-rows 0.35s, dan animasi masuk lewat RevealItem.
import React, { useState, useEffect } from "react";
import { SANS, useTheme } from "../theme/tokens.js";
import RevealItem from "./RevealItem.jsx";

// Warna kotak: sedikit lebih terang dari background halaman (#131313)
const CARD_BG = "#1c1c1c";

const StudyCard = React.memo(function StudyCard({ r, kind }) {
  const C = useTheme();
  const [expanded, setExpanded] = useState(false);
  const hasDetails = !!r[2];
  const toggle = () => { if (hasDetails) setExpanded((e) => !e); };

  return (
    <div style={{ background: CARD_BG, borderRadius: 0, overflow: "hidden" }}>
      <div
        role="button"
        tabIndex={hasDetails ? 0 : -1}
        aria-expanded={hasDetails ? expanded : undefined}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
        }}
        style={{
          width: "100%", minHeight: 80, boxSizing: "border-box", padding: "16px 22px",
          display: "flex", flexDirection: "column", justifyContent: "center", gap: 3,
          cursor: hasDetails ? "pointer" : "default", textAlign: "left", color: C.ink,
          outline: "none", WebkitTapHighlightColor: "transparent", userSelect: "none",
        }}
      >
        <span style={{ fontWeight: 700, fontSize: kind === "kanji" ? 24 : 19, fontFamily: SANS, lineHeight: 1.3 }}>{r[0]}</span>
        <span style={{ fontFamily: SANS, fontSize: 12, color: C.faint, lineHeight: 1.4 }}>{r[1]}</span>
      </div>

      <div style={{
        display: "grid", gridTemplateRows: expanded ? "1fr" : "0fr",
        transition: "grid-template-rows 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
      }}>
        <div style={{ overflow: "hidden" }}>
          <div style={{ padding: "0 22px 20px" }}>
            {hasDetails && (
              <div style={{ marginTop: 4, borderTop: `1px solid ${C.line}`, borderRadius: 0 }}>
                <div style={{ display: "flex", alignItems: "baseline", padding: "10px 12px", gap: 12 }}>
                  <div style={{ width: 84, flexShrink: 0, fontFamily: SANS, fontSize: 12, lineHeight: 1.4, fontWeight: 600, color: C.faint }}>Arti</div>
                  <div style={{ fontFamily: SANS, fontSize: 13, fontWeight: 500, color: C.inkSoft, lineHeight: 1.4 }}>{r[2]}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

// Supaya klik tab/level terasa instan: kartu paling atas dirender duluan, sisanya
// menyusul bertahap di belakang layar (per potongan), bukan ratusan kartu sekaligus.
// Animasi masuk hanya dipasang di kartu yang langsung kelihatan (tampilan tetap sama).
const FIRST = 12;
const CHUNK = 40;
const REVEAL_LIMIT = 10;

export default function StudyList({ babs, kind, onDone }) {
  const C = useTheme();
  const total = babs.reduce((n, b) => n + b.rows.length, 0);
  const [limit, setLimit] = useState(FIRST);

  useEffect(() => {
    if (limit >= total) { onDone && onDone(); return; }
    const t = setTimeout(() => setLimit((n) => n + CHUNK), 30);
    return () => clearTimeout(t);
  }, [limit, total]);

  if (!babs.length) return <div style={{ color: C.muted, fontSize: 16 }}>Belum ada data untuk level ini.</div>;
  let shown = 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: "100%" }}>
      {babs.map((b, bi) => {
        if (shown >= limit) return null;
        const rows = b.rows.slice(0, Math.max(0, limit - shown));
        const first = shown;
        shown += rows.length;
        return (
          <div key={bi} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ color: C.muted, fontSize: 13, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", marginTop: 10 }}>{b.title}</div>
            {rows.map((r, i) => {
              const card = <StudyCard r={r} kind={kind} />;
              return first + i < REVEAL_LIMIT
                ? <RevealItem key={`${bi}-${i}`} index={i}>{card}</RevealItem>
                : <div key={`${bi}-${i}`} style={{ minWidth: 0 }}>{card}</div>;
            })}
          </div>
        );
      })}
    </div>
  );
}
