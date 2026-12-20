import React, { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ArrowUpRight, Check, Flame as FlameIcon, Mail, Minus, Plus } from "lucide-react"
import {
  BeforeAfter, CALL_URL, display, Eyebrow, FLAME, Flame, Gallery, GhostButton, H2, Nav, Phone, PhonePair,
  PrimaryButton, PulseStyles, Reveal, rs,
} from "./ui.jsx"

const W = "/work/"
const APPS = "https://www.matchlightapps.com"
const SCRL = "https://scrlsite.com"

const NAV = [
  ["#work", "Work"],
  ["#services", "Services"],
  ["#scrlsite", "SCRLsite"],
  ["#pricing", "Pricing"],
  ["#care", "Keep it lit"],
  ["#about", "About"],
  ["#contact", "Contact"],
]

const Section = ({ id, children, alt = false, className = "" }) => (
  <section id={id} className={`scroll-mt-16 ${alt ? "border-y border-white/5 bg-[#161616]" : ""} ${className}`}>
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">{children}</div>
  </section>
)

const Lede = ({ children, className = "" }) => <p className={`mt-6 max-w-2xl text-[17px] leading-8 text-white/70 ${className}`}>{children}</p>

/* =================================================================== */
/* HERO                                                                */
/* =================================================================== */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full opacity-25 blur-[120px]" style={{ backgroundImage: FLAME }} />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-20">
        <div className="min-w-0">
          <Eyebrow>Brand · Web · Apps · Lynchburg, Virginia</Eyebrow>
          <h1 className={`${display} text-[clamp(30px,8.4vw,64px)] font-black uppercase leading-[0.98] tracking-tight text-white`}>
            You know you're good.
            <br />
            <Flame>Let us help you look that way.</Flame>
          </h1>
          <Lede>
            Matchlight is the studio behind the brands, websites and apps of regional businesses that are better than
            they look. <strong className="text-white">National-caliber work, regional heart</strong>, and prices posted
            right here on the page.
          </Lede>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="#work">See the work</PrimaryButton>
            <GhostButton href={CALL_URL}>Start a conversation</GhostButton>
          </div>
        </div>

        <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px] min-w-0">
          <motion.img
            {...rs(W + "gss/gss-new-truck.webp")}
            fetchPriority="high"
            alt="Gas Station Supply truck in the new fleet livery"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}
            className="absolute left-0 top-0 w-[72%] rotate-[-3deg] rounded-2xl object-cover shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
          />
          <motion.img
            {...rs(W + "selah/mockup.webp", "half")}
            alt="Selah Integrative Health logo, pressed into paper"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute bottom-[2%] left-[6%] w-[52%] rotate-[2deg] rounded-2xl object-cover shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6 }}
            className="absolute right-0 top-[6%] rotate-[5deg]"
          >
            <Phone src={W + "lf/m1.webp"} alt="Living Forward website on a phone" width="w-[118px] sm:w-[170px]" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* =================================================================== */
/* LOGO MARQUEE                                                        */
/* =================================================================== */

