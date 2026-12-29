"use client";

import { SunMoon } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/components/language";

const CANDLE_KEY = "runeyard_candlelight";
const CANDLE_EVENT = "runeyard-candlelight-change";

function subscribeCandle(onChange: () => void) {
  window.addEventListener(CANDLE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CANDLE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getCandleSnapshot(): boolean {
  try {
    return localStorage.getItem(CANDLE_KEY) === "1";
  } catch {
    return false;
  }
}

const UI = {
  tr: {
    on: "Mum Işığı: Açık",
    off: "Mum Işığı",
    title: "Gece göz yormayan sıcak mum ışığı okuma modunu aç/kapat",
  },
  en: {
    on: "Candlelight: On",
    off: "Candlelight",
    title: "Toggle warm candlelight reading mode for night study",
  },
  sv: {
    on: "Ljusläge: På",
    off: "Ljusläge",
    title: "Slå på/av varmt stearinljusläge för kvällsläsning",
  },
} as const;

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 120) {
        setProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
      setProgress(pct);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (progress <= 0) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        style={{ width: `${progress}%` }}
        className="h-full bg-gradient-to-r from-[#a8824a] via-[#d8ae5e] to-[#f5d78e] shadow-[0_0_10px_#d8ae5e] transition-[width] duration-75"
      />
    </div>
  );
}

export function CandlelightToggle({ compact = false }: { compact?: boolean }) {
  const { lang } = useLanguage();
  const ui = UI[lang];
  const active = useSyncExternalStore(subscribeCandle, getCandleSnapshot, () => false);

  useEffect(() => {
    document.documentElement.classList.toggle("candlelight-mode", active);
  }, [active]);

  function toggle() {
    const next = !active;
    document.documentElement.classList.toggle("candlelight-mode", next);
    try {
      localStorage.setItem(CANDLE_KEY, next ? "1" : "0");
      window.dispatchEvent(new Event(CANDLE_EVENT));
    } catch {
      // ignore storage error
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title={ui.title}
      aria-label={active ? ui.on : ui.off}
      aria-pressed={active}
      className={`flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap border px-2 text-[11px] tracking-[0.1em] uppercase transition-colors ${
        active
          ? "border-amber bg-amber/20 text-amber shadow-[0_0_12px_rgba(216,174,94,0.28)]"
          : "border-chalk/20 bg-chalk/[0.03] text-chalk/80 hover:border-amber/50 hover:text-amber"
      }`}
    >
      <SunMoon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className={compact ? "hidden 2xl:inline" : ""}>
        {active ? ui.on : ui.off}
      </span>
    </button>
  );
}
