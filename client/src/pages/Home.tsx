// Cinematic Field Manual system: page content is structured as field-report chapters with media, metadata, and decisive next steps.
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MoveRight,
  Play,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";

const ASSETS = {
  hero: "/manus-storage/orca-hero_28eeec9d.jpg",
  construction: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85",
  steel: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1800&q=85",
  trade: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1800&q=85",
  logo: "/manus-storage/ORCALogo_90af5e3b.webp",
};

const navItems = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/construction" },
  { label: "Locations", href: "#locations" },
  { label: "Team", href: "/team" },
];

const divisions = [
  {
    number: "01",
    kicker: "Build / Maintain",
    title: "General construction & maintenance",
    text: "From first mobilization to final handover, we deliver resilient environments with the discipline to keep them operating.",
    href: "/construction",
    image: ASSETS.construction,
  },
  {
    number: "02",
    kicker: "Form / Frame",
    title: "Light gauge steel",
    text: "Precision-formed systems that move quickly, reduce waste, and hold their line in demanding conditions.",
    href: "/steel",
    image: ASSETS.steel,
  },
  {
    number: "03",
    kicker: "Source / Move",
    title: "General trading & agency",
    text: "A practical route from trusted supplier to market, built around local knowledge and clear delivery.",
    href: "/trade",
    image: ASSETS.trade,
  },
  {
    number: "04",
    kicker: "Develop / Represent",
    title: "Real estate development & brokerage",
    text: "A connected view of place, value, and movement across residential, commercial, and investment property.",
    href: "/realestate",
    image: ASSETS.hero,
  },
];

const teamMembers = [
  { number: "01", name: "Essam Elfaramawy", role: "Founder & CEO", image: "/manus-storage/01-essam-elfaramawy_aa7f4864.jpg" },
  { number: "02", name: "Mohamed Elsayed", role: "Partner & COO", image: "/manus-storage/02-mohamed-elsayed_b8ea7faf.jpg" },
  { number: "03", name: "James Duffy", role: "Partner & Regional Manager", image: "/manus-storage/03-james-duffy_b1cb3155.jpg" },
  { number: "04", name: "Hesham Meghezal", role: "CFO", image: "/manus-storage/04-hesham-meghezal_c559b0de.jpg" },
  { number: "05", name: "Kimberly Monsanto", role: "Procurement & Logistics Manager", image: "/manus-storage/05-kimberly-monsanto_8c6d0ee6.jpg" },
  { number: "06", name: "Mostafa Aly", role: "KSA Country Manager", image: "/manus-storage/06-mostafa-aly_02aeace0.jpg" },
  { number: "07", name: "Hussam Elfaramawy", role: "USA Country Manager", image: "/manus-storage/07-hussam-elfaramawy_8b8c9af9.jpg" },
  { number: "08", name: "Omar Radwan", role: "European Area Director", image: "/manus-storage/08-omar-radwan_e59af858.jpg" },
];

