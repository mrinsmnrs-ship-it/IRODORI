// src/components/common/PeriodFilterBar.jsx
// Filter periode untuk Dashboard dan History: segmented control RubberSegment
// (All / Week / Month / Year), selebar layar. State-nya dipakai bersama oleh
// History dan Dashboard (lihat App.jsx), jadi pilihan periode ikut berpindah.
import React from "react";
import { SANS, useTheme } from "../../theme/tokens.js";
import RubberSegment from "../RubberSegment.jsx";
import "../trade/controls.css";


export default function PeriodFilterBar({ period, setPeriod, options }) {
  const C = useTheme();

  return (
    <div className="period-filter-header" style={{ background: C.bg, borderBottom: `1px solid ${C.line}`, position: "relative", zIndex: 20 }}>
      <div className="period-filter-header-inner">
        <div className="ctl-wrap" style={{ fontFamily: SANS }}>
          <RubberSegment
            items={options}
            value={period}
            onChange={(v) => setPeriod(v)}
            equalSlots
            radius={0}
            size="md"
            trackColor="#1c1c1c"
            thumbColor={C.ink}
            textColor={C.ink}
            activeTextColor={C.bg}
            aria-label="Filter periode"
          />
        </div>
      </div>
    </div>
  );
}
