import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Clock,
  MapPin,
  Menu,
  Mountain,
  Phone,
  Shield,
  X,
} from "lucide-react";
import {
  copy,
  destinationIds,
  destinationImages,
  LANG_KEY,
  readStoredLang,
  type Lang,
} from "@/lib/i18n";

export const Route = createFileRoute("/")({ component: Home });

const PHONE = "+374 93 710 148";
const TEL = "tel:+37493710148";
const WHATSAPP = "https://wa.me/37493710148";
const TELEGRAM = "https://t.me/+37493710148";

const featureIcons = [MapPin, Clock, Shield, Mountain];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.55 2 2.08 6.46 2.08 11.96c0 1.76.46 3.47 1.34 4.98L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.23h.01c5.49 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.96-7zM12.05 20.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.08.81.82-3-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.42 5.83c0 4.55-3.7 8.24-8.28 8.24zm4.52-6.16c-.25-.12-1.47-.61-1.7-.68-.23-.07-.39-.12-.56.12-.17.25-.64.68-.79.82-.14.14-.29.16-.54.05-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.07-.12-.56-1.35-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29z"
      />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.95 2.44c-.22-.18-.53-.22-.8-.1L2.7 9.62c-.5.2-.82.66-.82 1.2 0 .55.35 1.02.86 1.2l4.7 1.66 1.8 5.73c.14.46.56.78 1.04.78h.02c.5 0 .93-.35 1.07-.83l1.3-4.4 4.86 3.64c.18.13.4.2.62.2.18 0 .36-.04.52-.13.32-.17.53-.48.57-.85l2.1-14.2c.05-.36-.1-.72-.39-.94zM9.4 13.08l7.86-6.1-6.1 7.3-.2.24-.1.12-.1-.32-.36-1.24z"
      />
    </svg>
  );
}

