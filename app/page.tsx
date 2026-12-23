import Link from "next/link";
import { SiteNav, SiteFooter, EventInquiryForm, Needs } from "@/components/shared";

const INK = "#0F1B2D", BODY = "#4A5767", SUB = "#5B6878", ACCENT = "#1D6FE0", LINE = "#E3E8EE", SOFT = "#F4F6F8";

const WRAP: React.CSSProperties = { maxWidth: 1280, margin: "0 auto", padding: "clamp(56px,8vw,104px) clamp(20px,4vw,40px)", boxSizing: "border-box" };
const EYEBROW: React.CSSProperties = { fontSize: 14, fontWeight: 700, color: ACCENT };
const H2: React.CSSProperties = { margin: "10px 0 0", fontWeight: 800, fontSize: "clamp(30px,4vw,48px)", lineHeight: 1.1, letterSpacing: "-0.03em", color: INK };
const CARD: React.CSSProperties = { background: "#fff", borderRadius: 18, padding: 26, border: `1px solid ${LINE}` };

const SERVE = [
  { t: "City governments", d: "Signature events that bring residents and visitors downtown, with permitting and safety handled.", icon: "M12 28V17l8-5 8 5v11M17 28v-6h6v6" },
  { t: "Parks & recreation", d: "Lake and park programs, rentals and concessions that earn revenue and stay safe.", icon: "M20 11l-6 9h4l-5 7h14l-5-7h4z M20 27v3" },
  { t: "DMOs & tourism bureaus", d: "Destination campaigns and signature events that fill hotel rooms and put your city on the map.", icon: "M14 18a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M20 24v6M15 30h10" },
  { t: "Downtown districts", d: "Street activations that drive foot traffic to local businesses on the days it matters.", icon: "M11 29h18M13 29V16h5v13M22 29V12h5v17" },
];

const OUTCOMES = [
  { t: "More people downtown", d: "Events built to draw residents and visitors to the places you want to grow." },
  { t: "Lower cost to the city", d: "Ticket and sponsor revenue models that can offset or cover production costs." },
  { t: "Safety handled", d: "Permits, traffic control, insurance and an event safety plan with every engagement." },
  { t: "A report you can share", d: "Attendance, sales and feedback in a post-event report for your stakeholders." },
];

const CASES = [
  { img: "/email/slide-aerial.jpg", alt: "The Urban Slide on a closed downtown street in Hampton", place: "City of Hampton, Virginia", t: "A street waterslide downtown", d: "A permitted downtown street closure, built, staffed and operated by our crew." },
  { img: "/events/lake-austin-lights/hero.jpg", alt: "Boats cruising through a tunnel of holiday lights", place: "Austin, Texas", t: "Lake Austin Lights", d: "A holiday light cruise on Lake Austin, run from the water." },
  { img: "/img-color-run-1.png", alt: "Thousands of runners at a color run start line", place: "Houston, Texas", t: "Graffiti Run", d: "A large-format color run, from start-line logistics to the finish." },
];

const STEPS = [
  { t: "Plan", d: "Goals, site, dates and budget in a written scope." },
  { t: "Permit", d: "Permits, insurance, traffic control and safety plan." },
  { t: "Produce", d: "Our crew builds, staffs and runs it." },
  { t: "Report", d: "Attendance, sales and feedback, delivered after." },
];

const PROCUREMENT = [
  ["Insurance", "NEEDS:general liability coverage amount; certificates on request"],
  ["Vendor paperwork", "NEEDS:state vendor ID and certifications; W-9 on request"],
  ["Safety", "a written event safety and emergency plan for every engagement"],
  ["Permitting", "street closures, traffic control and health permits coordinated"],
  ["References", "public-sector references on request"],
];

