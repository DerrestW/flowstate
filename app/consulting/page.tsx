import Link from "next/link";
import type { Metadata } from "next";
import { SiteNav, SiteFooter, EventInquiryForm, Needs } from "@/components/shared";

export const metadata: Metadata = {
  title: "Waterfront & Activation Consulting — City Activations",
  description: "Feasibility studies, conversation reports, and operations, safety and revenue plans for lakes, waterfronts and public spaces.",
};

const INK = "#0F1B2D", BODY = "#4A5767", SUB = "#5B6878", ACCENT = "#1D6FE0", LINE = "#E3E8EE", SOFT = "#F4F6F8";
const WRAP: React.CSSProperties = { maxWidth: 1280, margin: "0 auto", padding: "clamp(56px,8vw,104px) clamp(20px,4vw,40px)", boxSizing: "border-box" };
const EYEBROW: React.CSSProperties = { fontSize: 14, fontWeight: 700, color: ACCENT };
const H2: React.CSSProperties = { margin: "10px 0 0", fontWeight: 800, fontSize: "clamp(30px,4vw,48px)", lineHeight: 1.1, letterSpacing: "-0.03em", color: INK };

const SERVICES = [
  ["Feasibility studies", "What a site can support, what it would take to open, and how it could pay for itself."],
  ["Operations reviews", "An outside look at staffing, layout, guest flow and day-of procedures."],
  ["Activity & rental planning", "Which activities fit, how rentals and concessions run, and the equipment, staff and permits involved."],
  ["Revenue & pricing", "Ticketing, rental, concession and sponsorship models, benchmarked against comparable sites."],
  ["Safety & event operations", "Capacity, crowd flow, vendor coordination and emergency procedures."],
  ["Conversation reports", "What residents, visitors and media are saying, so your launch plan reflects real sentiment."],
  ["DMO & destination marketing", "Visitor campaigns, paid media and content for DMOs and tourism bureaus."],
  ["Community outreach", "Resident engagement, launch campaigns and partner outreach for the first season."],
];

const COVERS = [
  { kind: "Feasibility study", title: "Lakefront Activation", prepared: "Prepared for a municipal parks department", h: "Lakefront activation", d: "Rentals, events and concessions on a municipal lake.", href: "/consulting/sample-feasibility-study" },
  { kind: "Feasibility study", title: "Downtown Street Event", prepared: "Prepared for a downtown district", h: "Street closure events", d: "Routing, permits, capacity and sponsor revenue.", href: null },
  { kind: "Operations plan", title: "Park Concessions & Rentals", prepared: "Prepared for a parks and recreation department", h: "Park operations", d: "Staffing, pricing and safety for a rental program.", href: null },
];

const STEPS = [
  ["Assess", "Site visit, current use, permits and constraints."],
  ["Listen", "Interviews with staff, residents and user groups."],
  ["Benchmark", "Comparable sites, programs and pricing."],
  ["Recommend", "A written, costed plan presented to your team."],
  ["Launch", "Optional first-season support and review."],
];

const REPORT = [
  ["Themes and sentiment", "What people talk about most, and how they feel about it."],
  ["Sensitivities to plan around", "Concerns like noise, parking, access, cost or past events."],
  ["Audiences and local voices", "Who drives the conversation and where it happens."],
  ["Go-to-market recommendations", "Messaging, timing and channels for your launch."],
];

const EXPERIENCE = [
  { img: "/email/slide-aerial.jpg", alt: "The Urban Slide on a closed downtown street", place: "City of Hampton, Virginia", t: "The Urban Slide", d: "A permitted downtown street closure, built and operated by our crew." },
  { img: "/events/lake-austin-lights/hero.jpg", alt: "Boats cruising through a tunnel of holiday lights", place: "Austin, Texas", t: "Lake Austin Lights", d: "A holiday light cruise run from the water on Lake Austin." },
  { img: "/img-light-show.png", alt: "A lakeside venue lit for the holidays", place: "Austin, Texas", t: "Donut boats and light show at Mozart's", d: "Day-to-day waterfront rentals and a seasonal light show." },
];