function MessengerRow({
  labels,
  tone = "dark",
}: {
  labels: { whatsapp: string; telegram: string; writeOrCall?: string };
  tone?: "dark" | "light";
}) {
  const outline =
    tone === "dark"
      ? "border-cream/40 text-cream hover:bg-cream/10"
      : "border-line text-ink hover:bg-cream";
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-whatsapp px-4 font-semibold text-white hover:brightness-110"
      >
        <WhatsAppIcon className="size-4" />
        {labels.whatsapp}
      </a>
      <a
        href={TELEGRAM}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-telegram px-4 font-semibold text-white hover:brightness-110"
      >
        <TelegramIcon className="size-4" />
        {labels.telegram}
      </a>
      <a
        href={TEL}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-semibold ${outline}`}
      >
        <Phone className="size-4" />
        {PHONE}
      </a>
    </div>
  );
}

function LangSwitch({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (next: Lang) => void;
}) {
  return (
    <div
      className="inline-flex rounded-full border border-cream/25 bg-ink/40 p-0.5 text-xs font-semibold tracking-wide"
      role="group"
      aria-label={lang === "ru" ? "Язык" : "Language"}
    >
      <button
        type="button"
        onClick={() => onChange("ru")}
        className={`min-h-9 min-w-10 rounded-full px-2.5 ${
          lang === "ru" ? "bg-gold text-ink" : "text-cream/80 hover:text-cream"
        }`}
        aria-pressed={lang === "ru"}
      >
        RU
      </button>
      <button
        type="button"
        onClick={() => onChange("en")}
        className={`min-h-9 min-w-10 rounded-full px-2.5 ${
          lang === "en" ? "bg-gold text-ink" : "text-cream/80 hover:text-cream"
        }`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}

function Home() {
  const [lang, setLang] = useState<Lang>("ru");
  const [openId, setOpenId] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const t = copy[lang];
  const open = openId ? t.destinations[openId] : null;

  useEffect(() => {
    setLang(readStoredLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#top" className="font-display text-xl font-semibold text-cream">
            Armenia <span className="text-gold">Transfer</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-cream/85 md:flex">
            <a href="#destinations" className="hover:text-gold">
              {t.navDestinations}
            </a>
            <a href="#how" className="hover:text-gold">
              {t.navHow}
            </a>
            <a href="#why" className="hover:text-gold">
              {t.navWhy}
            </a>
            <LangSwitch lang={lang} onChange={setLang} />
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-full bg-whatsapp text-white hover:brightness-110"
              aria-label={t.whatsapp}
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-full bg-telegram text-white hover:brightness-110"
              aria-label={t.telegram}
            >
              <TelegramIcon className="size-5" />
            </a>
            <a
              href={TEL}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-cream hover:bg-primary-dark"
            >
              <Phone className="size-4" />
              {PHONE}
            </a>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <LangSwitch lang={lang} onChange={setLang} />
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-cream"
              aria-label={menu ? t.closeMenu : t.openMenu}
              onClick={() => setMenu((v) => !v)}
            >
              {menu ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
        {menu ? (
          <div className="border-t border-white/10 bg-ink px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-cream">
              <a href="#destinations" onClick={() => setMenu(false)}>
                {t.navDestinations}
              </a>
              <a href="#how" onClick={() => setMenu(false)}>
                {t.navHow}
              </a>
              <a href="#why" onClick={() => setMenu(false)}>
                {t.navWhy}
              </a>
              <p className="mt-2 text-sm text-cream/70">{t.writeOrCall}</p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-white"
              >
                <WhatsAppIcon className="size-4" />
                {t.whatsapp}
              </a>
              <a
                href={TELEGRAM}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-telegram font-semibold text-white"
              >
                <TelegramIcon className="size-4" />
                {t.telegram}
              </a>
              <a
                href={TEL}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary font-semibold"
              >
                <Phone className="size-4" />
                {PHONE}
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <section
        id="top"
        className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-ink"
      >
        <img
          src="/hero-ararat.jpg"
          alt={t.heroAlt}
          className="absolute inset-0 size-full object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/40 to-ink/75" />
        <div className="relative z-10 mx-auto max-w-3xl px-5 py-28 text-center text-cream">
          <p className="mb-4 text-sm font-semibold tracking-[0.22em] text-gold-soft uppercase">
            {t.heroKicker}
          </p>
          <h1 className="font-display text-4xl font-semibold sm:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-cream/90 sm:text-lg">
            {t.heroLead}
          </p>
          <p className="mt-6 text-sm font-semibold tracking-wide text-gold-soft">
            {t.writeOrCall}
          </p>
          <div className="mt-3">
            <MessengerRow labels={t} tone="dark" />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#destinations"
              className="inline-flex min-h-11 items-center rounded-full bg-gold px-5 font-semibold text-ink hover:bg-gold-soft"
            >
              {t.chooseRoute}
            </a>
          </div>
        </div>
      </section>

      <section id="destinations" className="bg-paper px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              {t.destTitle}
            </h2>
            <p className="mt-3 text-muted">{t.destLead}</p>
            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-primary" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinationIds.map((id) => {
              const d = t.destinations[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setOpenId(id)}
                  className="group overflow-hidden rounded-lg bg-cream text-left shadow-sm ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={destinationImages[id]}
                      alt={d.name}
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-cream">
                      {d.badge}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-2xl font-semibold">{d.name}</h3>
                    <p className="mt-2 text-sm text-muted">{d.short}</p>
                    <div className="mt-4 flex items-center justify-between text-sm font-semibold text-primary">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-4" />
                        {d.time} {t.fromYerevan}
                      </span>
                      <span>{t.historyCta}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how" className="bg-ink px-4 py-20 text-cream sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              {t.howTitle}
            </h2>
            <p className="mt-3 text-cream/70">{t.howLead}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <div
                key={s.t}
                className="rounded-lg border border-white/10 bg-ink-soft p-6"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-primary font-display text-xl font-bold">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-display text-2xl">{s.t}</h3>
                <p className="mt-2 text-sm text-cream/75">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="bg-cream px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              {t.whyTitle}
            </h2>
            <p className="mt-3 text-muted">{t.whyLead}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.features.map((f, i) => {
              const Icon = featureIcons[i];
              return (
                <div key={f.t} className="rounded-lg bg-paper p-6 ring-1 ring-line">
                  <Icon className="size-7 text-primary" />
                  <h3 className="mt-4 font-display text-xl font-semibold">{f.t}</h3>
                  <p className="mt-2 text-sm text-muted">{f.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink px-4 py-24 text-center text-cream sm:px-6">
        <img
          src="/hero-ararat.jpg"
          alt=""
          className="absolute inset-0 size-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-semibold sm:text-5xl">
            {t.ctaTitle}
          </h2>
          <p className="mt-4 text-cream/85">{t.ctaLead}</p>
          <a
            href={TEL}
            className="mt-6 inline-block font-display text-3xl font-semibold text-gold sm:text-4xl"
          >
            {PHONE}
          </a>
          <div className="mt-6">
            <MessengerRow labels={t} tone="dark" />
          </div>
        </div>
      </section>

      <footer className="bg-ink px-4 py-12 text-cream/80 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl text-cream">
              Armenia <span className="text-gold">Transfer</span>
            </p>
            <p className="mt-3 text-sm">{t.footerAbout}</p>
          </div>
          <div>
            <p className="font-semibold text-gold">{t.contacts}</p>
            <p className="mt-3 text-sm">
              <a href={TEL} className="hover:text-gold">
                {PHONE}
              </a>
              <br />
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="hover:text-gold">
                WhatsApp
              </a>
              {" · "}
              <a href={TELEGRAM} target="_blank" rel="noreferrer" className="hover:text-gold">
                Telegram
              </a>
              <br />
              {t.armeniaAll}
              <br />
              {t.aroundClock}
            </p>
          </div>
          <div>
            <p className="font-semibold text-gold">{t.popularRoutes}</p>
            <p className="mt-3 text-sm">
              {t.routes.map((r) => (
                <span key={r}>
                  {r}
                  <br />
                </span>
              ))}
            </p>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-center text-xs text-cream/50">
          {t.copyright}
        </p>
      </footer>

      {open && openId ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-0 sm:items-center sm:p-4"
          onClick={() => setOpenId(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="place-title"
            className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-lg bg-paper sm:rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <img
                src={destinationImages[openId]}
                alt={open.name}
                className="size-full object-cover"
              />
              <button
                type="button"
                className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-ink/70 text-cream"
                aria-label={t.close}
                onClick={() => setOpenId(null)}
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="p-6">
              <h2 id="place-title" className="font-display text-3xl font-semibold">
                {open.name}
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink-soft">
                {open.history}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <MessengerRow labels={t} tone="light" />
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-5 font-semibold"
                  onClick={() => setOpenId(null)}
                >
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
