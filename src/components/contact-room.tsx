"use client";

import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { HallShell } from "@/components/hall-shell";
import { useLanguage } from "@/components/language";

const COPY = {
  tr: {
    badge: "runeyard.net · İletişim",
    title: "İletişim & Ön Kayıt",
    lead: "Akademi eğitimleri, bireysel astroloji danışmanlıkları, atölye siparişleri, basın/iş birlikleri veya uygulama desteği için doğrudan aşağıdaki kanallardan ulaşabilirsiniz.",
    channels: [
      {
        label: "WhatsApp (Hızlı Yanıt)",
        value: "+90 545 564 21 64",
        desc: "Akademi ön kayıt ve danışmanlık planlama için en hızlı kanal.",
        href: "https://wa.me/905455642164",
      },
      {
        label: "E-posta",
        value: "runeyard@gmail.com",
        desc: "İş birlikleri, kurumsal talepler, KVKK başvuruları ve uygulama desteği.",
        href: "mailto:runeyard@gmail.com",
      },
      {
        label: "Instagram",
        value: "@runeyard_",
        desc: "Günlük rün paylaşımları, canlı yayın duyuruları ve gökyüzü notları.",
        href: "https://instagram.com/runeyard_",
      },
      {
        label: "Shopier Mağaza",
        value: "shopier.com/runeyard",
        desc: "E-kitap, ritüel yağları, iksirler ve güvenli 3D Secure sipariş takibi.",
        href: "https://www.shopier.com/runeyard",
      },
    ],
    composerTitle: "Hızlı Mesaj Hazırla",
    composerDesc: "Konuyu seçip kısa notunuzu yazın; mesajınız doğrudan WhatsApp veya e-posta uygulamanızda hazır olarak açılsın.",
    topicLabel: "Konu",
    topics: [
      "Akademi & Eğitim Ön Kayıt",
      "Bireysel Astroloji Danışmanlığı",
      "Shopier Sipariş & Atölye",
      "Mobil Uygulama Desteği",
      "Diğer / İş Birliği",
    ],
    nameLabel: "Adınız",
    namePlaceholder: "Ad Soyad",
    msgLabel: "Mesajınız",
    msgPlaceholder: "Sorunuzu veya talebinizi kısaca yazın…",
    sendWa: "WhatsApp ile Gönder",
    sendMail: "E-posta ile Gönder",
  },
  en: {
    badge: "runeyard.net · Contact",
    title: "Contact & Inquiries",
    lead: "Reach out directly for Academy enrollment, personal consultations, workshop orders, collaborations, or mobile app support.",
    channels: [
      {
        label: "WhatsApp (Fastest Reply)",
        value: "+90 545 564 21 64",
        desc: "Best channel for Academy pre-registration and consultation scheduling.",
        href: "https://wa.me/905455642164",
      },
      {
        label: "Email",
        value: "runeyard@gmail.com",
        desc: "Collaborations, privacy/GDPR inquiries, and mobile app support.",
        href: "mailto:runeyard@gmail.com",
      },
      {
        label: "Instagram",
        value: "@runeyard_",
        desc: "Daily rune notes, live session announcements, and sky dispatches.",
        href: "https://instagram.com/runeyard_",
      },
      {
        label: "Shopier Workshop",
        value: "shopier.com/runeyard",
        desc: "e-Book, ritual oils, elixirs, and 3D Secure order tracking.",
        href: "https://www.shopier.com/runeyard",
      },
    ],
    composerTitle: "Compose a Quick Message",
    composerDesc: "Choose a topic and write a brief note; it opens pre-filled directly in WhatsApp or your email app.",
    topicLabel: "Topic",
    topics: [
      "Academy & Course Registration",
      "Personal Astrology Consultation",
      "Shopier Order & Workshop",
      "Mobile App Support",
      "Collaboration / Other",
    ],
    nameLabel: "Your Name",
    namePlaceholder: "Full Name",
    msgLabel: "Message",
    msgPlaceholder: "Briefly describe your inquiry…",
    sendWa: "Send via WhatsApp",
    sendMail: "Send via Email",
  },
  sv: {
    badge: "runeyard.net · Kontakt",
    title: "Kontakt & Anmälan",
    lead: "Hör av dig direkt för kursanmälan, individuella konsultationer, ateljébeställningar, samarbeten eller appsupport.",
    channels: [
      {
        label: "WhatsApp (Snabbast Svar)",
        value: "+90 545 564 21 64",
        desc: "Snabbaste vägen för kursanmälan och tidsbokning.",
        href: "https://wa.me/905455642164",
      },
      {
        label: "E-post",
        value: "runeyard@gmail.com",
        desc: "Samarbeten, integritetsfrågor (GDPR) och appsupport.",
        href: "mailto:runeyard@gmail.com",
      },
      {
        label: "Instagram",
        value: "@runeyard_",
        desc: "Dagliga runnotiser, sändningar och himmelsbrev.",
        href: "https://instagram.com/runeyard_",
      },
      {
        label: "Shopier Ateljé",
        value: "shopier.com/runeyard",
        desc: "e-Bok, oljor, elixir och säker beställning.",
        href: "https://www.shopier.com/runeyard",
      },
    ],
    composerTitle: "Förbered ett Snabbmeddelande",
    composerDesc: "Välj ämne och skriv en kort rad så öppnas meddelandet färdigifyllt i WhatsApp eller din e-postklient.",
    topicLabel: "Ämne",
    topics: [
      "Akademi & Kursanmälan",
      "Personlig Astrologikonsultation",
      "Beställning & Ateljé",
      "Appsupport",
      "Samarbete / Övrigt",
    ],
    nameLabel: "Ditt Namn",
    namePlaceholder: "Namn",
    msgLabel: "Meddelande",
    msgPlaceholder: "Beskriv ditt ärende kort…",
    sendWa: "Skicka via WhatsApp",
    sendMail: "Skicka via E-post",
  },
} as const;

