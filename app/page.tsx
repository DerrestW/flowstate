import Image from "next/image";
import ProjectExamples from "@/components/ProjectExamples";
import Link from "next/link";
import { SiteNav, SiteFooter, EventInquiryForm } from "@/components/shared";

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
  { t: "Clear responsibilities", d: "We agree on duties for permits, traffic control, insurance and emergency response before event day." },
  { t: "A report you can share", d: "Attendance, sales and feedback in a post-event report for your stakeholders." },
];

const HOSTS = [
  ["Fredericksburg, VA", "City of Fredericksburg", "SlideFXBG"],
  ["Gadsden, AL", "City of Gadsden", "Slide the City"],
  ["Roanoke, VA", "Downtown Roanoke, Inc.", "Star City Slide"],
  ["Lynchburg, VA", "United Way of Central Virginia", "Hill City Slide"],
  ["Marble Falls, TX", "Marble Falls / Lake LBJ Chamber of Commerce", "Main Street waterslide"],
];

// Excerpts from the hosts’ Urban Slide recommendations. Titles reflect the event date.
const QUOTES = [
  {
    quote: "Their flexibility, problem-solving, and willingness to work with our unique circumstances made a tremendous difference.",
    by: "Janet Tarrance",
    role: "Special Events Director",
    organization: "City of Gadsden",
  },
  {
    quote: "Shawn Smith, Derrest Williams, and the rest of their team promised and delivered on a fantastic experience for our community and visitors to our city.",
    by: "Clint Manning and Bill Freehling",
    role: "Tourism Product & Event Developer and Director of Economic Development & Tourism",
    organization: "City of Fredericksburg",
  },
  {
    quote: "A great family friendly event that the community could enjoy. We will be bringing the Urban Slide back again next year!",
    by: "Jarrod Metzgar",
    role: "Executive Director",
    organization: "Marble Falls / Lake LBJ Chamber of Commerce",
  },
];

const TIMELINE = [
  ["2012", "Mighty Mud Dash and The Graffiti Run bring runners together in Houston."],
  ["2016", "Derrest and Shawn establish the company in Houston."],
  ["2018", "Fredericksburg sells out public tickets for its first SlideFXBG."],
  ["2024", "Lake Austin Lights opens its first holiday season."],
  ["2026", "More than 2,000 riders take part in Gadsden’s Slide the City weekend."],
];

const FOUNDERS = [
  {
    name: "Derrest Williams Jr.",
    focus: "Co-founder · City partnerships and events",
    photo: "/team/derrest.jpg",
    bio: "Derrest runs The Urban Slide and works directly with city staff on site selection, budgets and event logistics. He also runs Things To Do In Austin, where he helps people discover local events.",
  },
  {
    name: "Shawn Smith",
    focus: "Co-founder · Waterfront operations",
    photo: "/team/shawn.jpg",
    bio: "Shawn founded Austin Rental Boats and created Lake Austin Lights. His work on the water covers everything from dock staffing and departure times to keeping captains working through winter.",
  },
];

const STEPS = [
  { t: "Plan", d: "Goals, site, dates and budget in a written scope." },
  { t: "Permit", d: "Permits, insurance, traffic control and safety plan." },
  { t: "Produce", d: "Our crew builds, staffs and runs it." },
  { t: "Report", d: "Attendance, sales and feedback, delivered after." },
];

const PROCUREMENT = [
  ["Insurance", "Send your required limits and additional insured wording. We confirm coverage for your specific dates, site and activities and can provide a certificate."],
  ["Vendor registration", "We can supply a W-9 and complete your vendor forms. Send any state registration or certification requirements with your request."],
  ["Permits and safety", "We identify who will file for permits, arrange street closures and carry out each part of the safety plan."],
  ["References", "Ask for a reference from a city or community host that has run a similar event."],
];

const FAQ: [string, string][] = [
  ["How is pricing structured?", "We quote a project fee based on the site, dates and services you need. For The Urban Slide, we break out staffing, travel, equipment, insurance and options such as branded tubes. Ticket sales and sponsors can help offset costs. We scope studies separately and can discuss revenue sharing for waterfront rentals."],
  ["How far ahead should we book?", "For a street event, contact us as soon as you have a target month and a possible route. Allow at least four months for custom slide tubes, plus time for city approvals. For a study, send your council meeting or budget deadline and we’ll work back from it. If your date is closer, ask what’s still available."],
  ["Do you handle permits and street closures?", "We coordinate the site plan and schedule with your team. Before you book, we identify which permits, approvals and traffic services the city will provide and which we’ll handle."],
  ["Do you work outside Texas?", "Yes. Recent Urban Slide stops include Gadsden, Alabama, and Roanoke and Lynchburg, Virginia."],
  ["What does the post-event report include?", "We summarize attendance, ticket and sponsorship revenue, incidents and guest feedback. We agree on who will collect each number before the event so the report is ready for your council or board."],
  ["Can you just do part of the work?", "Yes. Hire us for one part, such as a site assessment, ticketing or marketing, or for the whole program."],
];

