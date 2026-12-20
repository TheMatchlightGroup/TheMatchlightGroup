import React, { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import META from "./imgmeta.json"
import { ArrowRight, ChevronLeft, ChevronRight, Menu, X } from "lucide-react"

/* Matchlight Brand Guidelines, Edition 01
   Charcoal #1c1c1c ground · white voice · flame Purple → Gold
   Montserrat display (700–900) · Lato body · one flame-italic moment per headline */

export const FLAME = "linear-gradient(90deg,#6B1F6A 0%,#C0203A 30%,#E41C23 50%,#F05A28 72%,#F5A623 100%)"
export const display = "font-['Montserrat']"
/* Phone-sized copies of the work images. imgmeta.json lists every image that has one. */
const SIZES = {
  full: "(max-width: 640px) 60vw, 1200px",
  card: "(max-width: 640px) 60vw, 400px",
  half: "(max-width: 640px) 45vw, 400px",
  phone: "(max-width: 640px) 135px, 220px",
}
export function rs(src, kind = "full") {
  const m = META[src]
  return m ? { src, srcSet: `${m.sm} ${m.smw}w, ${src} ${m.w}w`, sizes: SIZES[kind] } : { src }
}

export const CALL_URL = "https://calendly.com/thematchlightgroup/matchlight-meet"

export function Flame({ children }) {
  return (
    <span className="relative inline-block pb-1">
      <span className="bg-clip-text pr-1 italic text-transparent" style={{ backgroundImage: FLAME }}>
        {children}
      </span>
      <span className="absolute bottom-0 left-0 right-0 h-[2px] opacity-70" style={{ backgroundImage: FLAME }} />
    </span>
  )
}

export function Eyebrow({ children, className = "" }) {
  return (
    <div className={`mb-5 ${className}`}>
      <div className="mb-3 h-[3px] w-9 rounded-full" style={{ backgroundImage: FLAME }} />
      <div className="text-[12px] font-bold uppercase tracking-[0.26em] text-[#F05A28]">{children}</div>
    </div>
  )
}

export function H2({ children, className = "" }) {
  return (
    <h2 className={`${display} text-[clamp(26px,7.6vw,46px)] font-black uppercase leading-[1.02] tracking-tight text-white ${className}`}>
      {children}
    </h2>
  )
}

export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

const ext = (href) => /^https?:/.test(href)

export function PrimaryButton({ href, children, className = "" }) {
  return (
    <a
      href={href}
      {...(ext(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-bold text-white shadow-[0_10px_30px_-8px_rgba(228,28,35,0.6)] transition hover:brightness-110 ${className}`}
      style={{ backgroundImage: FLAME }}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
    </a>
  )
}

export function GhostButton({ href, children, className = "" }) {
  return (
    <a
      href={href}
      {...(ext(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-[15px] font-bold text-white transition hover:border-white/60 hover:bg-white/5 ${className}`}
    >
      {children}
    </a>
  )
}

/* ---------------- Phones ---------------- */

export function Phone({ src, alt, className = "", width = "w-[150px] sm:w-[200px]" }) {
  return (
    <div className={`relative shrink-0 rounded-[30px] bg-[#0b0b0b] p-[7px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.75)] ring-1 ring-white/15 sm:rounded-[38px] sm:p-[9px] ${width} ${className}`}>
      <div className="absolute left-1/2 top-[12px] z-10 h-[14px] w-[56px] -translate-x-1/2 rounded-full bg-black sm:top-[15px] sm:h-[18px] sm:w-[72px]" />
      <img {...rs(src, "phone")} alt={alt} loading="lazy" decoding="async" width={600} height={1298} className="block aspect-[390/844] w-full rounded-[24px] object-cover object-top sm:rounded-[30px]" />
    </div>
  )
}

export function PhonePair({ a, b, alt }) {
  return (
    <div className="relative flex items-start justify-center pb-8 pt-2">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[70px]" style={{ backgroundImage: FLAME }} />
      <Phone src={a} alt={alt} className="relative z-10 -rotate-[4deg]" />
      <Phone src={b} alt={`${alt}, another screen`} className="relative -ml-10 mt-12 rotate-[4deg] sm:-ml-12" />
    </div>
  )
}

/* ---------------- Before / after slider ---------------- */

export function BeforeAfter({ before, after, alt, ratio = "16/10", bare = false }) {
  const [pos, setPos] = useState(50)
  return (
    <div className={`relative w-full overflow-hidden bg-[#111] ${bare ? "" : "rounded-[18px] border border-white/10"}`} style={{ aspectRatio: ratio }}>
      <img {...rs(after)} alt={`${alt} — after`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img {...rs(before)} alt={`${alt} — before`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)]" style={{ left: `${pos}%` }}>
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg" style={{ backgroundImage: FLAME }}>
          <ChevronLeft className="-mr-1 h-4 w-4" />
          <ChevronRight className="-ml-1 h-4 w-4" />
        </div>
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white">Before</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white" style={{ backgroundImage: FLAME }}>After</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare before and after: ${alt}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}

/* ---------------- Tabbed gallery with lightbox ---------------- */

export function Gallery({ items, label, light = false }) {
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState(false)
  const cur = items[i]
  useEffect(() => {
    if (!zoom) return
    const k = (e) => e.key === "Escape" && setZoom(false)
    window.addEventListener("keydown", k)
    return () => window.removeEventListener("keydown", k)
  }, [zoom])
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label={label}>
        {items.map((it, k) => (
          <button
            key={it.label}
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`min-h-[46px] rounded-full px-5 text-[15px] font-bold transition ${
              k === i ? "tab-pulse text-white" : "border border-white/25 bg-white/[0.06] text-white/80 hover:border-[#F05A28] hover:bg-white/10 hover:text-white"
            }`}
            style={k === i ? { backgroundImage: FLAME } : undefined}
          >
            {it.label}
          </button>
        ))}
      </div>
      {cur.compare ? (
        <BeforeAfter before={cur.compare[0]} after={cur.compare[1]} alt={cur.alt || cur.label} ratio={cur.ratio || "16/10"} />
      ) : (
        <button
          onClick={() => setZoom(true)}
          className={`group relative block w-full overflow-hidden rounded-[18px] border border-white/10 text-left ${light ? "bg-[#f4f1ec]" : "bg-[#141414]"}`}
          aria-label={`Enlarge: ${cur.label}`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={cur.src}
              {...rs(cur.src)}
              alt={cur.alt || cur.label}
              loading="lazy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`block w-full ${cur.fit === "cover" ? "object-cover" : "object-contain"}`}
              style={{ aspectRatio: cur.ratio || "16/10", objectPosition: cur.pos || "center top" }}
            />
          </AnimatePresence>
          <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1.5 text-[12px] font-bold text-white opacity-90">
            {i + 1} of {items.length} · <span className="sm:hidden">Tap</span><span className="hidden sm:inline">Click</span> to enlarge
          </span>
        </button>
      )}
      {cur.caption && <p className="mt-3 text-[15px] leading-6 text-white/65">{cur.caption}</p>}
      <AnimatePresence>
        {zoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-label={cur.label}
          >
            <img src={cur.src} alt={cur.alt || cur.label} className="max-h-[92vh] max-w-[96vw] rounded-xl object-contain shadow-2xl" />
            <button className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------------- Navigation ---------------- */

export function Nav({ links }) {
  const [open, setOpen] = useState(false)
  const go = (e, href) => {
    if (!href.startsWith("#")) return
    e.preventDefault()
    setOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
      history.replaceState(null, "", href)
    }, open ? 230 : 0)
  }
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#1c1c1c]/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2 sm:px-8 sm:py-3">
        <a href="#top" onClick={(e) => go(e, "#top")} className="flex min-h-[44px] items-center gap-2.5" aria-label="The Matchlight Group — home">
          <img src="/matchlight-flame.svg" alt="" width={26} height={33} className="h-8 w-auto" />
          <span className={`${display} whitespace-nowrap text-[15px] font-black leading-[1.05] text-white`}>
            The <span className="text-[#E41C23]">Matchlight</span> Group
          </span>
        </a>
        <nav className="ml-auto hidden items-center gap-6 text-[13px] font-bold text-white/70 lg:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={(e) => go(e, href)} {...(ext(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto hidden min-h-[44px] items-center whitespace-nowrap rounded-full px-4 text-[14px] font-bold text-white transition hover:brightness-110 min-[480px]:inline-flex lg:ml-4"
          style={{ backgroundImage: FLAME }}
        >
          Start a conversation
        </a>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/10 min-[480px]:ml-1 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-[#1c1c1c] lg:hidden"
          >
            <ul className="px-5 py-2">
              {links.map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => go(e, href)}
                    {...(ext(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${display} flex min-h-[52px] items-center justify-between border-b border-white/5 text-[17px] font-extrabold text-white`}
                  >
                    {label}
                    <ArrowRight className="h-4 w-4 text-[#F05A28]" />
                  </a>
                </li>
              ))}
              <li className="py-4">
                <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] items-center justify-center gap-2 rounded-full text-[16px] font-bold text-white" style={{ backgroundImage: FLAME }}>
                  Start a conversation <ArrowRight className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function PulseStyles() {
  return (
    <style>{`
      @keyframes tabpulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(240, 90, 40, 0.55), 0 8px 24px -8px rgba(228, 28, 35, 0.6); }
        50% { box-shadow: 0 0 0 9px rgba(240, 90, 40, 0), 0 8px 24px -8px rgba(228, 28, 35, 0.6); }
      }
      .tab-pulse { animation: tabpulse 2.2s ease-in-out infinite; }
      @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .marquee { animation: marquee 60s linear infinite; }
      .marquee:hover { animation-play-state: paused; }
      @media (prefers-reduced-motion: reduce) { .tab-pulse, .marquee { animation: none; } }
    `}</style>
  )
}