const pageData: Record<string, {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  stat?: string;
  statLabel?: string;
  sections: { heading: string; body: string }[];
}> = {
  "/about": {
    eyebrow: "Field note / 01",
    title: "Built for complex operating environments.",
    intro: "Orca Ventures is a diversified operator across construction, light-gauge steel, trading, and real estate. One standard of delivery connects our work across the United States, Egypt, and Saudi Arabia.",
    image: ASSETS.hero,
    stat: "04",
    statLabel: "operating divisions",
    sections: [
      { heading: "Mission", body: "To execute practical work with the clarity, accountability, and local insight that complex environments demand." },
      { heading: "Vision", body: "To be the trusted operating partner across markets where infrastructure, materials, and place meet." },
    ],
  },
  "/services": {
    eyebrow: "Operating system / 02",
    title: "Four divisions. One standard of delivery.",
    intro: "The work changes. The way we show up does not. Orca Ventures brings construction, steel, trade, and real estate into one connected operating view.",
    image: ASSETS.construction,
    stat: "03",
    statLabel: "regional markets",
    sections: [],
  },
  "/construction": {
    eyebrow: "Division / 01",
    title: "General construction & maintenance",
    intro: "We build and maintain the places where people work, live, and serve. The brief may be new construction, repair, logistics, or ongoing site care — the standard stays practical and exact.",
    image: ASSETS.construction,
    stat: "24/7",
    statLabel: "operational mindset",
    sections: [{ heading: "Construction & maintenance in action", body: "Planning, procurement, site execution, and maintenance coordination shaped around the realities of the field." }],
  },
  "/steel": {
    eyebrow: "Division / 02",
    title: "Light gauge steel",
    intro: "Thin, lightweight galvanized members formed into C-sections, tracks, and studs — a structural framing system built for precision, speed, and long-term durability.",
    image: ASSETS.steel,
    stat: "LGS",
    statLabel: "precision framing",
    sections: [{ heading: "The structure behind the speed", body: "We help teams translate a clean structural system into a more controlled build sequence, with less waste and a clearer route from drawing to site." }],
  },
  "/trade": {
    eyebrow: "Division / 03",
    title: "Trade & agency",
    intro: "A dynamic operation across real estate development, trade agency services, and general trading in Egypt and Saudi Arabia — integrating local market expertise with international standards.",
    image: ASSETS.trade,
    stat: "02",
    statLabel: "Middle East markets",
    sections: [
      { heading: "General trading", body: "Supplier relationships and logistics expertise that help goods and services reach local and regional markets on time." },
      { heading: "Trade agency", body: "A trusted route for international manufacturers and suppliers seeking market entry, representation, distribution, and regional compliance." },
    ],
  },
  "/realestate": {
    eyebrow: "Division / 04",
    title: "Real estate development",
    intro: "We participate in every facet of the real estate sector — property development, investment, and management — with an emphasis on sustainability, innovation, and strategic location advantage.",
    image: ASSETS.hero,
    stat: "360°",
    statLabel: "view of place",
    sections: [{ heading: "A longer view of value", body: "Residential, commercial, and mixed-use projects shaped around the evolving needs of modern lifestyles and business environments." }],
  },
  "/brokerage": {
    eyebrow: "Practice / 04B",
    title: "Real estate brokerage",
    intro: "We represent buyers, sellers, landlords, and tenants directly — pairing on-the-ground development experience with hands-on transaction support across the U.S., Egypt, and Saudi Arabia.",
    image: ASSETS.trade,
    stat: "06",
    statLabel: "transaction services",
    sections: [{ heading: "Move with better information", body: "From market advisory and investment brokerage to leasing, property management, and cross-border transactions, we keep the next move visible." }],
  },
  "/government": {
    eyebrow: "Capability / U.S. public sector",
    title: "Registered & verified on SAM.gov.",
    intro: "Our registration and verification on SAM.gov demonstrates readiness to engage in government contracting. We proudly serve clients including the U.S. Army Corps of Engineers and departments within the U.S. Embassy network.",
    image: ASSETS.construction,
    stat: "SAM",
    statLabel: "verified registration",
    sections: [{ heading: "Ready when the brief is exacting", body: "Compliance, procurement discipline, and delivery experience support a clear path into public-sector work." }],
  },
  "/team": {
    eyebrow: "People / The operating crew",
    title: "The people behind the work.",
    intro: "A cross-market team with the experience to move between field conditions, executive decisions, and the details that make delivery possible.",
    image: ASSETS.hero,
    stat: "08",
    statLabel: "team leads",
    sections: [],
  },
};

function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <Link href="/" className={`brand-lockup ${invert ? "brand-lockup--invert" : ""}`} aria-label="Orca Ventures home">
      <span className="brand-logo-frame"><img src={ASSETS.logo} alt="Orca Ventures" className="brand-logo" /></span>
    </Link>
  );
}

function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={`arrow-link ${light ? "arrow-link--light" : ""}`}>
      <span>{children}</span><ArrowUpRight size={16} strokeWidth={1.7} />
    </Link>
  );
}

function FieldLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`field-label ${light ? "field-label--light" : ""}`}><span className="field-label__rule" />{children}</p>;
}