function Check() {
  return <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style={{ flex: "0 0 20px", marginTop: 3 }}><circle cx="10" cy="10" r="10" fill="#E8F1FD" /><path d="M6 10.5l2.6 2.5L14 7.5" stroke={ACCENT} strokeWidth="2" fill="none" /></svg>;
}

export default function Home() {
  return (
    <div style={{ fontFamily: "'Manrope',sans-serif", color: INK, background: "#fff", lineHeight: 1.6 }}>
      <style>{`
        .hosts{list-style:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px}
        .hosts li{border-top:1px solid #CBD6E2;padding:14px 0 0;line-height:1.4}
        .founders{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px;margin-top:32px}
        .founder{border-top:1px solid #CBD6E2;padding-top:26px;display:flex;align-items:flex-start;gap:22px}
        .founder img{flex-shrink:0}
        #work,#story,#team,#capabilities,#contact{scroll-margin-top:70px}
        @media (max-width:1000px){.hosts{grid-template-columns:repeat(3,minmax(0,1fr))}.founder{flex-direction:column}}
        @media (max-width:700px){.hosts{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.founders{grid-template-columns:minmax(0,1fr)}.founder{flex-direction:row}.hosts li:last-child{grid-column:1/-1}}
        @media (max-width:490px){.founder{flex-direction:column;gap:16px}.hosts li strong{font-size:16px!important}}
        @media (max-width:365px){.hosts{grid-template-columns:minmax(0,1fr)}}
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
          <Image priority fill sizes="(max-width: 1280px) 96vw, 1232px" src="/events/lake-austin-lights/hero.jpg" alt="Boats cruising through a tunnel of holiday lights at Lake Austin Lights" style={{ objectFit: "cover", objectPosition: "60% center" }} />
          <div className="hov" style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(10,18,32,.88) 0%,rgba(10,18,32,.6) 45%,rgba(10,18,32,.1) 100%)" }} />
          <div style={{ position: "relative", padding: "clamp(24px,5vw,64px)", maxWidth: 720, color: "#fff" }}>
            <div style={{ display: "inline-flex", fontSize: 13, fontWeight: 600, padding: "7px 14px", borderRadius: 999, background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.25)" }}>Events · Waterfront programs · Consulting</div>
            <h1 style={{ margin: "18px 0 0", fontWeight: 800, fontSize: "clamp(36px,6vw,72px)", lineHeight: 1.04, letterSpacing: "-0.035em", color: "#fff" }}>We help cities turn public space into public life.</h1>
            <p style={{ margin: "16px 0 0", fontSize: "clamp(16px,1.5vw,19px)", color: "#DCE3EC", maxWidth: 560 }}>Signature events, waterfront programs and feasibility planning for city governments, parks departments and tourism partners. Our team works with yours on permits, insurance and day-of operations.</p>
            <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="#contact" style={{ background: "#fff", color: INK, padding: "15px 24px", borderRadius: 999, fontWeight: 700 }}>Request a proposal</Link>
              <Link href="#capabilities" style={{ color: "#fff", padding: "14px 24px", borderRadius: 999, border: "1px solid rgba(255,255,255,.5)", fontWeight: 700 }}>For procurement teams</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Past hosts are named by the entity that ran each local event. */}
      <section aria-labelledby="past-hosts" style={{ ...WRAP, paddingTop: 36, paddingBottom: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 18 }}>
          <Image src="/field/urban-slide-logo.jpg" alt="The Urban Slide" width={84} height={52} unoptimized />
          <h2 id="past-hosts" style={{ fontSize: 17, fontWeight: 700 }}>Past Urban Slide hosts and partners</h2>
        </div>
        <ul className="hosts">
          {HOSTS.map(([city, host, event]) => (
            <li key={city}>
              <strong style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.025em" }}>{city}</strong>
              <div style={{ fontSize: 14, fontWeight: 600, color: BODY, marginTop: 4 }}>{host}</div>
              <div style={{ fontSize: 13, color: SUB, marginTop: 4 }}>{event}</div>
            </li>
          ))}
        </ul>
      </section>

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
          <p style={{ margin: 0, maxWidth: 420, color: BODY }}>Hire us for one piece or the whole program. Work directly with the people who plan and run events.</p>
        </div>
        <div className="gf" style={{ marginTop: 36 }}>
          <Link href="/events" className="ph" style={{ color: INK }}>
            <div style={{ borderRadius: 18, overflow: "hidden" }}><Image width={1200} height={600} sizes="(max-width: 760px) 94vw, 790px" src="/email/slide-aerial.jpg" alt="An aerial view of The Urban Slide on a downtown street" loading="lazy" style={{ width: "100%", height: "auto", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} /></div>
            <h3 style={{ margin: "16px 0 0", fontSize: 22, fontWeight: 700 }}>Event production</h3>
            <p style={{ margin: "6px 0 0", color: BODY }}>Street waterslides, runs, light shows and festivals, planned, permitted, staffed and operated end to end.</p>
          </Link>
          <Link href="/permanent" className="ph" style={{ color: INK }}>
            <div style={{ borderRadius: 18, overflow: "hidden" }}><Image width={1088} height={1500} sizes="(max-width: 760px) 94vw, 400px" src="/field/mozarts-dock.jpg" alt="A lakeside donut boat and paddleboard rental station" loading="lazy" style={{ width: "100%", height: "auto", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }} /></div>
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
            <div style={{ borderRadius: 18, overflow: "hidden" }}><Image width={600} height={400} sizes="(max-width: 760px) 94vw, 575px" src="/email/slide-arches.jpg" alt="Riders under the orange arches of The Urban Slide" loading="lazy" style={{ width: "100%", height: "auto", aspectRatio: "5 / 4", objectFit: "cover", display: "block" }} /></div>
            <div>
              <div style={EYEBROW}>For DMOs &amp; tourism bureaus</div>
              <h2 style={H2}>Give visitors a reason to come, and to stay the night.</h2>
              <p style={{ margin: "14px 0 0", color: BODY, fontSize: 17 }}>We plan destination campaigns around events people travel for, then promote them where visitors are already looking.</p>
              <div style={{ marginTop: 22 }}>
                {[["Signature events", " built to drive weekend trips and hotel stays"], ["Visitor campaigns", " using paid social, search and local content in the cities your visitors come from"], ["Creators and local audiences,", " including our own channels such as ThingsToDoInAustin.com"], ["Reporting", " on reach, ticket sales and visitor origin for your board"]].map(([b, r], i, arr) => (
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
        <h2 style={H2}>Results from three events.</h2>
        <p style={{ marginTop: 14, maxWidth: 720 }}>From a sold-out street slide to a new winter season on the lake, these are projects our founders have run with local partners.</p>
        <ProjectExamples />

        <section aria-labelledby="partners" style={{ marginTop: "clamp(56px,7vw,88px)" }}>
          <div style={EYEBROW}>The Urban Slide</div>
          <h2 id="partners" style={{ ...H2, fontSize: "clamp(26px,3.2vw,36px)" }}>What our hosts say.</h2>
          <div className="g3" style={{ marginTop: 28 }}>
            {QUOTES.map(({ quote, by, role, organization }) => (
              <figure key={by} style={{ margin: 0, background: SOFT, borderRadius: 18, padding: 26, display: "flex", flexDirection: "column" }}>
                <blockquote style={{ fontSize: "clamp(17px,1.4vw,19px)", fontWeight: 600, lineHeight: 1.55, margin: "0 0 24px" }}>“{quote}”</blockquote>
                <figcaption style={{ marginTop: "auto", fontSize: 13, color: SUB, lineHeight: 1.5 }}>
                  <strong style={{ display: "block", fontSize: 15, color: INK, marginBottom: 4 }}>{by}</strong>
                  {role}<br />{organization}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </section>

      {/* OUR STORY */}
      <section id="story" style={{ ...WRAP, paddingTop: 0 }}>
        <div className="gd">
          <div>
            <div style={EYEBROW}>Our story</div>
            <h2 style={H2}>From Houston 5Ks to Lake Austin.</h2>
            <p style={{ margin: "16px 0 0", color: BODY, fontSize: 17 }}>Before City Activations, Derrest Williams Jr. and Shawn Smith were putting on mud runs and color runs in Houston. They learned early that a good route is only part of the job. You also need a plan for the crowd at check-in and for the neighbors who live along the course.</p>
            <p style={{ margin: "12px 0 0", color: BODY, fontSize: 17 }}>That lesson traveled with us. In Fredericksburg, we worked with the city to stagger arrivals for a street waterslide. On Lake Austin, we scheduled holiday cruises around the number of boats and captains available each night.</p>
            <ol style={{ listStyle: "none", marginTop: 28, borderLeft: "2px solid #DCE2E9", paddingLeft: 22, display: "grid", gap: 17 }}>
              {TIMELINE.map(([year, milestone]) => (
                <li key={year} style={{ position: "relative", display: "flex", gap: 16 }}>
                  <span aria-hidden="true" style={{ position: "absolute", left: -29, top: 6, width: 12, height: 12, borderRadius: "50%", background: "#fff", border: `2px solid ${ACCENT}` }} />
                  <strong style={{ fontSize: 15, color: "#1759B3", fontVariantNumeric: "tabular-nums" }}>{year}</strong>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{milestone}</span>
                </li>
              ))}
            </ol>
          </div>
          <div style={{ display: "grid", gap: 18 }}>
            <figure>
              <Image src="/field/mighty-mud-dash.jpg" alt="Participants climb a cargo net at Mighty Mud Dash" width={1920} height={1280} sizes="(max-width:760px) 90vw, 560px" style={{ width: "100%", height: "auto", borderRadius: 16, display: "block" }} />
              <figcaption style={{ marginTop: 8, fontSize: 13, color: SUB }}>Mighty Mud Dash · Photo by Scott McMichael</figcaption>
            </figure>
            <figure>
              <Image src="/field/race-start.jpg" alt="Crowds of runners leaving the start of The Graffiti Run" width={1280} height={720} sizes="(max-width:760px) 90vw, 560px" style={{ width: "100%", height: "auto", borderRadius: 16, display: "block" }} />
              <figcaption style={{ marginTop: 8, fontSize: 13, color: SUB }}>The Graffiti Run · Start line</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" style={{ ...WRAP, paddingTop: 0 }}>
        <div style={EYEBROW}>Our team</div>
        <h2 style={H2}>The people you&apos;ll work with.</h2>
        <div className="founders">
          {FOUNDERS.map(({ name, focus, photo, bio }) => (
            <article key={name} className="founder">
              <Image src={photo} width={112} height={112} alt={name} unoptimized style={{ borderRadius: "50%", display: "block" }} />
              <div>
                <h3 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.25 }}>{name}</h3>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1759B3", marginTop: 5 }}>{focus}</div>
                <p style={{ fontSize: 15, marginTop: 12 }}>{bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ background: SOFT }}>
        <div style={WRAP}>
          <div style={EYEBROW}>How it works</div>
          <h2 style={H2}>How we plan your event.</h2>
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
          <h2 style={H2}>Start your vendor review.</h2>
          <p style={{ margin: "16px 0 0", fontSize: 17, maxWidth: 460 }}>Share our one-page overview with purchasing, then send us your site, preferred dates and vendor checklist.</p>
          <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 24px" }}>
            <a href="/City_Activations_Capabilities.pdf" download style={{ display: "inline-flex", gap: 9, alignItems: "center", background: INK, color: "#fff", padding: "14px 22px", borderRadius: 30, fontSize: 15, fontWeight: 700 }}>
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4" /></svg>
              Capabilities statement (PDF)
            </a>
            <Link href="#contact" style={{ color: "#1759B3", fontWeight: 700, fontSize: 15 }}>Request documents →</Link>
          </div>
        </div>
        <dl style={{ flex: "1 1 420px", minWidth: 0 }}>
          {PROCUREMENT.map(([title, detail]) => (
            <div key={title} style={{ padding: "16px 0", borderTop: `1px solid ${LINE}` }}>
              <dt style={{ display: "flex", gap: 12, fontSize: 16, fontWeight: 800 }}><Check />{title}</dt>
              <dd style={{ margin: "5px 0 0 32px", fontSize: 15, color: BODY }}>
                {detail}
                {title === "Insurance" && (
                  <details style={{ marginTop: 8 }}>
                    <summary style={{ cursor: "pointer", color: "#1759B3", fontSize: 14, fontWeight: 700 }}>See a past event’s liability limits</summary>
                    <p style={{ fontSize: 14, marginTop: 6 }}>For the July 2026 event in Gadsden, The Urban Slide’s policy listed $100,000 per person, $1 million per accident and $2 million in aggregate. These limits applied only to the scheduled event and setup.</p>
                  </details>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FAQ */}
      <section className="faq" style={{ maxWidth: 880, margin: "0 auto", padding: "0 clamp(20px,4vw,40px) clamp(56px,8vw,104px)", boxSizing: "border-box" }}>
        <h2 style={{ ...H2, fontSize: "clamp(28px,3.5vw,40px)", textAlign: "center", margin: 0 }}>Questions cities ask</h2>
        <div style={{ marginTop: 28 }}>
          {FAQ.map(([q, a], i) => (
            <details key={q} style={{ borderTop: `1px solid ${LINE}`, borderBottom: i === FAQ.length - 1 ? `1px solid ${LINE}` : undefined, padding: "20px 4px" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: 16, fontWeight: 700, fontSize: 17, color: INK }}>{q}<span className="pl" aria-hidden="true" style={{ fontSize: 22, lineHeight: 1, transition: "transform .2s" }}>+</span></summary>
              <p style={{ margin: "12px 0 0", color: BODY }}>{a}</p>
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