const FAQ: [string, string][] = [
  ["How is pricing structured?", "NEEDS:how you price (flat fee, revenue share, or city-funded with ticket and sponsor offsets)"],
  ["How far ahead should we book?", "NEEDS:typical lead time for a street event and for a consulting study"],
  ["Do you handle permits and street closures?", "Yes. We coordinate permits, traffic control and city departments as part of every event scope."],
  ["Do you work outside Texas?", "Yes. We have produced events outside Texas, including in Hampton, Virginia."],
  ["What does the post-event report include?", "Attendance, ticket and sponsor sales, incidents and attendee feedback, in a format you can share with council or your board."],
  ["Can you just do part of the work?", "Yes. Hire us for one piece, such as a feasibility study, ticketing or marketing, or for the whole program."],
];

function Check() {
  return <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style={{ flex: "0 0 20px", marginTop: 3 }}><circle cx="10" cy="10" r="10" fill="#E8F1FD" /><path d="M6 10.5l2.6 2.5L14 7.5" stroke={ACCENT} strokeWidth="2" fill="none" /></svg>;
}

export default function Home() {
  return (
    <div style={{ fontFamily: "'Manrope',sans-serif", color: INK, background: "#fff", lineHeight: 1.6 }}>
      <style>{`
        .g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
        .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
        .gp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
        .gf{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:20px}
        .gd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center}
        .ph img{transition:transform .6s ease}.ph:hover img{transform:scale(1.04)}
        .faq summary{list-style:none;cursor:pointer}.faq summary::-webkit-details-marker{display:none}
        .faq details[open] .pl{transform:rotate(45deg)}
        @media (max-width:1000px){.g4{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media (max-width:760px){.gd{grid-template-columns:minmax(0,1fr);gap:32px}}
        @media (max-width:700px){.g3,.gf{grid-template-columns:minmax(0,1fr)}.hov{background:linear-gradient(180deg,rgba(10,18,32,.15) 0%,rgba(10,18,32,.55) 40%,rgba(10,18,32,.92) 100%)!important}}
        @media (max-width:560px){.g4{grid-template-columns:minmax(0,1fr)}.gp{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media (prefers-reduced-motion:reduce){.ph img{transition:none}}
      `}</style>
      <SiteNav />

      {/* HERO */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px clamp(10px,2vw,24px) 0", boxSizing: "border-box" }}>
        <div style={{ position: "relative", borderRadius: "clamp(16px,2vw,24px)", overflow: "hidden", minHeight: "clamp(560px,62vw,640px)", display: "flex", alignItems: "flex-end", background: INK }}>
          <img src="/events/lake-austin-lights/hero.jpg" alt="Boats cruising through a tunnel of holiday lights at Lake Austin Lights" fetchPriority="high" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% center" }} />
          <div className="hov" style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(10,18,32,.88) 0%,rgba(10,18,32,.6) 45%,rgba(10,18,32,.1) 100%)" }} />
          <div style={{ position: "relative", padding: "clamp(24px,5vw,64px)", maxWidth: 720, color: "#fff" }}>
            <div style={{ display: "inline-flex", fontSize: 13, fontWeight: 600, padding: "7px 14px", borderRadius: 999, background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.25)" }}>Events · Waterfront programs · Consulting</div>
            <h1 style={{ margin: "18px 0 0", fontWeight: 800, fontSize: "clamp(36px,6vw,72px)", lineHeight: 1.04, letterSpacing: "-0.035em", color: "#fff" }}>We help cities turn public space into public life.</h1>
            <p style={{ margin: "16px 0 0", fontSize: "clamp(16px,1.5vw,19px)", color: "#DCE3EC", maxWidth: 560 }}>Signature events, waterfront programs and feasibility planning for city governments, parks departments and tourism partners. Permitted, insured and run by our own team.</p>
            <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="#contact" style={{ background: "#fff", color: INK, padding: "15px 24px", borderRadius: 999, fontWeight: 700 }}>Request a proposal</Link>
              <Link href="#capabilities" style={{ color: "#fff", padding: "14px 24px", borderRadius: 999, border: "1px solid rgba(255,255,255,.5)", fontWeight: 700 }}>For procurement teams</Link>
            </div>
          </div>
        </div>
      </div>

      {/* TRUSTED BY */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px clamp(20px,4vw,40px) 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 40px" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: SUB }}>Trusted by public-sector and community partners</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {[1, 2, 3, 4, 5].map(n => <Needs key={n}>client name/logo {n}</Needs>)}
        </div>
      </div>

      {/* WHO WE SERVE */}
      <section id="serve" style={{ background: SOFT, marginTop: "clamp(40px,5vw,64px)" }}>
        <div style={WRAP}>
          <div style={EYEBROW}>Who we serve</div>
          <h2 style={{ ...H2, maxWidth: 760 }}>One partner for the people responsible for public space.</h2>
          <div className="g4" style={{ marginTop: 36 }}>
            {SERVE.map(s => (
              <div key={s.t} style={CARD}>
                <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#E8F1FD" /><path d={s.icon} stroke={ACCENT} strokeWidth="2" fill="none" strokeLinejoin="round" /></svg>
                <h3 style={{ margin: "16px 0 0", fontSize: 19, fontWeight: 700, color: INK }}>{s.t}</h3>
                <p style={{ margin: "8px 0 0", color: BODY, fontSize: 15 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={WRAP}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
          <div><div style={EYEBROW}>What we do</div><h2 style={{ ...H2, maxWidth: 640 }}>From first idea to final report.</h2></div>
          <p style={{ margin: 0, maxWidth: 420, color: BODY }}>Hire us for one piece or the whole program. Every service is delivered by our own operations team.</p>
        </div>
        <div className="gf" style={{ marginTop: 36 }}>
          <Link href="/events" className="ph" style={{ color: INK }}>
            <div style={{ borderRadius: 18, overflow: "hidden" }}><img src="/img-urban-slide.png" alt="The Urban Slide on a closed overpass" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} /></div>
            <h3 style={{ margin: "16px 0 0", fontSize: 22, fontWeight: 700 }}>Event production</h3>
            <p style={{ margin: "6px 0 0", color: BODY }}>Street waterslides, runs, light shows and festivals, planned, permitted, staffed and operated end to end.</p>
          </Link>
          <Link href="/permanent" className="ph" style={{ color: INK }}>
            <div style={{ borderRadius: 18, overflow: "hidden" }}><img src="/img-donut-boat-hut.png" alt="A lakeside donut boat and paddleboard rental station" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }} /></div>
            <h3 style={{ margin: "16px 0 0", fontSize: 22, fontWeight: 700 }}>Waterfront operations</h3>
            <p style={{ margin: "6px 0 0", color: BODY }}>Donut boats, paddleboards and lake programming, run day to day.</p>
          </Link>
        </div>
        <div className="g3" style={{ marginTop: 20 }}>
          {[
            { href: "/consulting", tag: "New", tagColor: "#C2410C", t: "Consulting & feasibility", d: "Feasibility studies, conversation reports and operations, safety and revenue plans.", cta: "Explore consulting →" },
            { href: "https://townfetti.com", tag: "Our platform", tagColor: SUB, t: "Ticketing by Townfetti", d: "Timed entry, capacity limits and sponsor codes, with sales data you can share with council.", cta: "Visit Townfetti →" },
            { href: "#dmo", tag: "For DMOs", tagColor: SUB, t: "DMO & destination marketing", d: "Visitor campaigns, paid media, content and our own local audiences, for DMOs and the events they promote.", cta: "See DMO services →" },
          ].map(c => (
            <Link key={c.t} href={c.href} style={{ color: INK, border: `1px solid ${LINE}`, borderRadius: 18, padding: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: c.tagColor }}>{c.tag}</div>
              <h3 style={{ margin: "6px 0 0", fontSize: 20, fontWeight: 700 }}>{c.t}</h3>
              <p style={{ margin: "6px 0 0", color: BODY, fontSize: 15 }}>{c.d}</p>
              <div style={{ marginTop: 14, fontWeight: 700, color: ACCENT, fontSize: 15 }}>{c.cta}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* DMO */}
      <section id="dmo" style={{ background: SOFT }}>
        <div style={WRAP}>
          <div className="gd">
            <div style={{ borderRadius: 18, overflow: "hidden" }}><img src="/img-urban-slide-splash.png" alt="A rider splashing down The Urban Slide" loading="lazy" style={{ width: "100%", aspectRatio: "5 / 4", objectFit: "cover", display: "block" }} /></div>
            <div>
              <div style={EYEBROW}>For DMOs &amp; tourism bureaus</div>
              <h2 style={H2}>Give visitors a reason to come, and to stay the night.</h2>
              <p style={{ margin: "14px 0 0", color: BODY, fontSize: 17 }}>We plan destination campaigns around events people travel for, then promote them where visitors are already looking.</p>
              <div style={{ marginTop: 22 }}>
                {[["Signature events", " built to drive weekend trips and hotel stays"], ["Visitor campaigns:", " paid social, search and content in your feeder markets"], ["Creators and local audiences,", " including our own channels such as ThingsToDoInAustin.com"], ["Reporting", " on reach, ticket sales and visitor origin for your board"]].map(([b, r], i, arr) => (
                  <div key={b} style={{ display: "flex", gap: 14, padding: "13px 0", borderTop: "1px solid #DCE2E9", borderBottom: i === arr.length - 1 ? "1px solid #DCE2E9" : undefined }}><Check /><span><strong style={{ color: INK }}>{b}</strong>{r}</span></div>
                ))}
              </div>
              <Link href="#contact" style={{ display: "inline-block", marginTop: 24, background: INK, color: "#fff", padding: "15px 24px", borderRadius: 999, fontWeight: 700 }}>Talk about a campaign</Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section style={{ background: INK, color: "#fff" }}>
        <div style={WRAP}>
          <div style={{ ...EYEBROW, color: "#7DB3FF" }}>Why cities work with us</div>
          <h2 style={{ ...H2, color: "#fff", maxWidth: 760 }}>Outcomes your council can see.</h2>
          <div className="g4" style={{ marginTop: 40, gap: "32px 28px" }}>
            {OUTCOMES.map(o => (
              <div key={o.t} style={{ borderTop: "1px solid #34445A", paddingTop: 18 }}>
                <h3 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: "#fff" }}>{o.t}</h3>
                <p style={{ margin: "8px 0 0", color: "#B8C3D1", fontSize: 15 }}>{o.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="work" style={WRAP}>
        <div style={EYEBROW}>Case studies</div>
        <h2 style={H2}>Proven in cities like yours.</h2>
        <div className="g3" style={{ marginTop: 36, gap: "28px 24px" }}>
          {CASES.map(c => (
            <div key={c.t} className="ph">
              <div style={{ borderRadius: 18, overflow: "hidden" }}><img src={c.img} alt={c.alt} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} /></div>
              <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700, color: SUB }}>{c.place}</div>
              <h3 style={{ margin: "4px 0 0", fontSize: 21, fontWeight: 700, color: INK }}>{c.t}</h3>
              <p style={{ margin: "6px 0 0", color: BODY, fontSize: 15 }}>{c.d}</p>
              <div style={{ marginTop: 8 }}><Needs>verified result (attendance, revenue or impact)</Needs></div>
            </div>
          ))}
        </div>

        {/* TESTIMONIALS */}
        <div style={{ marginTop: "clamp(56px,7vw,88px)" }}>
          <div style={EYEBROW}>What partners say</div>
          <h2 style={{ ...H2, fontSize: "clamp(26px,3.2vw,36px)" }}>In their words.</h2>
          <div className="g3" style={{ marginTop: 28 }}>
            {[1, 2, 3].map(n => (
              <figure key={n} style={{ margin: 0, background: SOFT, borderRadius: 18, padding: 26 }}>
                <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true"><path d="M0 22V12C0 5 4 1 11 0v5c-3 1-5 3-5 7h5v10zm17 0V12c0-7 4-11 11-12v5c-3 1-5 3-5 7h5v10z" fill="#C9D2DC"/></svg>
                <blockquote style={{ margin: "14px 0 0" }}><Needs block>approved quote from partner {n}</Needs></blockquote>
                <figcaption style={{ marginTop: 14, fontSize: 14, color: SUB }}><Needs>name, title, organization</Needs></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section id="story" style={{ ...WRAP, paddingTop: 0 }}>
        <div className="gd" style={{ alignItems: "start" }}>
          <div>
            <div style={EYEBROW}>Our story</div>
            <h2 style={H2}>We started by running the events ourselves.</h2>
            <p style={{ margin: "16px 0 0", color: BODY, fontSize: 17 }}>Derrest Williams and Shawn Smith founded the company in Houston in 2016. Years of building, permitting and staffing our own events taught us what it takes to make public space work.</p>
            <div style={{ marginTop: 12 }}><Needs block>how it started: your first event, why you built it, what you learned</Needs></div>
            <p style={{ margin: "12px 0 0", color: BODY, fontSize: 17 }}>Today we bring that experience to cities, parks departments and DMOs as a partner, from the first idea to the post-event report.</p>
            <div style={{ marginTop: 28, borderLeft: "2px solid #DCE2E9", paddingLeft: 22, display: "flex", flexDirection: "column", gap: 18 }}>
              {[["2016", "Founded in Houston, Texas", true], ["YEAR", "Street waterslides, color runs and mud runs in cities including Hampton, Virginia", false], ["YEAR", "Donut boat rentals and holiday light shows on Lake Austin", false], ["Today", "Events, waterfront programs, consulting and DMO marketing", false]].map(([k, v, filled]) => (
                <div key={k as string} style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: -29, top: 6, width: 12, height: 12, borderRadius: "50%", background: filled ? ACCENT : "#fff", border: `2px solid ${ACCENT}`, boxSizing: "border-box" }} />
                  <div style={{ fontSize: 14, fontWeight: 800, color: ACCENT }}>{k === "YEAR" ? <Needs>year</Needs> : k}</div>
                  <div style={{ fontWeight: 600, color: INK }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderRadius: 18, overflow: "hidden" }}><img src="/img-donut-boat-hut.png" alt="Our donut boat and paddleboard rental station on Lake Austin" loading="lazy" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }} /></div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" style={{ ...WRAP, paddingTop: 0 }}>
        <div style={EYEBROW}>Our team</div>
        <h2 style={H2}>The people you&apos;ll work with.</h2>
        <div className="g3" style={{ marginTop: 32, gap: "28px 24px" }}>
          {[["Derrest Williams", "Co-founder"], ["Shawn Smith", "Co-founder"], ["Boat partner", ""]].map(([n, r]) => (
            <div key={n}>
              <div style={{ width: "100%", aspectRatio: "4 / 5", borderRadius: 18, background: "#FFF8E1", border: "1px dashed #D4A017", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, boxSizing: "border-box", textAlign: "center", color: "#7A5A00", fontWeight: 600 }}>Needs info: photo on site</div>
              <h3 style={{ margin: "16px 0 0", fontSize: 20, fontWeight: 700, color: INK }}>{n === "Boat partner" ? <Needs>boat partner name</Needs> : n}</h3>
              <div style={{ fontSize: 14, fontWeight: 600, color: SUB, marginTop: 2 }}>{r || <Needs>title</Needs>}</div>
              <div style={{ marginTop: 8 }}><Needs>2–3 sentence bio</Needs></div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ background: SOFT }}>
        <div style={WRAP}>
          <div style={EYEBROW}>How it works</div>
          <h2 style={H2}>A clear process, start to finish.</h2>
          <div className="gp" style={{ marginTop: 32 }}>
            {STEPS.map((s, i) => (
              <div key={s.t} style={{ ...CARD, padding: 22 }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: INK, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>{i + 1}</div>
                <h3 style={{ margin: "14px 0 0", fontSize: 18, fontWeight: 700, color: INK }}>{s.t}</h3>
                <p style={{ margin: "6px 0 0", color: BODY, fontSize: 14 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCUREMENT */}
      <section id="capabilities" style={{ ...WRAP, display: "flex", flexWrap: "wrap", gap: "40px 56px" }}>
        <div style={{ flex: "1 1 360px", minWidth: 0 }}>
          <div style={EYEBROW}>For procurement teams</div>
          <h2 style={H2}>Built for public-sector buying.</h2>
          <p style={{ margin: "16px 0 0", color: BODY, fontSize: 17, maxWidth: 460 }}>What your purchasing office will ask for, ready before the first call.</p>
          <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
            <Link href="#contact" style={{ display: "inline-block", background: INK, color: "#fff", padding: "15px 24px", borderRadius: 999, fontWeight: 700 }}>Request our capabilities statement</Link>
            <Needs>capabilities statement PDF</Needs>
          </div>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          {PROCUREMENT.map(([b, r], i) => (
            <div key={b} style={{ display: "flex", gap: 14, padding: "16px 0", borderTop: `1px solid ${LINE}`, borderBottom: i === PROCUREMENT.length - 1 ? `1px solid ${LINE}` : undefined }}><Check /><span><strong style={{ color: INK }}>{b}:</strong> {r.startsWith("NEEDS:") ? <><Needs>{r.slice(6).split(";")[0]}</Needs>{";" + r.split(";")[1]}</> : r}</span></div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" style={{ maxWidth: 880, margin: "0 auto", padding: "0 clamp(20px,4vw,40px) clamp(56px,8vw,104px)", boxSizing: "border-box" }}>
        <h2 style={{ ...H2, fontSize: "clamp(28px,3.5vw,40px)", textAlign: "center", margin: 0 }}>Questions cities ask</h2>
        <div style={{ marginTop: 28 }}>
          {FAQ.map(([q, a], i) => (
            <details key={q} style={{ borderTop: `1px solid ${LINE}`, borderBottom: i === FAQ.length - 1 ? `1px solid ${LINE}` : undefined, padding: "20px 4px" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: 16, fontWeight: 700, fontSize: 17, color: INK }}>{q}<span className="pl" aria-hidden="true" style={{ fontSize: 22, lineHeight: 1, transition: "transform .2s" }}>+</span></summary>
              <p style={{ margin: "12px 0 0", color: BODY }}>{a.startsWith("NEEDS:") ? <Needs>{a.slice(6)}</Needs> : a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: SOFT }}>
        <div style={{ ...WRAP, display: "flex", flexWrap: "wrap", gap: "40px 56px" }}>
          <div style={{ flex: "1 1 340px", minWidth: 0 }}>
            <div style={EYEBROW}>Request a proposal</div>
            <h2 style={H2}>Let&apos;s plan your city&apos;s next signature event.</h2>
            <p style={{ margin: "14px 0 0", color: BODY, fontSize: 17, maxWidth: 420 }}>Tell us about your site, dates and goals, and we&apos;ll reply with how we would approach it.</p>
            <p style={{ margin: "20px 0 0", color: BODY, fontSize: 15 }}>Prefer email? <a href="mailto:derrest@cityactivations.com" style={{ color: ACCENT, fontWeight: 600 }}>derrest@cityactivations.com</a></p>
          </div>
          <div style={{ flex: "1 1 480px", minWidth: 0, background: "#fff", border: `1px solid ${LINE}`, borderRadius: 20, padding: "clamp(20px,3vw,32px)" }}>
            <EventInquiryForm showInterests />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