function Logos() {
  const ids = Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(2, "0"))
  const row = [...ids, ...ids]
  return (
    <div className="border-y border-white/5 bg-[#161616] py-8" aria-label="Some of the brands we've built">
      <p className="mb-5 text-center text-[12px] font-bold uppercase tracking-[0.26em] text-white/45">A few of the brands we've lit up</p>
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-4">
          {row.map((id, k) => (
            <div key={k} className="flex h-20 w-36 shrink-0 items-center justify-center rounded-xl bg-white p-3" aria-hidden={k >= ids.length}>
              <img src={`${W}logos/logo-${id}.webp`} alt={k < ids.length ? "Client logo" : ""} loading="lazy" className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* =================================================================== */
/* WHY                                                                 */
/* =================================================================== */

function Why() {
  const cards = [
    ["A small contractor", "with the best service in three counties", "was driving a white van."],
    ["A 70-year-old institution", "with deep customer trust", "had nine followers on Twitter."],
    ["A medical fintech", "trusted with patient billing", "looked like a pharmacy stock photo."],
  ]
  return (
    <Section>
      <Reveal>
        <Eyebrow>Why Matchlight exists</Eyebrow>
        <H2>
          We were tired of watching good businesses
          <br />
          <Flame>lose to worse ones.</Flame>
        </H2>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map(([a, b, c], i) => (
          <Reveal key={a} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <div className={`${display} text-[20px] font-extrabold text-white`}>{a}</div>
              <div className="mt-1 text-[15px] italic text-white/55">{b}</div>
              <div className="mt-4 text-[17px] text-white/85">{c}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-10 max-w-2xl text-[17px] leading-8 text-white/70">
          None of them needed a logo. They needed someone who would actually do the work.{" "}
          <strong className="text-white">So we built one that would.</strong>
        </p>
      </Reveal>
    </Section>
  )
}

/* =================================================================== */
/* SERVICES / DOORS                                                    */
/* =================================================================== */

function Doors() {
  const doors = [
    { t: "Brand", d: "Identity, logo systems, naming, print, packaging, signage and fleet.", p: "From $2,500", href: "#brand" },
    { t: "Websites", d: "SCRLsite: a mobile-first site in 7 days. Or a fully custom build.", p: "From $750", href: "#scrlsite" },
    { t: "Apps", d: "CRMs, member portals, scheduling, payroll and invoicing, built for how you work.", p: "Quoted up front", href: APPS },
    { t: "Social & marketing", d: "Campaign systems, content calendars, radio and press, built to move numbers.", p: "From $500/mo", href: "#pricing" },
  ]
  return (
    <Section id="services" alt>
      <Reveal>
        <Eyebrow>What we do</Eyebrow>
        <H2>
          One studio.
          <br />
          <Flame>Every touchpoint.</Flame>
        </H2>
        <Lede>
          Update the logo and you'll need a new website. Update the website and the social has to match. So we don't update
          one thing. <strong className="text-white">We light the whole storefront at once</strong>, or start wherever you are.
        </Lede>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {doors.map((d, i) => (
          <Reveal key={d.t} delay={i * 0.06}>
            <a
              href={d.href}
              {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex h-full min-h-[220px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-[#F05A28]/60 hover:bg-white/[0.06]"
            >
              <div className={`${display} text-[24px] font-black uppercase text-white`}>{d.t}</div>
              <p className="mt-3 flex-1 text-[15px] leading-6 text-white/65">{d.d}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-[15px] font-bold text-[#F5A623]">{d.p}</span>
                {d.href.startsWith("http") ? <ArrowUpRight className="h-5 w-5 text-white/50 group-hover:text-white" /> : <ArrowRight className="h-5 w-5 text-white/50 group-hover:text-white" />}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* =================================================================== */
/* GSS FLAGSHIP                                                        */
/* =================================================================== */

function Browser({ url, children }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#111] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-3 border-b border-white/10 bg-[#1a1a1a] px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-full bg-black/40 px-3 py-1 text-center text-[12px] text-white/50">{url}</div>
      </div>
      {children}
    </div>
  )
}

function Chapter({ n, title, children, visual, wide = false }) {
  return (
    <div className="relative pl-10 sm:pl-14">
      <div className={wide ? "" : "grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12"}>
        <Reveal className="relative min-w-0">
          <div className="absolute -left-10 top-0 flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-black text-white sm:-left-14 sm:h-10 sm:w-10 sm:text-[15px]" style={{ backgroundImage: FLAME }}>
            {n}
          </div>
          <h3 className={`${display} pt-0.5 text-[clamp(22px,5.5vw,30px)] font-black uppercase leading-tight text-white sm:pt-1`}>{title}</h3>
          <div className="mt-3 max-w-xl space-y-3 text-[16px] leading-7 text-white/70">{children}</div>
        </Reveal>
        <Reveal delay={0.08} className={`min-w-0 -ml-10 sm:-ml-14 ${wide ? "mt-8" : "lg:ml-0"}`}>{visual}</Reveal>
      </div>
    </div>
  )
}

function GSS() {
  return (
    <Section id="work">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="min-w-0">
          <Eyebrow>Flagship case study · Storefront Cleanup</Eyebrow>
          <H2>
            From regional supplier
            <br />
            <Flame>to regional standard.</Flame>
          </H2>
          <p className="mt-3 text-[14px] font-bold text-[#F05A28]">Gas Station Supply · Mid-Atlantic · Family-owned since 1955</p>
          <Lede>
            Three generations of customers. Trucks on the road in four states. A reputation built on showing up when nobody
            else could, and a website that looked like it had been built in a hurry, in a hotel room, in 2008.{" "}
            <strong className="text-white">GSS already owned the territory. The brand was the last thing catching up.</strong>
          </Lede>
          <div className="mt-8 grid max-w-md grid-cols-3 gap-2 sm:gap-3">
            {[["70+", "Years in business"], ["5", "Touch\u00ADpoints rebuilt"], ["1", "Cohesive system"]].map(([n, l]) => (
              <div key={l} className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
                <div className={`${display} bg-clip-text text-[clamp(24px,7vw,32px)] font-black text-transparent`} style={{ backgroundImage: FLAME }}>{n}</div>
                <div className="text-[12px] leading-4 text-white/60 [hyphens:manual] sm:text-[13px]">{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto w-full max-w-[380px] min-w-0">
          <img {...rs(W + "gss/isometric.webp", "full")} alt="Illustrated isometric of the Gas Station Supply brand world" loading="lazy" className="w-full rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] ring-1 ring-white/10" />
        </Reveal>
      </div>

      <div className="relative mt-20 space-y-20 sm:mt-24 sm:space-y-28">
        <div className="pointer-events-none absolute bottom-0 left-[15px] top-2 hidden w-px opacity-40 sm:left-[19px]" style={{ backgroundImage: "linear-gradient(#C0203A,#F5A623,transparent)" }} />

        <Chapter
          n="1"
          wide
          title={<>The front door. <Flame>Finally open.</Flame></>}
          visual={
            <Browser url="gasstationsupply.net">
              <BeforeAfter before={W + "gss/gss-old-site-2x.webp"} after={W + "gss/gss-new-site-2x.webp"} alt="Gas Station Supply website" ratio="2400/1314" bare />
            </Browser>
          }
        >
          <p>
            The old site looked like a Yellow Pages ad squeezed into a browser. The new one leads with what GSS actually
            is, the region's premier petroleum equipment supplier, with trust signals up top and the phone number never
            more than a thumb away.
          </p>
          <p className="text-[14px] text-white/45">Drag the handle to compare.</p>
        </Chapter>

        <Chapter
          n="2"
          title="The fleet."
          visual={<BeforeAfter before={W + "gss/gss-old-truck.webp"} after={W + "gss/gss-new-truck.webp"} alt="Gas Station Supply service truck" ratio="4/3" />}
        >
          <p>
            A logo isn't a brand until it's on the truck. We paired the shield with the company's clearest line, “The
            Mid-Atlantic's premier petroleum equipment supplier,” and turned every service truck into a moving billboard
            across four states.
          </p>
        </Chapter>

        <Chapter
          n="3"
          title="The headquarters."
          visual={
            <div className="grid grid-cols-1 gap-3">
              <img {...rs(W + "gss/gss-mural-passion.webp", "full")} alt="“Passion is our fuel” mural at Gas Station Supply headquarters" loading="lazy" className="w-full rounded-[18px] border border-white/10" />
              <img {...rs(W + "gss/gss-mural-pumps.webp", "full")} alt="Mural showing a century of gas pump design" loading="lazy" className="w-full rounded-[18px] border border-white/10" />
            </div>
          }
        >
          <p>
            Seventy years of family history, turned into walls employees walk past every morning and customers see when
            they pull in. “Passion is our fuel” isn't a poster in a break room. It's the lobby.
          </p>
        </Chapter>

        <Chapter
          n="4"
          title="The mobile door."
          visual={
            <div className="relative flex justify-center py-4">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[70px]" style={{ backgroundImage: FLAME }} />
              <Phone src={W + "gss/gss-scrlsite.webp"} alt="Gas Station Supply SCRLsite on a phone" className="relative" width="w-[210px] sm:w-[240px]" />
            </div>
          }
        >
          <p>
            Customers find GSS from a job site, on a phone, in a hurry. Alongside the full site we built a SCRLsite that
            answers the four questions they're really asking: what you do, where you are, why to trust you, and how to call.
          </p>
        </Chapter>

        <Chapter
          n="5"
          title={<>The parent brand. <Flame>Same family, new name.</Flame></>}
          visual={<img {...rs(W + "gss/gss-5parkwood-lockup.webp", "full")} alt="Gas Station Supply, a 5 Parkwood Inc. company, lockup" loading="lazy" className="mx-auto w-full max-w-[460px]" />}
        >
          <p>
            Parent company 5 Parkwood Inc. had the GSS shield doing double duty. A clean lockup lets the holding company
            stand on its own without competing with the brand customers already know.
          </p>
        </Chapter>
      </div>
    </Section>
  )
}

/* =================================================================== */
/* FEATURED WORK                                                       */
/* =================================================================== */

const CASES = [
  {
    key: "ih",
    name: "Intelligent Harvest",
    kind: "Agtech · Brand, website & team apps",
    title: <>A big idea <Flame>a whole town can follow.</Flame></>,
    summary: (
      <>
        Intelligent Harvest, our founder's agtech company, builds greenhouses beside data centers and grows food for the
        host town on heat that would otherwise be thrown away. That takes some explaining. We built the brand and{" "}
        <strong className="text-white">intelligentharvest.us</strong> so a resident, a town official and a data center
        developer each find their own door in a few seconds.
      </>
    ),
    did: ["Brand identity", "Website", "Farm-by-farm town numbers", "Team app suite"],
    phones: [W + "built/ih-m1.webp", W + "built/ih-m2.webp"],
    link: ["https://www.intelligentharvest.us", "Visit intelligentharvest.us"],
    gallery: [
      { label: "Homepage", src: W + "built/ih-desk.webp", caption: "The homepage: the whole idea in two lines, and a door for each reader." },
      { label: "The numbers", src: W + "built/ih-town.webp", caption: "What one five-acre farm brings to a town, with a switch for two farms or three." },
      { label: "How it works", src: W + "built/ih-how.webp", caption: "Three steps and one drawing. No engineering degree required." },
      { label: "Three doors", src: W + "built/ih-doors.webp", caption: "Residents, officials and developers each get their own way in." },
    ],
  },
  {
    key: "lf",
    name: "Living Forward",
    kind: "Coaching practice · Brand photography, website, CRM & email",
    title: <>A practice that finally <Flame>sounds like her.</Flame></>,
    summary: (
      <>
        Cindy coaches women through life after loss. Her site, her quiz, her subscribers and her newsletter lived in
        four places. We brought it all home to <strong className="text-white">living-forward.com</strong>: a calm,
        honest website, a journal she publishes herself, and a CRM with an email engine she runs on her own.
      </>
    ),
    did: ["Brand photography", "Website & journal", "Four-result quiz funnel", "Custom CRM & email engine"],
    phones: [W + "lf/m1.webp", W + "lf/m2.webp"],
    link: [APPS + "/#living-forward", "See the CRM on Matchlight Apps"],
    gallery: [
      { label: "Website", src: W + "lf/site-desktop.webp", caption: "The homepage: one calm promise and one clear next step, a free 20-minute call." },
      { label: "Portraits", src: W + "lf/cindy-1.webp", ratio: "4/3", caption: "Warm, natural brand portraits that look like the woman you'll actually talk to." },
      { label: "The story", src: W + "lf/site-desktop-2.webp", caption: "Written in her voice, for the women she serves." },
      { label: "CRM", src: W + "lf/crm.webp", caption: "Her own CRM: every contact, every quiz result, and whether they read the last email. Sample data shown." },
      { label: "Email engine", src: W + "lf/crm-emails.webp", caption: "Automatic follow-up emails for each quiz result, plus a monthly newsletter, all from one screen. Sample data shown." },
    ],
  },
  {
    key: "selah",
    name: "Selah Integrative Health",
    kind: "Integrative health practice · Naming, identity & brand guidelines",
    title: <>New name. New mark. <Flame>Same healer.</Flame></>,
    summary: (
      <>
        Theresa's practice had outgrown “Empower &amp; Flourish.” From a six-name naming deck she chose{" "}
        <strong className="text-white">Selah: Rest. Restore. Rise.</strong> We built the mark, the full logo system, a
        23-page brand guide, stationery and a social kit, so every touchpoint says the same calm thing.
      </>
    ),
    did: ["Naming", "Logo & mark", "Brand guidelines", "Stationery & social kit"],
    gallery: [
      { label: "Before", src: W + "selah/before.webp", caption: "Where we started: Empower & Flourish." },
      { label: "The mark", src: W + "selah/mockup.webp", fit: "cover", pos: "center", caption: "A quiet mark: a wave, a horizon, a leaf. Rest, restore, rise." },
      { label: "Logo system", src: W + "selah/guide-variations.webp", light: true, caption: "Primary, reversed and one-color versions, with rules for clear space and minimum size." },
      { label: "Color & type", src: W + "selah/guide-color.webp", caption: "Deep water, soft water, morning sun and sand, from the 23-page brand guide." },
      { label: "Stationery", src: W + "selah/cards.webp", caption: "Business cards, letterhead and envelopes." },
      { label: "Social kit", src: W + "selah/social.webp", caption: "Profile and cover art for every platform." },
    ],
  },
  {
    key: "mba",
    name: "Mattress By Appointment",
    kind: "Retail · Brand guide, SCRLsite, window clings, radio & content",
    title: <>Two physical therapists. <Flame>Every touchpoint.</Flame></>,
    summary: (
      <>
        Penny and Steve are licensed physical therapists who fit people for mattresses by private appointment. We gave
        them a brand guide, a SCRLsite, storefront window clings, a live-read radio kit and a{" "}
        <strong className="text-white">90-day content calendar</strong>, all saying the same thing: easy as one, two, zzz.
      </>
    ),
    did: ["Brand guidelines", "SCRLsite", "Window clings", "Radio kit", "90-day content calendar"],
    phones: [W + "mba/m1.webp", W + "mba/m2.webp"],
    gallery: [
      { label: "Brand guide", src: W + "mba/brand.webp", caption: "“The Mattress Therapists.” The voice, the colors and the moon-phase icons in one guide." },
      { label: "SCRLsite", src: W + "mba/site.webp", caption: "Trouble sleeping? Book an appointment or take the 60-second sleep quiz." },
      { label: "Window clings", src: W + "mba/clingB.webp", caption: "Schedule it, try it, take it home: the process, on the glass, for people walking by." },
      { label: "Radio kit", src: W + "mba/radio.webp", caption: "Thirty seconds, written to be read live, so the host sounds like they mean it." },
      { label: "Content calendar", src: W + "mba/cal.webp", caption: "Ninety days, four pillars, 52 posts: one feed worth following." },
    ],
  },
  {
    key: "delicias",
    name: "Delicia's",
    kind: "Restaurant · Menu system, brand guidelines & print",
    title: <>A taste of Latin America, <Flame>on every page.</Flame></>,
    summary: (
      <>
        Delicia's serves food from El Salvador, Mexico, Spain and across Latin America. We rebuilt their{" "}
        <strong className="text-white">complete menu system</strong> (bifold, inserts and three cover directions) and the
        brand guide behind it, starring the Torogoz, El Salvador's national bird. Print-ready and printer-proof.
      </>
    ),
    did: ["Menu system", "Cover directions", "Brand guidelines", "Print production"],
    gallery: [
      { label: "Covers", src: W + "delicias/covers.webp", caption: "Three cover directions: Mercado, Comedor and Talavera." },
      { label: "Menu pages", src: W + "delicias/menu-pages.webp", caption: "A section for every country, color-coded and easy to read at the table." },
      { label: "Brand guide", src: W + "delicias/brand-guide.webp", caption: "The story, the color, the papel picado and the Torogoz, in one guide." },
      { label: "In the kitchen", src: W + "delicias/food-2.webp", ratio: "4/3", caption: "The real food, from the real kitchen." },
    ],
  },
]

function Work() {
  const [k, setK] = useState(0)
  const c = CASES[k]
  return (
    <Section alt>
      <Reveal>
        <Eyebrow>Recent work</Eyebrow>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <H2>
            The business was already good
            <br />
            <Flame>when we got there.</Flame>
          </H2>
          <p className="text-[16px] leading-7 text-white/65">Five recent projects, start to finish. Pick one.</p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="tablist" aria-label="Case studies">
          {CASES.map((x, i) => (
            <button
              key={x.key}
              role="tab"
              aria-selected={i === k}
              onClick={() => setK(i)}
              className={`min-h-[52px] rounded-2xl px-5 text-left text-[15px] font-bold transition sm:rounded-full ${
                i === k ? "tab-pulse text-white" : "border border-white/20 bg-white/[0.05] text-white/80 hover:border-[#F05A28] hover:text-white"
              }`}
              style={i === k ? { backgroundImage: FLAME } : undefined}
            >
              {x.name}
            </button>
          ))}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.article key={c.key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mt-12">
          <div className={`grid grid-cols-1 items-center gap-10 ${c.phones ? "lg:grid-cols-[1.15fr_1fr]" : ""}`}>
            <div className="min-w-0">
              <div className="text-[12px] font-bold uppercase tracking-[0.22em] text-white/50">{c.name}</div>
              <h3 className={`${display} mt-3 text-[clamp(24px,6.8vw,40px)] font-black uppercase leading-[1.02] tracking-tight text-white`}>{c.title}</h3>
              <div className="mt-3 text-[14px] font-bold text-[#F05A28]">{c.kind}</div>
              <p className="mt-6 max-w-2xl text-[17px] leading-8 text-white/70">{c.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.did.map((d) => (
                  <li key={d} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-[14px] text-white/80">
                    <Check className="h-4 w-4 text-[#F05A28]" /> {d}
                  </li>
                ))}
              </ul>
              {c.link && (
                <a href={c.link[0]} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-bold text-white underline underline-offset-4">
                  {c.link[1]} <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
            {c.phones && <PhonePair a={c.phones[0]} b={c.phones[1]} alt={`${c.name} website on a phone`} />}
          </div>
          <div className="mt-12">
            <Gallery key={c.key} items={c.gallery} label={`${c.name} work`} />
          </div>
        </motion.article>
      </AnimatePresence>
    </Section>
  )
}

/* =================================================================== */
/* SITES WE'VE BUILT                                                   */
/* =================================================================== */

const BUILT = [
  {
    name: "Intelligent Harvest", kind: "Agtech · Our founder's company", url: "https://www.intelligentharvest.us", domain: "intelligentharvest.us",
    line: "Greenhouses that grow food for their towns on the heat a data center throws away. One site that has to speak to three readers at once: the town official, the neighbor and the data center operator.",
    img: "ih",
  },
  {
    name: "Strategic Doers Group", kind: "Peer advisory & coaching", url: "https://strategicdoersgroup.com", domain: "strategicdoersgroup.com",
    line: "A leadership program for business owners. One clear promise up top, then a straight path to a first visit.",
    img: "sdg",
  },
  {
    name: "Fiduciary Growth Partners", kind: "Financial services", url: "https://fiduciarygrowthpartners.com", domain: "fiduciarygrowthpartners.com",
    line: "Consultants to banks and advisory firms. The homepage opens like a memo, because that's how their clients read.",
    img: "fgp",
  },
  {
    name: "Living Forward", kind: "Coaching practice", url: "https://living-forward.com", domain: "living-forward.com",
    line: "Coaching for life after loss. A calm site, a journal she publishes herself and a quiz that leads to a free call.",
    img: "lf",
  },
  {
    name: "The Social Buzz Lab", kind: "Marketing agency", url: "https://webuildbuzz.com", domain: "webuildbuzz.com",
    line: "A marketing agency with a friendly face up top, bold color and a short line to booking a consultation.",
    img: "buzz",
  },
]

/* A phone that keeps its shape at any width, for tucking into the corner of a browser frame. */
function MiniPhone({ src, alt }) {
  return (
    <div className="relative bg-[#0b0b0b] p-[4.5%] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85)] ring-1 ring-white/15" style={{ borderRadius: "17% / 8%" }}>
      <div className="absolute left-1/2 top-[3.2%] z-10 aspect-[4/1] w-[34%] -translate-x-1/2 rounded-full bg-black" />
      <img src={src} alt={alt} decoding="async" width={300} height={649} className="block aspect-[390/844] w-full bg-[#1c1c1c] object-cover object-top" style={{ borderRadius: "13% / 6%" }} />
    </div>
  )
}

/* These load with the page, not on scroll, in sizes cut for the frame they sit in. */
function SiteShot({ site, sizes }) {
  const b = `${W}built/${site.img}`
  return (
    <div className="relative pb-[9%] pr-[3%] sm:pb-[7%]">
      <Browser url={site.domain}>
        <img src={`${b}-desk-720.webp`} srcSet={`${b}-desk-720.webp 720w, ${b}-desk-1200.webp 1200w`} sizes={sizes} alt={`${site.name} website on a desktop`} decoding="async" width={1200} height={750} className="block aspect-[16/10] w-full bg-[#1c1c1c] object-cover object-top transition duration-500 group-hover:scale-[1.015]" />
      </Browser>
      <div className="absolute bottom-0 right-0 w-[25%] transition sm:w-[21%] duration-500 group-hover:-translate-y-1.5">
        <MiniPhone src={`${b}-phone-300.webp`} alt={`${site.name} website on a phone`} />
      </div>
    </div>
  )
}

const Visit = ({ domain }) => (
  <span className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-bold text-white underline decoration-white/30 underline-offset-4 transition group-hover:decoration-[#F05A28]">
    Visit {domain} <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
  </span>
)

function Built() {
  const [lead, ...rest] = BUILT
  const card = "group block rounded-3xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-[#F05A28]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F05A28]"
  const link = { target: "_blank", rel: "noopener noreferrer" }
  return (
    <Section id="sites">
      <Reveal>
        <Eyebrow>Sites we've built</Eyebrow>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <H2>
            Don't take our word for it.
            <br />
            <Flame>Go click around.</Flame>
          </H2>
          <p className="text-[16px] leading-7 text-white/65">Five sites we built, live right now. Each one opens in a new tab, so poke at them on your phone and on your laptop.</p>
        </div>
      </Reveal>

      <Reveal delay={0.05} className="mt-12">
        <a href={lead.url} {...link} className={`${card} relative overflow-hidden p-5 sm:p-8 lg:p-10`}>
          <div className="pointer-events-none absolute -left-24 top-1/2 h-[70%] w-[55%] -translate-y-1/2 rounded-full opacity-[0.16] blur-[90px]" style={{ backgroundImage: FLAME }} />
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
            <SiteShot site={lead} sizes="(min-width: 1024px) 680px, 92vw" />
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-[#F5A623]">{lead.kind}</div>
              <h3 className={`${display} mt-2 text-[clamp(24px,6.4vw,36px)] font-black uppercase leading-[1.04] tracking-tight text-white`}>{lead.name}</h3>
              <p className="mt-4 text-[16px] leading-7 text-white/70">{lead.line}</p>
              <div className="mt-4"><Visit domain={lead.domain} /></div>
            </div>
          </div>
        </a>
      </Reveal>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {rest.map((s, i) => (
          <Reveal key={s.name} delay={(i % 2) * 0.06}>
            <a href={s.url} {...link} className={`${card} flex h-full flex-col p-5 sm:p-7`}>
              <SiteShot site={s} sizes="(min-width: 768px) 540px, 92vw" />
              <div className="mt-6 flex flex-1 flex-col">
                <div className="text-[13px] font-bold text-[#F5A623]">{s.kind}</div>
                <h3 className={`${display} mt-1.5 text-[20px] font-black uppercase leading-tight tracking-tight text-white sm:text-[22px]`}>{s.name}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-6 text-white/70">{s.line}</p>
                <div className="mt-3"><Visit domain={s.domain} /></div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* =================================================================== */
/* SCRLSITE                                                            */
/* =================================================================== */

const SITES = [
  ["Advanced Wellness of Delaware", "Wellness clinic", "sites/aw-m1"],
  ["Love Family Dentistry", "Dentist · Roanoke", "sites/lovedental-m1"],
  ["Fiduciary Growth Partners", "Financial services", "sites/fgp-m1"],
  ["Mattress By Appointment", "Retail · Lynchburg", "mba/m1"],
  ["Living Forward", "Coaching practice", "lf/m1"],
  ["Community Champions", "Community event · CVABC", "sites/cvabc-m1"],
  ["Gas Station Supply", "Equipment supplier", "gss/gss-scrlsite"],
]

function PlanCard({ name, price, items, featured }) {
  return (
    <div className={`relative h-full rounded-2xl p-[1.5px] ${featured ? "" : "bg-white/10"}`} style={featured ? { backgroundImage: FLAME } : undefined}>
      <div className="flex h-full flex-col rounded-[15px] bg-[#1f1f1f] p-7">
        <div className="flex items-center justify-between">
          <div className={`${display} text-[14px] font-black uppercase tracking-[0.2em] ${featured ? "text-[#F5A623]" : "text-white/60"}`}>{name}</div>
          {featured && <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold text-white">Most popular</span>}
        </div>
        <div className={`${display} mt-3 text-[44px] font-black text-white`}>{price}</div>
        <div className="text-[13px] text-white/50">one-time · live in about a week</div>
        <ul className="mt-6 flex-1 space-y-2.5">
          {items.map((it) => (
            <li key={it} className="flex gap-2.5 text-[15px] leading-6 text-white/80">
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#F05A28]" /> {it}
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-xl bg-white/[0.05] p-3 text-[14px] text-white/70">
          <strong className="text-white">+ $59/mo Keep It Lit care plan.</strong> Hosting, security, backups and a small change every month, plus custom photography when you need it.
        </div>
      </div>
    </div>
  )
}

function Scrlsite() {
  return (
    <Section id="scrlsite">
      <Reveal>
        <Eyebrow>SCRLsite</Eyebrow>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <H2>
            A mobile-first website.
            <br />
            <Flame>In about a week.</Flame>
          </H2>
          <p className="text-[16px] leading-7 text-white/65">
            Most of your customers meet you on a phone. A SCRLsite is a single, beautifully built scroll that answers
            what they're really asking (what do you do, can I trust you, how do I reach you) and gets out of the way.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="-mx-5 mt-12 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8" style={{ scrollSnapType: "x mandatory" }} tabIndex={0} aria-label="SCRLsites we've built — scroll sideways">
          <ul className="flex w-max gap-6">
            {SITES.map(([n, k, img]) => (
              <li key={n} className="w-[170px] shrink-0 sm:w-[200px]" style={{ scrollSnapAlign: "start" }}>
                <Phone src={`${W}${img}.webp`} alt={`${n} SCRLsite on a phone`} width="w-full" />
                <div className="mt-4 text-[15px] font-bold leading-5 text-white">{n}</div>
                <div className="text-[13px] text-white/55">{k}</div>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-[13px] text-white/45">Scroll sideways to see more →</p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Reveal>
          <PlanCard
            name="Ignite"
            price="$750"
            items={["One custom layout direction", "Up to 5 sections", "Mobile-first, built in about a week", "Quality stock imagery", "Editor access + launch coaching call"]}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <PlanCard
            featured
            name="Blaze"
            price="$1,200"
            items={["Three layout directions to choose from", "Up to 10 sections", "Your photos and video, worked in", "E-commerce ready", "Dedicated team from start to launch"]}
          />
        </Reveal>
      </div>
      <Reveal>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryButton href={SCRL}>Start a SCRLsite</PrimaryButton>
          <GhostButton href="https://calendly.com/thematchlightgroup/scrlaudit">Free 15-minute SCRLaudit</GhostButton>
        </div>
      </Reveal>
    </Section>
  )
}

/* =================================================================== */
/* BRAND                                                               */
/* =================================================================== */

const BRANDS = [
  ["DocPay", "Medical payment platform", "before_docpay", "after_docpay"],
  ["Foster Electric", "Electrical contractor", "before_foster", "after_foster"],
  ["Leal's Refreshments", "Vending & snacks", "before_leals", "after_leals"],
  ["Zinkernagel Brewing", "Craft beer", "before_zink", "after_zink"],
]

function Brand() {
  const [k, setK] = useState(0)
  const [name, kind, before, after] = BRANDS[k]
  const portfolio = [
    ["01", "Compass Virtus business cards"], ["03", "Spectrum Arts Society mug"], ["05", "Concert posters"], ["07", "Sushi Club signage"],
    ["09", "ElectricPoint vehicle wrap"], ["11", "Simply Irresistible rack cards"], ["12", "La Olla menu"], ["14", "Sweet Box packaging"],
  ]
  return (
    <Section id="brand" alt>
      <Reveal>
        <Eyebrow>Brand identity</Eyebrow>
        <H2>
          Brands that work as hard
          <br />
          <Flame>as the businesses behind them.</Flame>
        </H2>
        <Lede>It's not about logos or looks. The work your brand does should match the work your business does. When it does, the business gets the credit it's already earned.</Lede>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Brand transformations">
          {BRANDS.map((b, i) => (
            <button
              key={b[0]}
              role="tab"
              aria-selected={i === k}
              onClick={() => setK(i)}
              className={`min-h-[46px] rounded-full px-5 text-[15px] font-bold transition ${i === k ? "tab-pulse text-white" : "border border-white/25 bg-white/[0.06] text-white/80 hover:border-[#F05A28] hover:text-white"}`}
              style={i === k ? { backgroundImage: FLAME } : undefined}
            >
              {b[0]}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="relative mt-5 overflow-hidden rounded-[18px] border border-white/10 bg-white">
            <img {...rs(`${W}brand/${after}.webp`, "full")} alt={`${name}: the new brand system`} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
            <div className="absolute bottom-3 left-3 w-[32%] max-w-[180px] rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/10 sm:bottom-5 sm:left-5">
              <div className="mb-1 text-[12px] font-bold uppercase tracking-wider text-slate-500">Before</div>
              <img {...rs(`${W}brand/${before}.webp`, "half")} alt={`${name}: the old logo`} loading="lazy" className="aspect-square w-full object-contain" />
            </div>
          </motion.div>
        </AnimatePresence>
        <p className="mt-3 text-[15px] text-white/65"><strong className="text-white">{name}</strong> · {kind}</p>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-14 grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:grid-cols-2">
          <div className="min-w-0">
            <div className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#ff2fa6]">Love Heals · Lynchburg</div>
            <h3 className={`${display} mt-3 text-[clamp(24px,6.8vw,38px)] font-black uppercase leading-[1.02] text-white`}>
              Love is <span className="text-[#ff2fa6]">loud</span> here.
            </h3>
            <p className="mt-4 text-[16px] leading-7 text-white/70">
              A community that brings live music and real stories to families facing hardship needed a brand with some
              noise in it. The answer: an urban-punk graffiti mark, merch that people actually want to wear, and a dark
              SCRLsite that works as the front door to their app.
            </p>
          </div>
          <div className="grid min-w-0 grid-cols-2 gap-3">
            <img {...rs(W + "loveheals/graffiti.webp", "half")} alt="Love Heals graffiti logo" loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
            <img {...rs(W + "loveheals/hoodie.webp", "half")} alt="Love Heals hoodie back print" loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
            <img {...rs(W + "sites/loveheals-desk.webp", "card")} alt="Love Heals website" loading="lazy" className="col-span-2 aspect-[16/9] w-full rounded-xl object-cover object-top" />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-14">
          <div className="mb-4 text-[12px] font-bold uppercase tracking-[0.22em] text-white/45">Print, packaging & signage</div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {portfolio.map(([n, alt]) => (
              <li key={n}><img {...rs(`${W}portfolio/portfolio-${n}.webp`, "half")} alt={alt} loading="lazy" className="aspect-square w-full rounded-xl object-cover" /></li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}

/* =================================================================== */
/* PRICING                                                             */
/* =================================================================== */

function Pricing() {
  const rows = [
    ["Branding", "Logo, palette, type, guidelines", "$2,500", "$4,000"],
    ["SCRLsite", "Mobile-first site in about a week", "$750", "$1,200"],
    ["Custom website", "Multi-page, built to your brand", "$3,500", "$5,000"],
    ["Social media", "Campaign system, per month", "$500/mo", "$1,500/mo"],
    ["Storefront Cleanup", "Brand + web + social, all at once", "$5,000", "$10,000"],
    ["Matchy App Blueprint", "A developer-ready plan for your app", "$4.99", "$19.99"],
  ]
  return (
    <Section id="pricing">
      <Reveal>
        <Eyebrow>Pricing · Posted, not hidden</Eyebrow>
        <H2>
          Hiding prices is a tactic.
          <br />
          <Flame>Here are ours.</Flame>
        </H2>
        <Lede>Two tiers for everything. Ignite gets you lit. Blaze is the full fire. Every price here is what you'll actually pay, quoted before we start.</Lede>
      </Reveal>
      <Reveal delay={0.05}>
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
          <div className="hidden grid-cols-[1.6fr_1fr_1fr] gap-4 bg-white/[0.06] px-6 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-white/55 sm:grid">
            <span>Service</span><span className="text-right">Ignite</span><span className="text-right text-[#F5A623]">Blaze</span>
          </div>
          {rows.map(([s, d, a, b]) => (
            <div key={s} className="grid grid-cols-2 gap-x-4 gap-y-1 border-t border-white/10 px-6 py-5 first:border-t-0 sm:grid-cols-[1.6fr_1fr_1fr] sm:items-center">
              <div className="col-span-2 sm:col-span-1">
                <div className={`${display} text-[17px] font-extrabold text-white`}>{s}</div>
                <div className="text-[14px] text-white/55">{d}</div>
              </div>
              <div className="mt-3 min-w-0 sm:mt-0 sm:text-right">
                <span className="block text-[12px] font-bold uppercase tracking-wider text-white/45 sm:hidden">Ignite</span>
                <span className="whitespace-nowrap text-[18px] font-bold text-white">{a}</span>
              </div>
              <div className="mt-3 min-w-0 sm:mt-0 sm:text-right">
                <span className="block text-[12px] font-bold uppercase tracking-wider text-[#F5A623] sm:hidden">Blaze</span>
                <span className="whitespace-nowrap text-[18px] font-bold text-white">{b}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[14px] text-white/55">Custom apps are scoped and quoted up front. Hourly work is $125/hr, or $100/hr for Ember Club members.</p>
        <a href={APPS} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-bold text-white underline underline-offset-4">
          See custom apps at matchlightapps.com <ArrowUpRight className="h-4 w-4" />
        </a>
      </Reveal>
    </Section>
  )
}

/* =================================================================== */
/* APPS                                                                */
/* =================================================================== */

function Apps() {
  return (
    <Section id="apps" alt>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="min-w-0">
          <Eyebrow>Matchlight Apps</Eyebrow>
          <H2>
            Your business runs on a system.
            <br />
            <Flame>We build it an app.</Flame>
          </H2>
          <Lede>
            Scheduling, payroll and invoicing for a team of examiners. A CRM and email engine for a coach. A member app for
            a leadership program. When the spreadsheet stops fitting, we build the app that does, in plain English.
          </Lede>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href={APPS}>See apps we've built</PrimaryButton>
            <GhostButton href={APPS + "/blueprint"}>Map yours free with Matchy</GhostButton>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <div className="flex items-start justify-center">
            {["sapps-m1", "lf-m1", "sdg-m1"].map((p, i) => (
              <Phone
                key={p}
                src={`${W}apps/${p}.webp`}
                alt="A Matchlight-built app on a phone"
                width="w-[118px] sm:w-[170px]"
                className={`${i === 1 ? "z-10 -mx-6 mt-0" : "mt-10"} ${i === 0 ? "-rotate-[5deg]" : i === 2 ? "rotate-[5deg]" : ""}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* =================================================================== */
/* CARE + EMBER                                                        */
/* =================================================================== */

function Care() {
  return (
    <Section id="care">
      <Reveal>
        <Eyebrow>After launch</Eyebrow>
        <H2>
          Launch is the beginning.
          <br />
          <Flame>Keep it lit.</Flame>
        </H2>
        <Lede>We don't hand you the keys and disappear. Every site we build can stay in our care, and our closest clients get Matchlight on standby.</Lede>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-8">
            <div className={`${display} text-[14px] font-black uppercase tracking-[0.2em] text-white/60`}>Keep It Lit care plan</div>
            <div className={`${display} mt-3 text-[48px] font-black text-white`}>$59<span className="text-[20px] text-white/50">/mo</span></div>
            <p className="mt-2 text-[15px] text-white/60">For every website we build. Cancel anytime.</p>
            <ul className="mt-6 flex-1 space-y-3">
              {["Hosting and SSL, handled", "Security updates and backups", "Someone watching that it stays up", "One small change every month: text edits, photo swaps", "Custom photography sessions, available to care plan clients"].map((x) => (
                <li key={x} className="flex gap-2.5 text-[16px] text-white/85"><Check className="mt-1 h-4 w-4 shrink-0 text-[#F05A28]" /> {x}</li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative h-full rounded-2xl p-[1.5px]" style={{ backgroundImage: FLAME }}>
            <div className="flex h-full flex-col rounded-[15px] bg-[#1f1f1f] p-8">
              <div className="flex items-center justify-between">
                <div className={`${display} text-[14px] font-black uppercase tracking-[0.2em] text-[#F5A623]`}>The Ember Club</div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold text-white">Limited to 10</span>
              </div>
              <div className={`${display} mt-3 text-[48px] font-black text-white`}>$500<span className="text-[20px] text-white/50">/mo</span></div>
              <p className="mt-2 text-[15px] text-white/60">Matchlight on standby, first in line, ready when you are.</p>
              <ul className="mt-6 flex-1 space-y-3">
                {["5 Spark Credits a month, spent however you need", "60-day rollover: unused credits don't disappear", "First priority on our production calendar", "20% off: $100/hr instead of $125", "Your own project brief page, always ready"].map((x) => (
                  <li key={x} className="flex gap-2.5 text-[16px] text-white/85"><FlameIcon className="mt-1 h-4 w-4 shrink-0 text-[#F5A623]" /> {x}</li>
                ))}
              </ul>
              <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full text-[15px] font-bold text-white" style={{ backgroundImage: FLAME }}>
                Apply for membership <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* =================================================================== */
/* MATCHBOOK                                                           */
/* =================================================================== */

function Matchbook() {
  const allies = [
    ["phil", "Rank it.", "Search & SEO", "Phil Tucker", "Be Famous Media", "We build the brand worth finding; Phil makes sure it gets found."],
    ["john", "Buzz it.", "Social marketing", "John Lusher", "The Social Buzz Lab", "We make the posts worth seeing; John makes them work."],
    ["rob", "Clarify it.", "Nonprofit & brand structure", "Rob Wheeler", "Mission Clarity", "Untangles what your organization stands for, before the creative."],
    ["josh", "Run it.", "Operations", "Joshua Alatis", "616 Solutions", "Systems and workflows so the business keeps the promise the brand makes."],
  ]
  const hourly = ["Photography", "Drone footage", "Graphic design", "Campaign development", "Copywriting", "Animation", "Web maintenance"]
  return (
    <Section alt>
      <Reveal>
        <Eyebrow>The Matchbook · Allied specialists</Eyebrow>
        <H2>
          One match lights a room.
          <br />
          <Flame>A matchbook keeps it lit.</Flame>
        </H2>
        <Lede>Matchlight is the creative. The Matchbook is the muscle around it: four specialists folded into your project, with Matchlight as your single point of contact. One team, one plan, one invoice.</Lede>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {allies.map(([img, verb, what, n, co, d], i) => (
          <Reveal key={n} delay={i * 0.06}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <img src={`${W}matchbook/${img}.webp`} alt={n} loading="lazy" className="h-20 w-20 rounded-full object-cover ring-2 ring-white/10" />
              <div className={`${display} mt-5 bg-clip-text text-[22px] font-black italic text-transparent`} style={{ backgroundImage: FLAME }}>{verb}</div>
              <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.18em] text-white/50">{what}</div>
              <div className="mt-3 text-[17px] font-bold text-white">{n}</div>
              <div className="text-[14px] text-white/55">{co}</div>
              <p className="mt-3 text-[15px] leading-6 text-white/70">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-12 rounded-2xl border border-white/10 p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div className={`${display} text-[18px] font-extrabold text-white`}>Everything in between, by the hour</div>
            <div className="text-[15px] text-white/60"><strong className="text-white">$125/hr</strong> · $100/hr for Ember Club members</div>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {hourly.map((h) => <li key={h} className="rounded-full bg-white/[0.06] px-4 py-2 text-[14px] text-white/80">{h}</li>)}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}

/* =================================================================== */
/* COMMUNITY                                                           */
/* =================================================================== */

function Community() {
  const cards = [
    { img: W + "sites/cvabc-flyer.webp", t: "Community Champions", s: "Central Virginia Business Coalition", d: "A back-to-school fair celebrating the organizations that help local families thrive. Flyer and event site.", href: null },
    { img: W + "loveheals/logo.webp", t: "Love Heals", s: "Lynchburg", d: "Live music and real stories for families walking through hardship. Brand, merch and a front door to their app.", href: null },
    { img: W + "built/ih-card.webp", t: "Intelligent Harvest", s: "Our founder's agtech company", d: "Greenhouses that grow food for their towns with heat data centers throw away. Brand, sites and the team's whole app suite.", href: "https://intelligentharvest.us" },
    { img: W + "community/asc-desk.webp", t: "Arts Sustainability Coalition", s: "A living wage for artists", d: "Pay transparency and fair-pay advocacy for working singers and artists. Identity and site.", href: "https://sustainablearts.org" },
  ]
  return (
    <Section>
      <Reveal>
        <Eyebrow>Rooted here</Eyebrow>
        <H2>
          Arts, food and the people
          <br />
          <Flame>who make a town home.</Flame>
        </H2>
        <Lede>We only work with businesses invested in the community they serve, because we are too. Some of the work we're proudest of isn't a storefront at all.</Lede>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => {
          const Tag = c.href ? "a" : "div"
          return (
            <Reveal key={c.t} delay={i * 0.06}>
              <Tag {...(c.href ? { href: c.href, target: "_blank", rel: "noopener noreferrer" } : {})} className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] ${c.href ? "transition hover:border-[#F05A28]/60" : ""}`}>
                {c.img ? (
                  <img {...rs(c.img, "card")} alt={c.t} loading="lazy" className="aspect-[4/3] w-full bg-black object-cover object-top" />
                ) : (
                  <div className="relative flex aspect-[4/3] w-full items-end p-5" style={{ backgroundImage: FLAME }}>
                    <div className="absolute inset-0 bg-black/45" />
                    <div className={`${display} relative text-[22px] font-black uppercase leading-tight text-white`}>{c.t}</div>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-[17px] font-bold text-white">{c.t}</div>
                  <div className="text-[13px] text-[#F5A623]">{c.s}</div>
                  <p className="mt-3 flex-1 text-[15px] leading-6 text-white/70">{c.d}</p>
                  {c.href && <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-bold text-white">Visit <ArrowUpRight className="h-4 w-4" /></span>}
                </div>
              </Tag>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

/* =================================================================== */
/* FIT                                                                 */
/* =================================================================== */

function Fit() {
  const yes = [
    ["The owner who answers the phone.", "Knows the customer's name. Has been doing this for years."],
    ["The business proud of the work,", "uncertain about the storefront. Aware of the gap."],
    ["The institution with decades of trust", "and a website that doesn't show any of it."],
    ["The owner who's been burned", "by a freelancer, an agency, or a Fiverr designer."],
  ]
  const no = [
    ["The Fortune 500.", "We're honored, and not the right fit."],
    ["The owner who doesn't care how the business looks.", "We'd waste each other's time."],
    ["The buyer who wants a $100 logo.", "A fair price for a fair thing. We don't sell that thing."],
    ["The client who wants decoration, not consequence.", "A pretty PDF that changes nothing."],
  ]
  const Col = ({ title, items, good }) => (
    <div className={`h-full rounded-2xl border p-7 ${good ? "border-white/10 bg-white/[0.04]" : "border-white/10"}`}>
      <div className={`mb-5 text-[12px] font-bold uppercase tracking-[0.22em] ${good ? "text-[#F5A623]" : "text-white/45"}`}>{title}</div>
      <ul className="space-y-5">
        {items.map(([a, b]) => (
          <li key={a} className="flex gap-3">
            {good ? <Plus className="mt-1 h-4 w-4 shrink-0 text-[#F05A28]" /> : <Minus className="mt-1 h-4 w-4 shrink-0 text-white/35" />}
            <div><div className={`text-[16px] font-bold ${good ? "text-white" : "text-white/75"}`}>{a}</div><div className="text-[15px] text-white/55">{b}</div></div>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <Section alt>
      <Reveal>
        <Eyebrow>Honest, both ways</Eyebrow>
        <H2>
          Some businesses don't want
          <br />
          <Flame>what we do well.</Flame>
        </H2>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Reveal><Col title="Matchlight is for" items={yes} good /></Reveal>
        <Reveal delay={0.08}><Col title="Matchlight is not for" items={no} /></Reveal>
      </div>
      <Reveal><p className="mt-8 text-[16px] text-white/65">Saying no to the wrong work is how we stay good at the right work. <strong className="text-white">If we're not your team, we'll tell you who is.</strong></p></Reveal>
    </Section>
  )
}

/* =================================================================== */
/* FOUNDER                                                             */
/* =================================================================== */

function Founder() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="mx-auto w-full max-w-[420px] min-w-0">
          <img {...rs(W + "matchlight/andrew.webp", "full")} alt="Andrew Potter, founder of The Matchlight Group" loading="lazy" className="w-full rounded-3xl object-cover shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] ring-1 ring-white/10" />
        </Reveal>
        <Reveal delay={0.08} className="min-w-0">
          <Eyebrow>A note from the founder</Eyebrow>
          <H2>
            Every project is a chance to turn the light up
            <br />
            <Flame>on someone who's earned it.</Flame>
          </H2>
          <div className="mt-6 space-y-5 text-[17px] leading-8 text-white/75">
            <p>
              I started Matchlight because I was tired of watching the better business lose to the better budget. Not
              because the bigger spenders were better, but because they had a brand that showed up and the local players
              didn't.
            </p>
            <p>
              Matchlight isn't a “creative agency.” It's a small team of people who are uncomfortably picky about how
              things look, and who refuse to make our clients feel small for not knowing the difference between Helvetica
              and Helvetica Neue. We post our pricing because hiding it is a tactic, not a strategy. And we say no to drip
              campaigns, because nobody has ever been brought back to life by a “just checking in!” email.
            </p>
            <p>
              My background is marketing and storytelling, and the job hasn't changed: help the better business get
              chosen. Lately that work reaches into agtech and green energy too. We build the brand, the sites and the
              software behind Intelligent Harvest, which pairs greenhouses with data centers so heat that would be thrown
              away grows food for the towns that host them.
            </p>
          </div>
          <div className="mt-8">
            <div className={`${display} text-[20px] font-extrabold text-white`}>Andrew Potter</div>
            <div className="text-[15px] text-white/55">Founder · The Matchlight Group · Lynchburg, Virginia</div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* =================================================================== */
/* TESTIMONIALS                                                        */
/* =================================================================== */

function Testimonials() {
  const t = [
    ["Wow, absolutely incredible! Of the dozens of marketing companies I have worked with, these folks are the only ones that really make me feel like I have a grasp on what they're talking about, and that they care about how well both my company and I are doing.", "Brandon Walls", "Crown Leatherworks"],
    ["I have been through the branding process three other times and this has been the best. Everyone was kind and talented at helping me discover what I wanted my logo to represent. I felt heard.", "Amy Grimes", "Float Alchemy"],
    ["When it comes to my business, I expect absolute professionalism, and I don't settle for less than the best. What these guys have done for us constantly has me blown away.", "Robert Smith", "SAPPS"],
    ["Outstanding work. Friendly, reliable, outstanding work ethic and delivery. With Matchlight, designing a new website was not only fun, but also healing.", "Corina Gheorghiu", "Passion for Healing"],
    ["Great to work with and met my needs with a high level of creativity and attention to detail. They moved quickly and the process was seamless from beginning to end.", "Amber Leake", "NAAVI"],
    ["It is always delightful when you meet true professionals for services and guidance you cannot do yourself. Such is the case with Andrew and his expert team who get the job done.", "Gary Naegel", "Zinkernagel Brewing Co."],
  ]
  return (
    <Section alt>
      <Reveal>
        <Eyebrow>From clients like you</Eyebrow>
        <H2>
          The work speaks.
          <br />
          <Flame>So do they.</Flame>
        </H2>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {t.map(([q, n, c], i) => (
          <Reveal key={n} delay={(i % 3) * 0.06}>
            <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <div className={`${display} bg-clip-text text-[48px] font-black leading-none text-transparent`} style={{ backgroundImage: FLAME }}>“</div>
              <blockquote className="mt-2 flex-1 text-[16px] leading-7 text-white/80">{q}</blockquote>
              <figcaption className="mt-6"><div className="font-bold text-white">{n}</div><div className="text-[14px] text-white/55">{c}</div></figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* =================================================================== */
/* CONTACT                                                             */
/* =================================================================== */

function encode(data) {
  return new URLSearchParams(data).toString()
}

function NetlifyForm({ name, fields, cta, done }) {
  const [state, setState] = useState("idle")
  async function submit(e) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    if (fd.get("bot-field")) return
    setState("sending")
    try {
      const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: encode({ "form-name": name, ...Object.fromEntries(fd) }) })
      setState(res.ok ? "sent" : "error")
    } catch {
      setState("error")
    }
  }
  if (state === "sent")
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-6">
        <div className={`${display} text-[20px] font-extrabold text-white`}>Got it. Thank you.</div>
        <p className="mt-2 text-[16px] text-white/70">{done}</p>
      </div>
    )
  return (
    <form name={name} method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} className="space-y-3">
      <input type="hidden" name="form-name" value={name} />
      <p className="hidden"><label>Skip: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      {fields.map(([n, label, type, req]) => (
        <label key={n} className="block">
          <span className="mb-1.5 block text-[14px] font-bold text-white/75">{label}{req ? "" : <span className="font-normal text-white/45"> (optional)</span>}</span>
          {type === "textarea" ? (
            <textarea name={n} required={req} rows={4} className="block w-full rounded-xl border border-white/15 bg-[#121212] px-4 py-3 text-[16px] text-white outline-none transition focus:border-[#F05A28] focus:ring-2 focus:ring-[#F05A28]/30" />
          ) : (
            <input name={n} type={type} required={req} autoComplete={n === "email" ? "email" : n === "name" ? "name" : "organization"} className="block min-h-[50px] w-full rounded-xl border border-white/15 bg-[#121212] px-4 text-[16px] text-white outline-none transition focus:border-[#F05A28] focus:ring-2 focus:ring-[#F05A28]/30" />
          )}
        </label>
      ))}
      <button disabled={state === "sending"} className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full text-[16px] font-bold text-white transition hover:brightness-110 disabled:opacity-60" style={{ backgroundImage: FLAME }}>
        {state === "sending" ? "Sending…" : cta} <ArrowRight className="h-4 w-4" />
      </button>
      {state === "error" && <p className="text-[14px] text-[#ff8a7a]">That didn't go through. Email andrew@thematchlightgroup.com and we'll reply the same way.</p>}
    </form>
  )
}

function Contact() {
  const doors = [
    ["Free SCRLaudit", "A 15-minute human review of your site on a phone", "https://calendly.com/thematchlightgroup/scrlaudit"],
    ["Request a FireScout", "The full storefront audit: logo, site, social, brand", "https://calendly.com/thematchlightgroup/firescout-storefront-audit"],
    ["Start a SCRLsite", "A mobile-first website in about a week", SCRL],
    ["Blueprint an app with Matchy", "A developer-ready plan in about three minutes", APPS + "/blueprint"],
    ["Plan a site with SCRLbuilder", "Wireframe your SCRLsite in the browser, free", "https://scrlbuilder.com"],
  ]
  return (
    <Section id="contact">
      <Reveal>
        <Eyebrow>Let's talk</Eyebrow>
        <H2>
          There's no wrong way
          <br />
          <Flame>to start this.</Flame>
        </H2>
        <Lede>Send a note, book a call, or grab one of our free tools and start at your own pace. A person replies in plain English within one business day. No drip campaign.</Lede>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Reveal className="min-w-0">
          <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <div className={`${display} text-[20px] font-extrabold text-white`}>The easy door</div>
            <p className="mb-5 mt-1 text-[15px] text-white/60">Just tell us your name. We'll go from there.</p>
            <NetlifyForm name="contact-mini" cta="Start the conversation" done="Andrew or someone on the team will reply within one business day." fields={[["name", "Your name", "text", true], ["company", "Company", "text", false], ["email", "Email", "email", true]]} />
          </div>
        </Reveal>
        <Reveal delay={0.06} className="min-w-0">
          <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <div className={`${display} text-[20px] font-extrabold text-white`}>For the ready</div>
            <p className="mb-5 mt-1 text-[15px] text-white/60">Give us the story. We'll come back with a real plan and real numbers.</p>
            <NetlifyForm name="contact" cta="Talk soon" done="We'll read every word and come back with a real plan." fields={[["name", "Name", "text", true], ["email", "Email", "email", true], ["company", "Company", "text", false], ["message", "What are you working on?", "textarea", true]]} />
          </div>
        </Reveal>
        <Reveal delay={0.12} className="min-w-0">
          <div className="h-full rounded-2xl border border-white/10 p-7">
            <div className={`${display} text-[20px] font-extrabold text-white`}>Or start on your own</div>
            <ul className="mt-4 divide-y divide-white/10">
              {doors.map(([t, d, href]) => (
                <li key={t}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-[64px] items-center justify-between gap-3 py-3">
                    <span><span className="block text-[16px] font-bold text-white">{t}</span><span className="block text-[14px] text-white/55">{d}</span></span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/40 group-hover:text-[#F05A28]" />
                  </a>
                </li>
              ))}
            </ul>
            <a href="mailto:andrew@thematchlightgroup.com" className="mt-4 flex min-h-[44px] w-fit max-w-full items-center gap-2 text-[15px] font-bold text-white underline underline-offset-4">
              <Mail className="h-4 w-4 shrink-0 text-[#F05A28]" /> <span>andrew@<wbr />thematchlightgroup.com</span>
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* =================================================================== */
/* CLOSING + FOOTER                                                    */
/* =================================================================== */

function Closing() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] opacity-20 blur-[100px]" style={{ backgroundImage: FLAME }} />
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
        <img src="/matchlight-flame.svg" alt="" width={64} height={82} className="mx-auto mb-8 h-20 w-auto" />
        <p className={`${display} text-[clamp(24px,6.4vw,44px)] font-black italic leading-tight text-white`}>
          Strike one match in the dark,
          <br />
          <Flame>and all the world's not the same.</Flame>
        </p>
        <p className="mt-6 text-[14px] uppercase tracking-[0.22em] text-white/45">A line that shaped us</p>
      </div>
    </section>
  )
}

function Footer() {
  const links = [
    ["Work", "#work"], ["Services", "#services"], ["SCRLsite", "#scrlsite"], ["Pricing", "#pricing"], ["Keep it lit", "#care"], ["Contact", "#contact"],
  ]
  const family = [["Matchlight Apps", APPS], ["SCRLsite", SCRL], ["SCRLbuilder", "https://scrlbuilder.com"], ["Matchlight Audits", "https://www.matchlightaudits.com"]]
  return (
    <footer className="border-t border-white/10 bg-[#141414]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/matchlight-logo.svg" alt="The Matchlight Group" className="h-24 w-auto" />
          <p className="mt-3 max-w-sm text-[15px] leading-6 text-white/55">A brand, web and app studio in Lynchburg, Virginia, serving regional businesses nationwide.</p>
        </div>
        <div>
          <div className="mb-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white/40">The studio</div>
          <ul className="text-[15px] text-white/70 [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:items-center [&_a]:pr-3">
            {links.map(([t, h]) => <li key={t}><a href={h} className="hover:text-white">{t}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-[12px] font-bold uppercase tracking-[0.22em] text-white/40">The family</div>
          <ul className="text-[15px] text-white/70 [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:items-center [&_a]:pr-3">
            {family.map(([t, h]) => <li key={t}><a href={h} target="_blank" rel="noopener noreferrer" className="hover:text-white">{t}</a></li>)}
            <li><a href="mailto:andrew@thematchlightgroup.com" className="hover:text-white"><span>andrew@<wbr />thematchlightgroup.com</span></a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-5 text-[13px] text-white/45 sm:flex-row sm:items-center sm:px-8">
          <span>© 2026 The Matchlight Group · Lynchburg, Virginia</span>
          <a href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-white">Privacy policy</a>
        </div>
      </div>
    </footer>
  )
}

/* =================================================================== */

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#1c1c1c] font-['Lato'] text-white antialiased selection:bg-[#F05A28] selection:text-white">
      <PulseStyles />
      <Nav links={NAV} />
      <main>
        <Hero />
        <Logos />
        <Why />
        <Doors />
        <GSS />
        <Work />
        <Built />
        <Scrlsite />
        <Brand />
        <Pricing />
        <Apps />
        <Care />
        <Matchbook />
        <Community />
        <Fit />
        <Founder />
        <Testimonials />
        <Contact />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}
