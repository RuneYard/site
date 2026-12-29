"use client";

import { Cloud, Download, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { useLanguage } from "@/components/language";

export type SavedSeal = {
  path: string;
  title: string;
  addedAt: number;
};

const STORAGE_KEY = "runeyard_seals_v1";
const EVENT_NAME = "runeyard-seals-change";

export function readSavedSeals(): SavedSeal[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleSavedSeal(entry: { path: string; title: string }): boolean {
  if (typeof window === "undefined") return false;
  const current = readSavedSeals();
  const exists = current.some((s) => s.path === entry.path);
  let next: SavedSeal[];
  if (exists) {
    next = current.filter((s) => s.path !== entry.path);
  } else {
    next = [{ path: entry.path, title: entry.title, addedAt: Date.now() }, ...current];
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // ignore storage quota errors
  }
  return !exists;
}

const UI = {
  tr: {
    btnLabel: "Defterim",
    modalTitle: "Kış Odası Çalışma Defterim (Mühürlenen Odalar)",
    emptyText:
      "Henüz çalışma defterine bir oda mühürlemedin. Herhangi bir rün, gökyüzü notu veya gelenek odasının altındaki ‘Defterime Mühürle’ butonuna tıklayarak kendi okuma listeni oluşturabilirsin.",
    localNote: "Kayıtlar yalnızca bu tarayıcının yerel belleğinde saklanır. İstediğinde Markdown olarak dışa aktarabilirsin.",
    cloudSynced: "RuneYard hesabınla buluta senkronize edildi.",
    loginToSync: "Buluta kaydetmek için Giriş Yap →",
    exportBtn: "Dışa Aktar (.md)",
    removeBtn: "Kaldır",
    closeLabel: "Kapat (ESC)",
  },
  en: {
    btnLabel: "Study Book",
    modalTitle: "My Winter Hall Study Book (Sealed Rooms)",
    emptyText:
      "You have not sealed any rooms into your study book yet. Click ‘Seal to Study Book’ at the bottom of any rune, sky note, or tradition room to save it here.",
    localNote: "Saved entries are stored locally in this browser only. You can export them as a Markdown file anytime.",
    cloudSynced: "Synced to cloud with your RuneYard account.",
    loginToSync: "Sign in to sync across devices →",
    exportBtn: "Export (.md)",
    removeBtn: "Remove",
    closeLabel: "Close (ESC)",
  },
  sv: {
    btnLabel: "Studiebok",
    modalTitle: "Min Vinterrums Studiebok (Förseglade Rum)",
    emptyText:
      "Du har ännu inte sparat några rum i din studiebok. Klicka på ’Spara i Studiebok’ längst ner i valfritt rum för att samla dina anteckningar här.",
    localNote: "Sparade rum lagras endast lokalt i den här webbläsaren. Du kan exportera dem som Markdown-fil.",
    cloudSynced: "Synkad i molnet med ditt RuneYard-konto.",
    loginToSync: "Logga in för att synka →",
    exportBtn: "Exportera (.md)",
    removeBtn: "Ta bort",
    closeLabel: "Stäng (ESC)",
  },
} as const;

export function SavedSealsDrawer({ compact = false }: { compact?: boolean }) {
  const { lang, localizeHref } = useLanguage();
  const { user } = useAuth();
  const ui = UI[lang];
  const [open, setOpen] = useState(false);
  const [seals, setSeals] = useState<SavedSeal[]>([]);

  useEffect(() => {
    const sync = () => setSeals(readSavedSeals());
    sync();
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleRemove(path: string, title: string) {
    toggleSavedSeal({ path, title });
  }

  function handleExport() {
    if (seals.length === 0) return;
    const lines = [
      `# ${ui.modalTitle}`,
      "",
      ...seals.map(
        (s) => `- [${s.title}](https://www.runeyard.net${s.path})`,
      ),
      "",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "runeyard-defterim.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={ui.btnLabel}
        className="flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap border border-chalk/20 bg-chalk/[0.03] px-2.5 text-[11px] tracking-[0.12em] text-chalk/80 uppercase transition-colors hover:border-amber/50 hover:text-amber"
      >
        <Star
          className="h-3.5 w-3.5 shrink-0"
          fill={seals.length > 0 ? "currentColor" : "none"}
          aria-hidden="true"
        />
        <span className={compact ? "hidden 2xl:inline" : ""}>{ui.btnLabel}</span>
        {seals.length > 0 && (
          <span className="border border-amber/35 px-1 text-[9px] text-amber">
            {seals.length}
          </span>
        )}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-16 pb-10 backdrop-blur-xs"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="saved-seals-heading"
        >
          <div
            className="wet-ink w-full max-w-xl border border-chalk/25 bg-ink p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-chalk/15 pb-3">
              <p
                id="saved-seals-heading"
                className="text-[10px] tracking-[0.18em] text-amber/85 uppercase"
              >
                {ui.modalTitle} ({seals.length})
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="border border-chalk/20 px-2 py-1 text-[10px] tracking-[0.14em] text-chalk/70 uppercase hover:border-chalk/50 hover:text-chalk"
              >
                {ui.closeLabel}
              </button>
            </div>

            <div className="mt-4 max-h-[55vh] overflow-y-auto">
              {seals.length === 0 ? (
                <p className="py-6 text-sm leading-6 text-chalk/65">
                  {ui.emptyText}
                </p>
              ) : (
                <ul className="divide-y divide-chalk/10">
                  {seals.map((item) => (
                    <li
                      key={item.path}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <Link
                        href={item.path}
                        onClick={() => setOpen(false)}
                        className="flex min-w-0 items-center gap-2 font-display text-lg text-chalk hover:text-amber"
                      >
                        <Star className="h-3.5 w-3.5 shrink-0 text-amber" fill="currentColor" aria-hidden="true" />
                        <span className="truncate">{item.title}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.path, item.title)}
                        className="shrink-0 border border-chalk/15 px-2 py-1 text-[10px] tracking-[0.12em] text-chalk/55 uppercase hover:border-chalk/40 hover:text-chalk"
                      >
                        {ui.removeBtn}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-chalk/12 pt-3">
              <div className="text-[11px] leading-5 text-chalk/55">
                {user ? (
                  <span className="inline-flex items-center gap-1.5 text-amber/90">
                    <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{ui.cloudSynced}</span>
                  </span>
                ) : (
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>{ui.localNote}</span>
                    <Link
                      href={localizeHref("/hesap")}
                      onClick={() => setOpen(false)}
                      className="whitespace-nowrap text-amber hover:underline"
                    >
                      {ui.loginToSync}
                    </Link>
                  </span>
                )}
              </div>
              {seals.length > 0 && (
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex shrink-0 items-center gap-1.5 border border-amber/40 bg-amber/10 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-amber uppercase transition-colors hover:bg-amber hover:text-ink"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  <span>{ui.exportBtn}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
