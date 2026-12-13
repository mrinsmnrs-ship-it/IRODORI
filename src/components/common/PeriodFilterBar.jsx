// Tombol tab atas (Pola Kalimat / Frasa / Daftar Kanji).
// Kotak putih digeser murni dengan CSS transform, jadi tetap mulus.
import React from "react";
import { SANS, useTheme } from "../../theme/tokens.js";
import "../trade/controls.css";

const CSS = `
  .tabs { position: relative; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); width: 100%; padding: 3px; background: #1c1c1c; }
  .tabs-thumb { position: absolute; top: 3px; bottom: 3px; left: 3px; transition: transform .2s cubic-bezier(.23, 1, .32, 1); will-change: transform; }
  .tabs button { position: relative; z-index: 1; height: 30px; padding: 0 8px; border: 0; background: none; font-family: inherit; font-size: 13px; font-weight: 500; white-space: nowrap; cursor: pointer; }
  @media (prefers-reduced-motion: reduce) { .tabs-thumb { transition: none; } }
`;

export default function PeriodFilterBar({ period, setPeriod, options }) {
  const C = useTheme();
  const index = Math.max(0, options.findIndex((o) => o.value === period));

  return (
    <div className="period-filter-header" style={{ background: C.bg, borderBottom: `1px solid ${C.line}`, position: "relative", zIndex: 20 }}>
      <div className="period-filter-header-inner">
        <div className="ctl-wrap" style={{ fontFamily: SANS }}>
          <style>{CSS}</style>
          <div className="tabs">
            <div
              className="tabs-thumb"
              aria-hidden="true"
              style={{ width: `calc((100% - 6px) / ${options.length})`, transform: `translateX(${index * 100}%)`, background: C.ink }}
            />
            {options.map((o, i) => (
              <button
                key={o.value}
                type="button"
                aria-pressed={i === index}
                onClick={() => setPeriod(o.value)}
                style={{ color: i === index ? C.bg : C.ink, opacity: i === index ? 1 : 0.7 }}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
