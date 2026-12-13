import React, { useState, useMemo } from "react";
import { getAppStyles } from "./styles/index.js";
import { SANS, NAV, ThemeContext, getPageBackground, DARK } from "./theme/tokens.js";
import { LEVELS, parseText, count, loadData, saveData } from "./data/parse.js";
import MenuPill from "./components/nav/MenuPill.jsx";
import MobileTopbar from "./components/layout/MobileTopbar.jsx";
import PeriodFilterBar from "./components/common/PeriodFilterBar.jsx";
import Footer from "./components/layout/Footer.jsx";
import StudyList from "./components/StudyList.jsx";
import KanjiPage from "./components/KanjiPage.jsx";

export default function App() {
  const [tab, setTab] = useState("pola");
  const [level, setLevel] = useState("a1");
  const C = DARK;
  const styles = useMemo(() => getAppStyles(C, SANS), [C]);
  const [D, setD] = useState(loadData);
  const [dlg, setDlg] = useState(() => !count(loadData()));
  const [txt, setTxt] = useState("");
  const [msg, setMsg] = useState("");
  const babs = (D[level] || {})[tab] || [];
  const btn = { flex: 1, minWidth: 110, padding: 12, fontFamily: SANS, fontWeight: 600, fontSize: 14, cursor: "pointer", border: `1px solid ${C.line}`, background: "none", color: C.ink, borderRadius: 0 };
  function simpan() {
    const p = parseText(txt);
    if (!count(p)) { setMsg("Tidak ada bab dan baris yang terbaca. Pastikan teksnya memuat judul seperti “DAFTAR POLA KALIMAT (A1)”."); return; }
    const next = { ...D };
    for (const a in p) next[a] = { ...(next[a] || {}), ...p[a] };
    setD(next); saveData(next); setTxt(""); setMsg(""); setDlg(false);
  }
  return (
    <ThemeContext.Provider value={C}>
      <div className="app-root" style={{ ...getPageBackground(C), color: C.ink, fontFamily: SANS }}>
        <style>{styles + ".mobile-topbar{display:flex;justify-content:flex-end;padding:10px 16px}"}</style>
        <div className="app-shell">
          <MobileTopbar menu={<MenuPill items={NAV} activeKey={tab} onSelect={setTab} />} />
          <PeriodFilterBar period={level} setPeriod={setLevel} options={LEVELS} />
          <div className="main-area" style={{ overflowX: "hidden" }}>
            <div className="main-area-inner">
              <div key={`${tab}-${level}`}>
                {tab === "kanji" ? <KanjiPage babs={babs} /> : <StudyList babs={babs} kind={tab} />}
              </div>
              <button onClick={() => { setMsg(""); setDlg(true); }} style={{ ...btn, flex: "none", width: "100%", marginTop: 30 }}>Tempel materi</button>
              <Footer />
            </div>
          </div>
        </div>
        {dlg && (
          <div style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(0,0,0,.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
            <div style={{ background: C.paperSoft, border: `1px solid ${C.line}`, width: "100%", maxWidth: 560, padding: 18, maxHeight: "90vh", overflow: "auto" }}>
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Tempel materi</div>
              <div style={{ color: C.inkSoft, fontSize: 14, lineHeight: 1.55, marginBottom: 12 }}>Tempel isi materi A1, A2(1), atau A2(2), boleh sekaligus semuanya. Cukup sekali, karena materi tersimpan di browser ini.</div>
              <textarea value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Tempel teks materi di sini" style={{ width: "100%", height: 200, background: C.bg, color: C.ink, border: `1px solid ${C.line}`, padding: 10, fontSize: 13, fontFamily: SANS, borderRadius: 0, boxSizing: "border-box" }} />
              <div style={{ minHeight: 18, marginTop: 10, fontSize: 13, color: C.inkSoft }}>{msg}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                <button onClick={simpan} style={{ ...btn, background: C.ink, color: C.bg, borderColor: C.ink }}>Simpan materi</button>
                <button onClick={() => { setD({}); saveData({}); setMsg("Semua materi dihapus."); }} style={btn}>Hapus semua</button>
                <button onClick={() => setDlg(false)} style={btn}>Tutup</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ThemeContext.Provider>
  );
}