export function ContactRoom() {
  const { lang, localizeHref, t } = useLanguage();
  const c = COPY[lang];

  const [topicIdx, setTopicIdx] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const topic = c.topics[topicIdx] ?? c.topics[0];
  const fullBody = [
    `${c.topicLabel}: ${topic}`,
    name.trim() ? `${c.nameLabel}: ${name.trim()}` : null,
    message.trim() ? `\n${message.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const waHref = `https://wa.me/905455642164?text=${encodeURIComponent(fullBody)}`;
  const mailHref = `mailto:runeyard@gmail.com?subject=${encodeURIComponent(
    `RuneYard — ${topic}`,
  )}&body=${encodeURIComponent(fullBody)}`;

  return (
    <HallShell>
      <main id="icerik" className="mx-auto min-h-[72vh] w-full max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
        <p className="text-[10px] tracking-[0.22em] text-amber uppercase">{c.badge}</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-[-0.025em] text-chalk sm:text-6xl">
          {c.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-chalk/78">{c.lead}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {c.channels.map((ch) => (
            <a
              key={ch.href}
              href={ch.href}
              target={ch.href.startsWith("http") ? "_blank" : undefined}
              rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="card-slate group flex flex-col justify-between border border-chalk/15 p-5 transition hover:border-amber/55"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] text-amber uppercase">
                  <span>{ch.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-chalk/45 group-hover:text-amber" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-2xl font-medium text-chalk group-hover:text-amber">
                  {ch.value}
                </p>
                <p className="mt-1.5 text-xs leading-6 text-chalk/72">{ch.desc}</p>
              </div>
            </a>
          ))}
        </div>

        <section className="card-slate mt-10 border border-amber/30 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-chalk sm:text-3xl">
            {c.composerTitle}
          </h2>
          <p className="mt-1.5 text-sm text-chalk/72">{c.composerDesc}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-topic" className="block text-[10px] tracking-[0.16em] text-amber uppercase">
                {c.topicLabel}
              </label>
              <select
                id="contact-topic"
                value={topicIdx}
                onChange={(e) => setTopicIdx(Number(e.target.value))}
                className="mt-1.5 h-10 w-full border border-chalk/20 bg-black/55 px-3 text-sm text-chalk focus:border-amber focus:outline-none"
              >
                {c.topics.map((item, idx) => (
                  <option key={item} value={idx} className="bg-ink text-chalk">
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="contact-name" className="block text-[10px] tracking-[0.16em] text-amber uppercase">
                {c.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={c.namePlaceholder}
                className="mt-1.5 h-10 w-full border border-chalk/20 bg-black/55 px-3 text-sm text-chalk placeholder:text-chalk/40 focus:border-amber focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-msg" className="block text-[10px] tracking-[0.16em] text-amber uppercase">
              {c.msgLabel}
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={c.msgPlaceholder}
              className="mt-1.5 w-full border border-chalk/20 bg-black/55 px-3 py-2.5 text-sm text-chalk placeholder:text-chalk/40 focus:border-amber focus:outline-none"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#e5be73] bg-[#d4a857] px-5 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#141a1c] uppercase transition hover:bg-[#e5be73]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{c.sendWa}</span>
            </a>
            <a
              href={mailHref}
              className="inline-flex items-center gap-2 border border-chalk/25 bg-black/40 px-5 py-2.5 font-display text-xs tracking-[0.16em] text-chalk uppercase transition hover:border-amber hover:text-amber"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{c.sendMail}</span>
            </a>
          </div>
        </section>

        <div className="mt-8">
          <Link
            href={localizeHref("/")}
            className="inline-block border border-chalk/25 px-5 py-2.5 font-display text-xs tracking-[0.16em] text-chalk/80 uppercase hover:border-amber hover:text-amber"
          >
            {t.back}
          </Link>
        </div>
      </main>
    </HallShell>
  );
}
