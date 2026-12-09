/**
 * Parent brand homepage — mckisolutions.com
 */
import Image from "next/image";
import dynamic from "next/dynamic";
import { readDoc, listDocs } from "@mcki/content";
import { brand, promise } from "@mcki/brand/tokens";
import { Section, Card, Nav, Button, FadeIn } from "@mcki/ui";

// EmailCapture is a client component with a form + state. Lazy-load it so the
// initial document is pure static HTML and nothing hydrates before the user
// scrolls or interacts. Big TBT win on mobile.
const EmailCapture = dynamic(
  () => import("@mcki/ui").then((m) => ({ default: m.EmailCapture })),
  {
    ssr: true,
    loading: () => (
      <div className="w-full max-w-md h-[60px] rounded-full bg-white/5 border border-white/10" aria-hidden />
    ),
  }
);

export default function Home() {
  const doc = readDoc("web", "home");
  const d = (doc?.data ?? {}) as any;

  // Education Content
  const eduDoc = readDoc("education", "index");
  const edu = (eduDoc?.data ?? {}) as any;
  const eduServices = edu.services ?? [];

  // AI Content
  const aiDoc = readDoc("ai", "index");
  const ai = (aiDoc?.data ?? {}) as any;
  const aiBuilds = ai.builds ?? [];

  // Real proof case studies — content/proof/*.md
  const proof = listDocs<any>("proof");

  // Live Event Content
  const events = listDocs<any>("live/events");
  const nextEvent = events.find(e => e.data.status === "live") || events[0];

  return (
    <main className="relative selection:bg-ai/30 selection:text-white bg-ink">
      <Nav currentApp="web" />

      {/* Decorative glow — desktop only. On mobile the blur layers cost compositor time for no benefit. */}
      <div
        className="hidden md:block fixed inset-0 pointer-events-none z-[-1] bg-ink"
        aria-hidden
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-ai/5 rounded-full blur-[150px] opacity-50 mix-blend-screen"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-education/10 rounded-full blur-[150px] opacity-30 mix-blend-screen"></div>
      </div>

      {/* HERO SECTION */}
      <Section className="pt-32 pb-20 md:pt-48 md:pb-32 text-center">
        <FadeIn delay={0.1}>
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-ai"></span>
            <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-white/80">
              {brand.name} · Birmingham, UK
            </span>
          </div>

          <h1 className="font-display font-medium text-[clamp(48px,8vw,96px)] leading-[1.05] tracking-tight mb-6 text-white max-w-[1000px] mx-auto">
            We get students in.<br/>
            <span className="italic text-white/50 font-light">and</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-ai via-[#FFF0B3] to-ai">we build AI that works.</span>
          </h1>

          {/* The two-door signal: UK admissions, international admissions, and AI agents — all visible */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 text-[11px] md:text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-educationLight/40 bg-educationLight/5 text-educationLight">
              UK universities
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-educationLight/40 bg-educationLight/5 text-educationLight">
              International admissions
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ai/40 bg-ai/5 text-ai">
              AI agents
            </span>
          </div>

          <p className="font-sans text-[18px] md:text-[22px] font-light text-white/75 max-w-[640px] mx-auto leading-relaxed mb-12">
            One brand, two divisions. Education for families applying in the UK and overseas. AI for businesses that need agents that ship.
            <strong className="text-white font-normal block mt-3">Pick a door. First call is on us.</strong>
          </p>
          
          <div className="flex justify-center items-center">
            <EmailCapture source="hero-homepage" ctaText="Book a call" accentClass="bg-white text-ink" />
          </div>

          {/* Two direct money paths, no clicks wasted */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-3 text-sm">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdNFxP-u1iTBusHyp87BO9hoqeupNQkunyXD-ky1Jn0aJe41A/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-white/70 hover:text-ai transition-colors"
            >
              <span className="font-mono text-[10px] tracking-widest uppercase text-educationLight group-hover:text-ai transition-colors">Students</span>
              <span className="underline decoration-white/20 group-hover:decoration-ai underline-offset-4">Reserve an AI Workshop seat</span>
              <span aria-hidden>→</span>
            </a>
            <span className="hidden sm:inline text-white/20" aria-hidden>|</span>
            <a
              href="mailto:info@mckisolutions.com?subject=AI%20project%20enquiry&body=Hi%20MCKI%2C%0D%0A%0D%0ATell%20us%20about%20your%20business%20and%20what%20you%27d%20like%20an%20agent%20to%20do%3A%0D%0A%0D%0A"
              className="group inline-flex items-center gap-2 text-white/70 hover:text-ai transition-colors"
            >
              <span className="font-mono text-[10px] tracking-widest uppercase text-ai">Businesses</span>
              <span className="underline decoration-white/20 group-hover:decoration-ai underline-offset-4">Start an AI project</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </FadeIn>
      </Section>

      {/* CREDIBILITY STRIP — static grid, no infinite animation (marquee kept the main thread busy forever) */}
      <div className="w-full border-y border-white/10 bg-[#0A1628] py-10 md:py-12">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center font-mono text-[10px] md:text-[11px] font-semibold tracking-[0.3em] uppercase text-educationLight mb-6 md:mb-8">
            The institutions we prepare students for
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-12 gap-y-3 font-serif text-lg md:text-2xl font-bold tracking-[0.14em] uppercase text-white/85">
            {["Oxford", "Harvard", "LSE", "Stanford", "MIT", "Cambridge"].map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* PROMISE STRIP — AI pillar guarantee */}
      <section className="relative z-10 border-y border-white/15 bg-[#0F2240] shadow-xl backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-6 py-14 md:py-20">
          <FadeIn delay={0.2}>
            <p className="text-center font-mono text-[10px] md:text-[11px] font-semibold tracking-[0.3em] uppercase text-ai mb-3">
              The AI promise
            </p>
            <h2 className="text-center font-display text-2xl md:text-3xl text-white/90 font-medium mb-12 max-w-2xl mx-auto leading-snug text-balance">
              Every agent we ship is held to the same three numbers.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5">
              {(promise as readonly { label: string; value: string; note?: string }[]).map((p) => (
                <div
                  key={p.label}
                  className="group relative text-center p-8 md:p-10 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-ai/50 hover:bg-white/[0.05] transition-all duration-500 cursor-default overflow-hidden"
                >
                  <div className="absolute -top-16 -right-16 w-56 h-56 bg-ai/10 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" aria-hidden />
                  <div className="relative z-10">
                    <div className="font-display font-extrabold text-6xl md:text-7xl text-white mb-3 transition-all duration-500 group-hover:text-ai group-hover:scale-105 drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]">
                      {p.value}
                    </div>
                    <div className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-white/90 mb-3">
                      {p.label}
                    </div>
                    {p.note && (
                      <p className="text-sm text-white/60 leading-relaxed max-w-[20ch] mx-auto">
                        {p.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* EDUCATION DIVISION */}
      <Section className="py-24 md:py-40 relative" id="education">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-education/20 rounded-full blur-[150px] pointer-events-none -translate-y-1/2"></div>
        
        <FadeIn delay={0.2}>
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start relative z-10">
            <div className="lg:w-1/3 sticky top-32">
              <p className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-blue-300 mb-4">Division 01</p>
              <h2 className="font-display font-medium text-[clamp(40px,5vw,64px)] text-white mb-6 leading-tight">The Education Side.</h2>
              <p className="font-sans text-lg text-white/85 leading-relaxed mb-8">
                We've been doing this a long time. We sit down with students and their parents, we tell them where they really stand, and we build the application that gets them in. Oxbridge, Russell Group, US and international. Honest advice. No shortcuts.
              </p>
              
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8 border border-white/10 shadow-2xl">
                <Image
                  src="/images/education_campus.jpg"
                  alt="A university campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover opacity-80"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <Button
                  href="mailto:info@mckisolutions.com?subject=University%20admissions%20enquiry&body=Hi%20MCKI%2C%0D%0A%0D%0APlease%20share%20a%20few%20lines%20about%20the%20student%20and%20what%20they%27re%20applying%20for%3A%0D%0A%0D%0A"
                  external
                  accent="bg-educationLight"
                  className="shadow-[0_0_30px_rgba(127,179,255,0.3)] text-ink font-bold"
                >
                  Book an admissions call →
                </Button>
                <a href="/education" className="text-sm text-white/60 hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-colors">
                  Or see how we work
                </a>
              </div>
            </div>
            
            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {eduServices.map((s: any, i: number) => (
                <div key={i} className={i % 2 === 1 ? "sm:mt-12" : ""}>
                  <Card title={s.title} tagline={s.desc} accentClass="bg-education" />
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* AI DIVISION */}
      <Section className="py-24 md:py-40 relative border-t border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent" id="ai">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-ai/10 rounded-full blur-[150px] pointer-events-none -translate-y-1/2"></div>
        
        <FadeIn delay={0.2}>
          <div className="flex flex-col lg:flex-row-reverse gap-16 lg:gap-24 items-start relative z-10">
            <div className="lg:w-1/3 sticky top-32">
              <p className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-ai mb-4">Division 02</p>
              <h2 className="font-display font-medium text-[clamp(40px,5vw,64px)] text-white mb-6 leading-tight">The AI Side.</h2>
              <p className="font-sans text-lg text-white/85 leading-relaxed mb-8">
                We build the AI agents that do the work your team can't get to. Inbox triage, sales qualification, research, operations. Shipped in weeks, not quarters. Priced in outcomes, not hours.
              </p>
              
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8 border border-white/10 shadow-2xl">
                <Image
                  src="/images/ai_nodes.jpg"
                  alt="An abstract agentic AI network"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover opacity-80"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <Button
                  href="mailto:info@mckisolutions.com?subject=AI%20project%20enquiry&body=Hi%20MCKI%2C%0D%0A%0D%0ATell%20us%20about%20your%20business%20and%20what%20you%27d%20like%20an%20agent%20to%20do%3A%0D%0A%0D%0A"
                  external
                  accent="bg-ai"
                  className="shadow-[0_0_30px_rgba(255,215,0,0.3)]"
                >
                  Start a project →
                </Button>
                <a href="/ai" className="text-sm text-white/60 hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-colors">
                  Or see what we build
                </a>
              </div>
            </div>
            
            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {aiBuilds.map((s: any, i: number) => (
                <div key={i} className={i % 2 === 0 ? "sm:mt-12" : ""}>
                  <Card title={s.title} tagline={s.desc} accentClass="bg-ai" />
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* THE FIRM / PHILOSOPHY */}
      <Section className="py-24 md:py-40 relative border-t border-white/5 bg-ink" id="firm">
        <FadeIn delay={0.2}>
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.05)] border border-white/10">
                <Image
                  src="/images/firm_boardroom.jpg"
                  alt="The MCKI Firm boardroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover opacity-80"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <p className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-blue-300 mb-4">The Firm</p>
              <h2 className="font-display font-medium text-[clamp(40px,5vw,56px)] text-white mb-8 leading-tight">{d.philosophy?.title || "How we work."}</h2>
              <p className="font-sans text-xl text-white/85 leading-relaxed mb-10">
                {d.philosophy?.body}
              </p>
              <div className="flex gap-4">
                <Button href="#education" accent="bg-education">Explore Education</Button>
                <Button href="#ai" accent="bg-ai">Explore AI Studio</Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* PROOF — real case studies from content/proof/*.md */}
      {proof.length > 0 && (
        <Section className="py-24 md:py-32 relative border-t border-white/15 bg-[#061021] shadow-2xl" id="success">
          <FadeIn delay={0.2}>
            <div className="text-center mb-14">
              <p className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-ai mb-4">The proof</p>
              <h2 className="font-display font-bold text-[clamp(36px,4.5vw,56px)] text-white leading-tight">
                Agents already in production.
              </h2>
              <p className="font-sans text-lg text-white/70 max-w-2xl mx-auto mt-4">
                Three live builds, three sectors. Read the case study to see what we built and what it changed.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {proof.map((p) => {
                const pd = p.data as any;
                return (
                  <a
                    key={p.slug}
                    href={`/ai/proof/${p.slug}`}
                    className="group flex flex-col p-7 md:p-8 rounded-3xl bg-[#0D1E36] border-2 border-white/20 hover:border-ai/50 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:-translate-y-1"
                  >
                    {pd.sector && (
                      <p className="font-mono text-[10px] tracking-widest uppercase text-educationLight mb-4">
                        {pd.sector}
                      </p>
                    )}
                    <h3 className="font-display text-2xl font-semibold text-white mb-3 group-hover:text-ai transition-colors">
                      {pd.client}
                    </h3>
                    <p className="text-[15px] text-white/70 leading-relaxed mb-6 flex-grow">
                      {pd.build}
                    </p>
                    <span className="inline-flex items-center gap-2 text-ai font-semibold text-sm group-hover:gap-3 transition-all">
                      Read the case study <span aria-hidden>→</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </FadeIn>
        </Section>
      )}

      {/* LIVE EVENT BANNER */}
      {nextEvent && (
        <Section className="py-24" id="live">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0d1b2a] p-10 md:p-20 group text-center">
            {/* Background luxury gradient */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-ai/10 via-transparent to-education/10 opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>
            
            <FadeIn delay={0.2}>
              <div className="relative z-10 max-w-[800px] mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 mb-8">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase">Upcoming Live Event</span>
                </div>
                
                <h2 className="font-display font-medium text-[clamp(32px,5vw,56px)] text-white mb-6 leading-tight">
                  {nextEvent.data.title}
                </h2>
                
                <p className="font-sans text-lg md:text-xl text-white/60 leading-relaxed mb-10">
                  Watch advanced AI systems get built in real-time, custom-tailored around a real business chosen directly from the audience. Step into the future of corporate efficiency.
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12">
                  <div className="flex flex-col items-center">
                    <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-white/40 mb-2">Date</span>
                    <span className="font-sans text-white/90">{nextEvent.data.date instanceof Date ? nextEvent.data.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : String(nextEvent.data.date)}</span>
                  </div>
                  <div className="hidden sm:block w-px h-8 bg-white/10"></div>
                  <div className="flex flex-col items-center">
                    <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-white/40 mb-2">Location</span>
                    <span className="font-sans text-white/90">{nextEvent.data.venue}</span>
                  </div>
                </div>
                
                <div className="flex justify-center items-center">
                  <EmailCapture source="live-event-banner" ctaText="Claim Your Exclusive Spot" accentClass="bg-white text-ink" />
                </div>
              </div>
            </FadeIn>
          </div>
        </Section>
      )}

      {/* FOOTER */}
      <footer className="py-16 border-t border-white/5 bg-ink">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display font-bold text-2xl tracking-tight text-white">
              <span className="text-ai">MCKI</span><span className="font-sans text-sm font-light tracking-[0.2em] text-white/50 uppercase ml-2">Solutions</span>
            </span>
            <p className="font-sans text-[13px] text-white/40">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10 font-sans text-[13px] text-white/60">
            <span className="hover:text-white transition-colors">{brand.address}</span>
            <span className="hover:text-white transition-colors">{brand.email}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
