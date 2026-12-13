import React, { useState, useMemo, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { backdropMotion, cardMotion, backdropStyle } from "./theme/modalMotion.js";
import { getAppStyles } from "./styles/index.js";
import { SANS, NAV, ThemeContext, getPageBackground, DARK } from "./theme/tokens.js";
import { LEVELS, parseText, count, loadData, saveData } from "./data/parse.js";
import { toText, fromText } from "./data/edit.js";
import MenuPill from "./components/nav/MenuPill.jsx";
import MobileTopbar from "./components/layout/MobileTopbar.jsx";
import PeriodFilterBar from "./components/common/PeriodFilterBar.jsx";
import Footer from "./components/layout/Footer.jsx";
import StudyList from "./components/StudyList.jsx";
import KanjiPage from "./components/KanjiPage.jsx";
import ScrollButtons from "./components/ScrollButtons.jsx";

// Menu atas (MenuPill) = level, bar bawah (segmented) = jenis materi.
const LEVEL_MENU = LEVELS.map((l) => ({ key: l.value, label: l.label }));
const TAB_OPTIONS = NAV.map((n) => ({ value: n.key, label: n.label }));

// Warna popup & tombol (tanpa border, dibedakan lewat warna)
const POPUP_BG = "#1c1c1c";
const GRAY_BTN = "#3a3a3a";

export default function App() {
  const [tab, setTab] = useState("pola");
  const [level, setLevel] = useState("a1");
  const C = DARK;
  const styles = useMemo(() => getAppStyles(C, SANS), [C]);
  const [D, setD] = useState(loadData);
  const [dlg, setDlg] = useState(() => !count(loadData()));
  const [txt, setTxt] = useState("");
  const [msg, setMsg] = useState("");
  const [taFocus, setTaFocus] = useState(false);
  const babs = (D[level] || {})[tab] || [];
  const [edit, setEdit] = useState(null); // null = popup edit tertutup
  const [sure, setSure] = useState(false);
  const levelLabel = LEVELS.find((l) => l.value === level).label;
  const pageName = `${TAB_OPTIONS.find((t) => t.value === tab).label} ${levelLabel}`;
  const btn = { flex: 1, minWidth: 110, padding: 12, fontFamily: SANS, fontWeight: 600, fontSize: 14, cursor: "pointer", border: 0, background: GRAY_BTN, color: C.ink, borderRadius: 0 };
  // Tombol "Tempel materi" di halaman: teks abu-abu, border abu-abu putus-putus
  const pasteBtn = { width: "100%", marginTop: 30, padding: 12, fontFamily: SANS, fontWeight: 600, fontSize: 14, cursor: "pointer", background: "none", color: C.inkSoft, border: "1px dashed #4a4a4a", borderRadius: 0 };

  // Ganti halaman / level: mulai lagi dari paling atas.
  useLayoutEffect(() => {
    const el = document.querySelector(".main-area");
    if (el) el.scrollTop = 0;
  }, [tab, level]);

  // Kunci scroll halaman selama popup terbuka (seperti ImageLightbox di jurnal)
  const open = dlg || edit !== null;
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);
  function simpan() {
    const p = parseText(txt);
    if (!count(p)) { setMsg("Tidak ada bab dan baris yang terbaca. Pastikan teksnya memuat judul seperti “DAFTAR POLA KALIMAT (A1)”."); return; }
    const next = { ...D };
    for (const a in p) next[a] = { ...(next[a] || {}), ...p[a] };
    setD(next); saveData(next); setTxt(""); setMsg(""); setDlg(false);
  }
  function openEdit() { setMsg(""); setSure(false); setEdit(toText(babs, tab)); }
  function setPage(rows) {
    const next = { ...D, [level]: { ...(D[level] || {}), [tab]: rows } };
    setD(next); saveData(next); setMsg(""); setEdit(null);
  }
  function simpanEdit() {
    const r = fromText(edit, tab, level, levelLabel);
    if (r.error) { setMsg(r.error); return; }
    setPage(r.babs);
  }
  // Satu tampilan popup untuk "Tempel materi" dan "Edit materi".
  const popup = ({ open, close, title, desc, value, onChange, onSave, onDelete, deleteLabel }) => (
    <AnimatePresence>
      {open && (
        <motion.div onClick={close} {...backdropMotion} style={backdropStyle(50, 16)}>
          <motion.div
            onClick={(e) => e.stopPropagation()}
            {...cardMotion}
            style={{ background: POPUP_BG, width: "100%", maxWidth: 560, padding: 18, maxHeight: "90vh", overflow: "auto", boxSizing: "border-box" }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6, color: C.ink, fontFamily: SANS }}>{title}</div>
            <div style={{ color: C.inkSoft, fontSize: 14, lineHeight: 1.55, marginBottom: 12, fontFamily: SANS }}>{desc}</div>
            <textarea value={value} onChange={(e) => onChange(e.target.value)} onFocus={() => setTaFocus(true)} onBlur={() => setTaFocus(false)} placeholder="Tempel teks materi di sini" style={{ width: "100%", height: 200, background: C.bg, color: C.ink, border: 0, outline: "none", boxShadow: taFocus ? "inset 0 0 0 1px #ffffff" : "none", padding: 10, fontSize: 13, fontFamily: SANS, borderRadius: 0, boxSizing: "border-box" }} />
            <div style={{ minHeight: 18, marginTop: 10, fontSize: 13, color: C.inkSoft, fontFamily: SANS }}>{msg}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
              <button onClick={onSave} style={{ ...btn, background: C.ink, color: C.bg }}>Simpan materi</button>
              {onDelete && <button onClick={onDelete} style={{ ...btn, background: C.popupDangerRed, color: "#fff" }}>{deleteLabel}</button>}
              <button onClick={close} style={btn}>Tutup</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
  return (
    <ThemeContext.Provider value={C}>
      <div className="app-root" style={{ ...getPageBackground(C), color: C.ink, fontFamily: SANS }}>
        <style>{styles + ".mobile-topbar{display:flex;justify-content:flex-end;padding:10px 16px}"}</style>
        <div className="app-shell">
          <MobileTopbar menu={<MenuPill items={LEVEL_MENU} activeKey={level} onSelect={setLevel} />} />
          <PeriodFilterBar period={tab} setPeriod={setTab} options={TAB_OPTIONS} />
          <div className="main-area" style={{ overflowX: "hidden" }}>
            <div className="main-area-inner">
              <div key={`${tab}-${level}`}>
                {tab === "kanji" ? <KanjiPage babs={babs} /> : <StudyList babs={babs} kind={tab} />}
              </div>
              <button onClick={() => { setMsg(""); setDlg(true); }} style={pasteBtn}>Tempel materi</button>
              <Footer />
            </div>
          </div>
        </div>
        <ScrollButtons key={`${tab}-${level}`} onEdit={openEdit} />
        {createPortal(
          <>
            {popup({
              open: dlg, close: () => setDlg(false), title: "Tempel materi",
              desc: "Tempel isi materi A1, A2(1), atau A2(2), boleh sekaligus semuanya. Cukup sekali, karena materi tersimpan di browser ini.",
              value: txt, onChange: setTxt, onSave: simpan,
            })}
            {popup({
              open: edit !== null, close: () => setEdit(null), title: "Edit materi",
              desc: `${pageName}. Ubah, tambah, atau hapus baris, lalu simpan.`,
              value: edit ?? "", onChange: setEdit, onSave: simpanEdit,
              deleteLabel: "Hapus halaman",
              onDelete: () => setSure(true),
            })}
            {/* Konfirmasi hapus: tampil di atas popup edit */}
            <AnimatePresence>
              {sure && (
                <motion.div onClick={() => setSure(false)} {...backdropMotion} style={backdropStyle(51, 16)}>
                  <motion.div
                    onClick={(e) => e.stopPropagation()}
                    {...cardMotion}
                    style={{ background: POPUP_BG, width: "100%", maxWidth: 360, padding: 18, boxSizing: "border-box" }}
                  >
                    <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6, color: C.ink, fontFamily: SANS }}>Hapus halaman?</div>
                    <div style={{ color: C.inkSoft, fontSize: 14, lineHeight: 1.55, marginBottom: 16, fontFamily: SANS }}>Semua materi {pageName} akan dihapus dan tidak bisa dikembalikan.</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => { setSure(false); setPage([]); }} style={{ ...btn, background: C.popupDangerRed, color: "#fff" }}>Ya</button>
                      <button onClick={() => setSure(false)} style={btn}>Tidak</button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.getElementById("root") || document.body
        )}
      </div>
    </ThemeContext.Provider>
  );
}