function Cover({ c }: { c: typeof COVERS[number] }) {
  return (
    <div style={{ background: "#fff", borderRadius: 10, padding: 28, aspectRatio: "8.5 / 11", display: "flex", flexDirection: "column", boxShadow: "0 1px 2px rgba(15,27,45,.06),0 18px 40px rgba(15,27,45,.12)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: SUB }}><span>Sample report</span><span>City Activations</span></div>
      <div style={{ marginTop: "auto", fontSize: 13, fontWeight: 700, color: ACCENT }}>{c.kind}</div>
      <div style={{ marginTop: 8, fontWeight: 800, fontSize: 26, lineHeight: 1.1, letterSpacing: "-0.02em", color: INK }}>{c.title}</div>
      <div style={{ marginTop: 18, height: 1, background: LINE }} />
      <div style={{ marginTop: 12, fontSize: 12, color: SUB }}>{c.prepared}</div>
    </div>
  );
}

export default function ConsultingPage() {
  return (
    <div style={{ fontFamily: "'Manrope',sans-serif", color: INK, background: "#fff", lineHeight: 1.6 }}>
      <style>{`
        .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
        .g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
        .g5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
        .g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
        .gh{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:48px;align-items:end}
        .gr{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:48px;align-items:center}
        .ph img{transition:transform .6s ease}.ph:hover img{transform:scale(1.04)}
        @media (max-width:1000px){.g4{grid-template-columns:repeat(2,minmax(0,1fr))}.gr{grid-template-columns:minmax(0,1fr)}.g5{grid-template-columns:repeat(3,minmax(0,1fr))}}
        @media (max-width:760px){.g4,.g2,.g3,.gh{grid-template-columns:minmax(0,1fr)}.gh{gap:28px}.g5{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media (max-width:420px){.g5{grid-template-columns:minmax(0,1fr)}}
        @media (prefers-reduced-motion:reduce){.ph img{transition:none}}
      `}</style>
      <SiteNav />

      {/* HEADER */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(104px,10vw,128px) clamp(20px,4vw,40px) clamp(32px,4vw,48px)", boxSizing: "border-box" }}>
        <div className="gh">
          <div>
            <div style={EYEBROW}>Waterfront &amp; Activation Consulting</div>
            <h1 style={{ margin: "12px 0 0", fontWeight: 800, fontSize: "clamp(36px,6vw,72px)", lineHeight: 1.04, letterSpacing: "-0.035em", color: INK }}>Plans built by people who run the events.</h1>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: "clamp(16px,1.5vw,19px)", color: BODY }}>We help cities and parks departments turn lakes, waterfronts and public spaces into safe, well-run destinations that earn revenue.</p>
            <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="#consult" style={{ background: INK, color: "#fff", padding: "15px 24px", borderRadius: 999, fontWeight: 700 }}>Request a consultation</Link>
              <Link href="/consulting/sample-feasibility-study" style={{ color: INK, padding: "14px 24px", borderRadius: 999, border: "1px solid #C9D2DC", fontWeight: 700 }}>Read a sample study</Link>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(10px,2vw,24px)", boxSizing: "border-box" }}>
        <div style={{ borderRadius: "clamp(16px,2vw,24px)", overflow: "hidden" }}><img src="/img-donut-boat-hut.png" alt="A donut boat and paddleboard rental station on Lake Austin" fetchPriority="high" style={{ width: "100%", aspectRatio: "21 / 9", minHeight: 300, objectFit: "cover", display: "block" }} /></div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px clamp(20px,4vw,40px) 0", boxSizing: "border-box" }}>
        <div className="g3" style={{ gap: 16 }}>
          {[["Who we work with", "Cities, parks departments, DMOs, waterfront venues and downtown districts"], ["What you get", "A written report and a presentation to your team"], ["Background", "A new service, backed by years of running public events and waterfront rentals"]].map(([k, v]) => (
            <div key={k} style={{ borderTop: `1px solid ${LINE}`, paddingTop: 16 }}><div style={{ fontSize: 13, fontWeight: 600, color: SUB }}>{k}</div><div style={{ marginTop: 4, fontWeight: 600 }}>{v}</div></div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section style={WRAP}>
        <div style={EYEBROW}>Services</div>
        <h2 style={{ ...H2, maxWidth: 760 }}>What we help with.</h2>
        <p style={{ margin: "12px 0 0", color: BODY, maxWidth: 620 }}>Water is where we started. The same work applies to parks, plazas, streets and festival grounds.</p>
        <div className="g4" style={{ marginTop: 36 }}>
          {SERVICES.map(([t, d], i) => (
            <div key={t} style={{ border: `1px solid ${LINE}`, borderRadius: 18, padding: 26 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: ACCENT }}>{String(i + 1).padStart(2, "0")}</div>
              <h3 style={{ margin: "10px 0 0", fontSize: 20, fontWeight: 700, color: INK }}>{t}</h3>
              <p style={{ margin: "8px 0 0", color: BODY, fontSize: 15 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" style={{ background: INK, color: "#fff" }}>
        <div style={WRAP}>
          <div className="gr">
            <div>
              <div style={{ ...EYEBROW, color: "#7DB3FF" }}>Research &amp; insights</div>
              <h2 style={{ ...H2, color: "#fff" }}>Know what people are saying before you launch.</h2>
              <p style={{ margin: "16px 0 0", color: "#C3CDDA", fontSize: 17, maxWidth: 560 }}>Our conversation reports look at what residents, visitors and media already say about your site, your event or your city. Your go-to-market plan then reflects real sentiment, and the sensitive topics are known before opening day.</p>
              <div className="g2" style={{ marginTop: 28 }}>
                <div style={{ background: "#16263D", border: "1px solid #2A3B54", borderRadius: 16, padding: 22 }}><h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#fff" }}>Earned conversation</h3><p style={{ margin: "6px 0 0", color: "#B8C3D1", fontSize: 15 }}>News coverage, public social posts, reviews, forums and community groups.</p></div>
                <div style={{ background: "#16263D", border: "1px solid #2A3B54", borderRadius: 16, padding: 22 }}><h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#fff" }}>Owned conversation</h3><p style={{ margin: "6px 0 0", color: "#B8C3D1", fontSize: 15 }}>Comments, replies, messages and survey responses on your own channels.</p></div>
              </div>
            </div>
            <div style={{ background: "#fff", color: INK, borderRadius: 14, padding: "clamp(22px,3vw,32px)", boxShadow: "0 30px 60px rgba(0,0,0,.35)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: SUB }}><span>Conversation report</span><span>City Activations</span></div>
              <div style={{ marginTop: 18, fontWeight: 800, fontSize: 24, lineHeight: 1.15, letterSpacing: "-0.02em" }}>What the report covers</div>
              <div style={{ marginTop: 14 }}>
                {REPORT.map(([t, d], i) => (
                  <div key={t} style={{ display: "flex", gap: 12, padding: "12px 0", borderTop: `1px solid ${LINE}`, borderBottom: i === REPORT.length - 1 ? `1px solid ${LINE}` : undefined }}>
                    <span style={{ fontWeight: 800, color: ACCENT, width: 22, flex: "0 0 22px" }}>{String(i + 1).padStart(2, "0")}</span>
                    <span><strong>{t}</strong><br /><span style={{ color: BODY, fontSize: 15 }}>{d}</span></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXAMPLE STUDIES */}
      <section style={{ background: SOFT }}>
        <div style={WRAP}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
            <div><div style={EYEBROW}>Example studies</div><h2 style={H2}>See what you get.</h2></div>
            <p style={{ margin: 0, maxWidth: 440, color: BODY }}>Written for hypothetical sites, so you can see the structure and depth of our reports before you engage us.</p>
          </div>
          <div className="g3" style={{ marginTop: 40, gap: "32px 24px" }}>
            {COVERS.map(c => {
              const meta = (<>
                <h3 style={{ margin: "18px 0 0", fontSize: 19, fontWeight: 700, color: INK }}>{c.h}</h3>
                <p style={{ margin: "4px 0 0", color: BODY, fontSize: 15 }}>{c.d}</p>
                <div style={{ marginTop: 10, fontWeight: 700, fontSize: 15, color: c.href ? ACCENT : SUB }}>{c.href ? "Read the sample →" : "Coming soon"}</div>
              </>);
              return c.href
                ? <Link key={c.title} href={c.href} style={{ color: INK }}><Cover c={c} />{meta}</Link>
                : <div key={c.title}><Cover c={c} />{meta}</div>;
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ ...WRAP, paddingBottom: 0 }}>
        <div style={EYEBROW}>How it works</div>
        <h2 style={H2}>Five steps to opening day.</h2>
        <div className="g5" style={{ marginTop: 36 }}>
          {STEPS.map(([t, d], i) => (
            <div key={t} style={{ background: SOFT, borderRadius: 18, padding: 22 }}>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: INK, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>{i + 1}</div>
              <h3 style={{ margin: "14px 0 0", fontSize: 18, fontWeight: 700, color: INK }}>{t}</h3>
              <p style={{ margin: "6px 0 0", color: BODY, fontSize: 14 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section style={WRAP}>
        <div style={EYEBROW}>Operating experience</div>
        <h2 style={H2}>We&apos;ve run it ourselves.</h2>
        <div className="g3" style={{ marginTop: 36, gap: "28px 24px" }}>
          {EXPERIENCE.map(e => (
            <div key={e.t} className="ph">
              <div style={{ borderRadius: 18, overflow: "hidden" }}><img src={e.img} alt={e.alt} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} /></div>
              <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700, color: SUB }}>{e.place}</div>
              <h3 style={{ margin: "4px 0 0", fontSize: 20, fontWeight: 700, color: INK }}>{e.t}</h3>
              <p style={{ margin: "6px 0 0", color: BODY, fontSize: 15 }}>{e.d}</p>
              <div style={{ marginTop: 8 }}><Needs>your role and a verified result</Needs></div>
            </div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section id="consult" style={{ background: SOFT }}>
        <div style={{ ...WRAP, display: "flex", flexWrap: "wrap", gap: "40px 56px" }}>
          <div style={{ flex: "1 1 340px", minWidth: 0 }}>
            <div style={EYEBROW}>Request a consultation</div>
            <h2 style={H2}>Let&apos;s plan your site.</h2>
            <p style={{ margin: "14px 0 0", color: BODY, fontSize: 17, maxWidth: 420 }}>Tell us about the space and what you want it to become.</p>
          </div>
          <div style={{ flex: "1 1 480px", minWidth: 0, background: "#fff", border: `1px solid ${LINE}`, borderRadius: 20, padding: "clamp(20px,3vw,32px)" }}>
            <EventInquiryForm defaultExperience="Consulting" showInterests />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