function Header({ activePath, lightPage = false }: { activePath: string; lightPage?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [activePath]);
  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""} ${lightPage ? "site-header--light" : ""} ${open ? "site-header--open" : ""}`}>
      <div className="site-header__inner">
        <Logo invert={!scrolled && !lightPage} />
        <nav className={`site-nav ${open ? "site-nav--open" : ""}`} aria-label="Primary navigation">
          <div className="site-nav__topline">ORCA VENTURES / FIELD INDEX</div>
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className={activePath === item.href ? "is-active" : ""}>{item.label}</Link>
          ))}
          <Link href="/contact" className="site-nav__contact">Start a conversation <ArrowUpRight size={14} /></Link>
        </nav>
        <div className="header-actions">
          <span className="locale">EN <i>/</i> AR</span>
          <button className="menu-trigger" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function ProgressRail({ current }: { current: string }) {
  return (
    <aside className="progress-rail" aria-label="Page index">
      <span className="progress-rail__line" />
      <span className="progress-rail__current">{current}</span>
      <span className="progress-rail__total">04</span>
    </aside>
  );
}

function Hero({ onPlay }: { onPlay: () => void }) {
  return (
    <section className="hero-panel">
      <div className="hero-panel__media">
        <video autoPlay muted loop playsInline poster={ASSETS.hero} aria-hidden="true">
          <source src="https://cdn.coverr.co/videos/coverr-aerial-view-of-a-construction-site-1573/1080p.mp4" type="video/mp4" />
        </video>
        <div className="hero-panel__poster" style={{ backgroundImage: `url(${ASSETS.hero})` }} />
        <div className="hero-panel__veil" />
      </div>
      <div className="hero-panel__grid" />
      <div className="hero-panel__content page-wrap">
        <div className="hero-panel__meta"><span>35°11'20" N</span><span>03°12'08" E</span><span>ORCA / 2026</span></div>
        <div className="hero-panel__copy">
          <FieldLabel light>United States · Egypt · Saudi Arabia</FieldLabel>
          <h1>We build, <em>trade,</em><br />and develop.</h1>
          <p>One diversified operator across the places where infrastructure, materials, and opportunity meet.</p>
          <div className="hero-panel__actions">
            <ArrowLink href="#divisions" light>Explore the divisions</ArrowLink>
            <button className="play-trigger" onClick={onPlay}><span className="play-trigger__icon"><Play size={13} fill="currentColor" /></span><span>View the field note</span></button>
          </div>
        </div>
      </div>
      <div className="hero-panel__bottom page-wrap"><span>Scroll to navigate</span><MoveRight size={18} /></div>
    </section>
  );
}

function IntroSection() {
  return (
    <section className="intro-section page-wrap">
      <div className="intro-section__index"><span>00</span><span>ORCA VENTURES</span></div>
      <div className="intro-section__copy">
        <FieldLabel>Our position</FieldLabel>
        <h2>Built where the<br /><em>brief gets difficult.</em></h2>
        <p>Orca Ventures connects practical capability across four divisions. We work across the United States, Egypt, and Saudi Arabia with the same operating principle: understand the environment, own the detail, and deliver what lasts.</p>
        <ArrowLink href="/about">Read our story</ArrowLink>
      </div>
      <div className="intro-section__aside"><div className="intro-section__aside-mark">OV</div><p>Construction<br />Steel<br />Trade<br />Real estate</p></div>
    </section>
  );
}

function DivisionsSection() {
  const [active, setActive] = useState(0);
  const division = divisions[active];
  return (
    <section className="divisions-section" id="divisions">
      <div className="page-wrap divisions-section__header">
        <div><FieldLabel light>Operating divisions</FieldLabel><h2>Four routes<br />through the work.</h2></div>
        <p>Different disciplines. Shared discipline. Follow the line that matches your brief.</p>
      </div>
      <div className="division-stage">
        <div className="division-stage__image" style={{ backgroundImage: `url(${division.image})` }}>
          <div className="division-stage__veil" />
          <div className="division-stage__coord">DIVISION / {division.number}</div>
        </div>
        <div className="division-stage__copy page-wrap">
          <div className="division-stage__copy-inner">
            <div className="division-stage__kicker">{division.kicker}</div>
            <h3>{division.title}</h3>
            <p>{division.text}</p>
            <ArrowLink href={division.href} light>View the division</ArrowLink>
          </div>
        </div>
      </div>
      <div className="division-index page-wrap">
        {divisions.map((item, index) => (
          <button key={item.number} className={active === index ? "is-active" : ""} onClick={() => setActive(index)}>
            <span>{item.number}</span><strong>{item.title}</strong><Plus size={16} />
          </button>
        ))}
      </div>
    </section>
  );
}

function LocationsSection() {
  return (
    <section className="locations-section page-wrap" id="locations">
      <div className="locations-section__head"><FieldLabel>Across the line</FieldLabel><h2>Three markets.<br /><em>One perspective.</em></h2></div>
      <div className="locations-section__map" aria-hidden="true">
        <div className="map-grid" />
        <div className="map-route map-route--one" /><div className="map-route map-route--two" />
        <span className="map-point map-point--us"><b>01</b><i /></span><span className="map-point map-point--eg"><b>02</b><i /></span><span className="map-point map-point--sa"><b>03</b><i /></span>
      </div>
      <div className="locations-list">
        <div className="location-row"><span>01</span><div><strong>Albuquerque</strong><small>United States / Headquarters</small></div><ArrowUpRight size={18} /></div>
        <div className="location-row"><span>02</span><div><strong>Alexandria</strong><small>Egypt / Regional operations</small></div><ArrowUpRight size={18} /></div>
        <div className="location-row"><span>03</span><div><strong>Riyadh</strong><small>Saudi Arabia / Regional operations</small></div><ArrowUpRight size={18} /></div>
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section className="work-section">
      <div className="page-wrap work-section__inner">
        <div className="work-section__media" style={{ backgroundImage: `url(${ASSETS.steel})` }}><div className="work-section__media-label">MATERIAL / LIGHT GAUGE STEEL</div></div>
        <div className="work-section__copy"><FieldLabel>What we bring</FieldLabel><h2>Practical<br /><em>by design.</em></h2><p>Our work is measured in what it makes possible: a cleaner build sequence, a stronger supply route, a more useful place, a project that keeps moving.</p><ArrowLink href="/services">See all services</ArrowLink></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-wrap site-footer__top"><div><FieldLabel light>Next chapter</FieldLabel><h2>Have a brief<br />to move?</h2></div><ArrowLink href="/contact" light>Start a conversation</ArrowLink></div>
      <div className="page-wrap site-footer__grid">
        <div className="site-footer__brand"><Logo invert /><p>Construction, steel, trade, and real estate — one operating standard across three markets.</p></div>
        <div><span className="footer-heading">Navigate</span><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/team">Team</Link><Link href="/contact">Contact</Link></div>
        <div><span className="footer-heading">Offices</span><span>Albuquerque / USA</span><span>Alexandria / EGY</span><span>Riyadh / KSA</span></div>
        <div><span className="footer-heading">Reach us</span><a href="mailto:info@orcaventures.com"><Mail size={14} /> info@orcaventures.com</a><a href="/contact"><Globe2 size={14} /> Office locations</a></div>
      </div>
      <div className="page-wrap site-footer__bottom"><span>© 2026 Orca Ventures</span><span>Privacy / Terms</span><span>Built for the field.</span></div>
    </footer>
  );
}

function HomePage({ onPlay }: { onPlay: () => void }) {
  return <><Hero onPlay={onPlay} /><ProgressRail current="01" /><IntroSection /><DivisionsSection /><LocationsSection /><WorkSection /><Footer /></>;
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); };
  return <main className="contact-page page-wrap"><div className="contact-page__intro"><FieldLabel>Contact / Start here</FieldLabel><h1>Tell us what<br /><em>you’re moving.</em></h1><p>Construction, steel, trading, real estate, or a brief still taking shape — send the first coordinates and the right team will get back to you.</p></div><form className="contact-form" onSubmit={handleSubmit}><label>Name<input required name="name" placeholder="Your name" /></label><label>Work email<input required type="email" name="email" placeholder="you@company.com" /></label><label>What are you working on?<select name="discipline" defaultValue=""><option value="" disabled>Select a division</option><option>Construction & maintenance</option><option>Light gauge steel</option><option>Trade & agency</option><option>Real estate</option></select></label><label>Brief<textarea required name="message" rows={5} placeholder="A little context goes a long way." /></label><button type="submit" className="form-submit">{sent ? <><Check size={16} /> Message noted</> : <>Send the brief <ArrowUpRight size={16} /></>}</button>{sent && <p className="form-success">Thanks — your message is staged for the team.</p>}</form></main>;
}

function DetailPage({ data, path }: { data: typeof pageData[string]; path: string }) {
  const isTeam = path === "/team";
  const [selectedTeamMember, setSelectedTeamMember] = useState(0);
  const selected = teamMembers[selectedTeamMember];
  return <main className="detail-page"><section className="detail-hero"><div className="detail-hero__media" style={{ backgroundImage: `url(${data.image})` }}><div className="detail-hero__veil" /></div><div className="page-wrap detail-hero__content"><FieldLabel light>{data.eyebrow}</FieldLabel><h1>{data.title}</h1><p>{data.intro}</p></div><div className="detail-hero__stat"><strong>{data.stat}</strong><span>{data.statLabel}</span></div></section><section className="detail-body page-wrap">{isTeam ? <div className="team-layout"><div className="team-feature"><div className="team-feature__image"><img src={selected.image} alt={`${selected.name}, ${selected.role}`} /></div><div className="team-feature__meta"><FieldLabel>{selected.number} / Selected profile</FieldLabel><h3>{selected.name}</h3><p>{selected.role}</p></div></div><div className="team-grid">{teamMembers.map((person, index) => <button className={`team-row ${selectedTeamMember === index ? "is-selected" : ""}`} key={person.name} onClick={() => setSelectedTeamMember(index)} aria-pressed={selectedTeamMember === index}><span>{person.number}</span><div><strong>{person.name}</strong><small>{person.role}</small></div><ArrowUpRight size={18} /></button>)}</div></div> : path === "/services" ? <div className="detail-division-list">{divisions.map((item) => <Link href={item.href} key={item.number}><span>{item.number}</span><div><small>{item.kicker}</small><strong>{item.title}</strong></div><ArrowUpRight size={18} /></Link>)}</div> : <div className="detail-copy-grid">{data.sections.map((section) => <article key={section.heading}><FieldLabel>{section.heading}</FieldLabel><p>{section.body}</p></article>)}</div>}<div className="detail-next"><span>Next chapter</span><ArrowLink href={path === "/about" ? "/services" : "/contact"}>{path === "/about" ? "Explore the divisions" : "Start a conversation"}</ArrowLink></div></section></main>;
}

export default function Home() {
  const [location] = useLocation();
  const [videoOpen, setVideoOpen] = useState(false);
  const route = useMemo(() => location.replace(/\/$/, "") || "/", [location]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [route]);
  const isHome = route === "/";
  const isContact = route === "/contact";
  const activePath = route === "/construction" || route === "/steel" || route === "/trade" || route === "/realestate" ? "/services" : route;
  return <div className="site-frame"><Header activePath={activePath} lightPage={isContact} />{isHome ? <HomePage onPlay={() => setVideoOpen(true)} /> : isContact ? <ContactPage /> : <DetailPage path={route} data={pageData[route] || pageData["/about"]} />} {videoOpen && <div className="video-modal" role="dialog" aria-modal="true" aria-label="Field note video"><button onClick={() => setVideoOpen(false)} className="video-modal__close" aria-label="Close video"><X size={22} /></button><div className="video-modal__frame"><video controls autoPlay poster={ASSETS.hero}><source src="https://cdn.coverr.co/videos/coverr-aerial-view-of-a-construction-site-1573/1080p.mp4" type="video/mp4" /></video><div className="video-modal__caption"><FieldLabel light>Field note / 01</FieldLabel><p>Every brief starts with understanding the terrain.</p></div></div></div>}</div>;
}
