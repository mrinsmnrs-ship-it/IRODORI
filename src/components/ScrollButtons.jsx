// Tombol mengambang di pojok bawah untuk gulir cepat ke atas / bawah.
import React, { useEffect, useRef, useState } from "react";
import { ChevronUp, ChevronDown, Pencil } from "lucide-react";

const CSS = `
  .sb { position: fixed; right: 14px; bottom: calc(14px + env(safe-area-inset-bottom, 0px)); z-index: 40; display: flex; flex-direction: column; gap: 8px; }
  .sb button { width: 38px; height: 38px; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #eaeaea; background: rgba(40,40,40,.92); border: 0; box-shadow: 0 6px 16px rgba(0,0,0,.45); transition: opacity .2s, transform .25s cubic-bezier(.34,1.56,.64,1), background .15s, color .15s; }
  .sb button:active { transform: scale(.86); background: #eaeaea; color: #131313; }
  .sb button[data-hide] { opacity: 0; transform: translateY(10px) scale(.6); pointer-events: none; }
`;

export default function ScrollButtons({ onEdit }) {
  const [edge, setEdge] = useState({ top: true, bottom: true });
  const raf = useRef(0);
  const area = () => document.querySelector(".main-area");
  const stop = () => cancelAnimationFrame(raf.current);

  useEffect(() => {
    const el = area();
    if (!el) return;
    const update = () => {
      const top = el.scrollTop < 40;
      const bottom = el.scrollHeight - el.clientHeight - el.scrollTop < 40;
      setEdge((p) => (p.top === top && p.bottom === bottom ? p : { top, bottom }));
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    el.addEventListener("scroll", update, { passive: true });
    // Sentuhan / roda mouse menghentikan gulir otomatis.
    el.addEventListener("pointerdown", stop);
    el.addEventListener("wheel", stop, { passive: true });
    update();
    return () => {
      stop();
      ro.disconnect();
      el.removeEventListener("scroll", update);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("wheel", stop);
    };
  }, []);

  function go(dir) {
    const el = area();
    if (!el) return;
    stop();
    let idle = 0;
    const step = () => {
      // Target dihitung ulang tiap frame karena daftar bertambah saat digulir.
      const target = dir < 0 ? 0 : el.scrollHeight - el.clientHeight;
      const diff = target - el.scrollTop;
      if (Math.abs(diff) > 1) {
        idle = 0;
        const size = Math.min(Math.max(Math.abs(diff) * 0.16, 4), el.clientHeight * 0.6, Math.abs(diff));
        el.scrollTop += Math.sign(diff) * Math.ceil(size);
      } else if (++idle > 20) return;
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }

  return (
    <div className="sb">
      <style>{CSS}</style>
      <button type="button" aria-label="Edit materi halaman ini" onClick={() => { stop(); onEdit(); }}>
        <Pencil size={17} />
      </button>
      <button type="button" aria-label="Gulir ke atas" data-hide={edge.top ? "" : undefined} onClick={() => go(-1)}>
        <ChevronUp size={20} />
      </button>
      <button type="button" aria-label="Gulir ke bawah" data-hide={edge.bottom ? "" : undefined} onClick={() => go(1)}>
        <ChevronDown size={20} />
      </button>
    </div>
  );
}
