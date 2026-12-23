import { DockPhoto } from "@/components/DockPhoto";
import ProjectExamples from "@/components/ProjectExamples";
import Link from "next/link";
import Image from "next/image";
import { siteMetadata } from "@/lib/siteMetadata";
import { reportCover, reportPath } from "@/lib/conversationReport";
import ReportDownload from "@/components/ReportDownload";
import { SiteNav, SiteFooter, EventInquiryForm } from "@/components/shared";

export const metadata = siteMetadata({
  path: "/consulting",
  title: "Feasibility Studies & Social Listening | City Activations",
  description: "Assess demand and costs for a city event or waterfront. Download the Lake Austin conversation report or read a sample feasibility study.",
});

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
  ["Conversation reports", "See what visitors ask, what residents worry about and what to address in your campaign."],
  ["DMO & destination marketing", "Visitor campaigns, paid media and content for DMOs and tourism bureaus."],
  ["Community outreach", "Resident engagement, launch campaigns and partner outreach for the first season."],
];

const STEPS = [
  ["Assess", "Site visit, current use, permits and constraints."],
  ["Listen", "Interviews with staff, residents and user groups."],
  ["Benchmark", "Comparable sites, programs and pricing."],
  ["Recommend", "A written, costed plan presented to your team."],
  ["Launch", "Optional first-season support and review."],
];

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
        @media (max-width:1000px){.g4{grid-template-columns:repeat(2,minmax(0,1fr))}.gr{grid-template-columns:minmax(0,1fr)}.g5{grid-template-columns:repeat(3,minmax(0,1fr))}}
        @media (max-width:760px){.g4,.g2,.g3,.gh{grid-template-columns:minmax(0,1fr)}.gh{gap:28px}.g5{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media (max-width:420px){.g5{grid-template-columns:minmax(0,1fr)}}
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
            <p style={{ margin: 0, fontSize: "clamp(16px,1.5vw,19px)", color: BODY }}>We help cities assess demand, costs and revenue before investing in a site.</p>
            <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="#consult" style={{ background: INK, color: "#fff", padding: "15px 24px", borderRadius: 999, fontWeight: 700 }}>Request a consultation</Link>
              <Link href="/consulting/sample-feasibility-study" style={{ color: INK, padding: "14px 24px", borderRadius: 999, border: "1px solid #C9D2DC", fontWeight: 700 }}>Sample feasibility study</Link>
              <a href="#research" style={{ alignSelf: "center", fontWeight: 700, color: "#1559ae", padding: "10px 0" }}>Lake Austin conversation report ↓</a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(10px,2vw,24px)", boxSizing: "border-box" }}>
        <div style={{ position: "relative", width: "100%", borderRadius: "clamp(16px,2vw,24px)", overflow: "hidden", aspectRatio: "21 / 9", minHeight: "clamp(190px,42vw,300px)" }}>
          <DockPhoto priority sizes="(max-width: 1280px) 96vw, 1232px" />
        </div>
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
        <p style={{ margin: "12px 0 0", color: BODY, maxWidth: 620 }}>We assess access, demand, operating costs and staffing for waterfronts, parks, plazas, streets and festival grounds.</p>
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
      <section id="research" style={{ background: "#0d2036", color: "#fff", scrollMarginTop: 70 }}>
        <div style={WRAP}>
          <div className="gr">
            <div>
              <div style={{ ...EYEBROW, color: "#92BEFF" }}>Conversation reports</div>
              <h2 style={{ ...H2, color: "#fff", maxWidth: 600 }}>What do visitors ask before they book?</h2>
              <p style={{ marginTop: 16, color: "#e2ebf6", fontSize: 17, maxWidth: 595 }}>Our Lake Austin sample pairs public discussions with search data from Austin Rental Boats. See how a question about where to board changes the booking page, the confirmation email and the campaign.</p>
              <ReportDownload light />
              <Link href={reportPath} style={{ display: "inline-block", marginTop: 18, fontWeight: 700, color: "#a6cbff", textDecoration: "underline", textUnderlineOffset: 4 }}>Preview the Lake Austin report</Link>
              <div style={{ borderTop: "1px solid #40536b", marginTop: 28, paddingTop: 22, maxWidth: 625 }}>
                <h3 style={{ color: "#fff", margin: 0, fontSize: 18, fontWeight: 800 }}>How we research your city</h3>
                <p style={{ marginTop: 8, color: "#cad8e9", fontSize: 15 }}>Depending on the project, we use Brandwatch for social listening and Tubular to compare videos and creators. AI helps us group recurring questions. Our team reads the posts and compares them with your owned data, including search queries, surveys and bookings.</p>
              </div>
            </div>
            <Link href={reportPath} style={{ display: "block", width: "min(100%, 334px)", margin: "0 auto", boxShadow: "0 18px 54px #040e1a99", border: "1px solid #526378", borderRadius: 8, overflow: "hidden" }}>
              <Image src={reportCover} width={812} height={1050} sizes="(max-width: 380px) 86vw, 334px" alt="Preview the Lake Austin conversation report, December 2026" style={{ display: "block", width: "100%", height: "auto" }} />
            </Link>
          </div>
        </div>
      </section>

      <section style={{ background: SOFT }}>
        <div style={WRAP}>
          <div style={EYEBROW}>More examples</div>
          <h2 style={H2}>From site selection to promotion.</h2>
          <div className="g2" style={{ marginTop: 28 }}>
            {[
              ["/consulting/sample-feasibility-study", "Sample feasibility study", "Review the costs, site constraints and operating plan for a hypothetical municipal lake."],
              ["/destination-marketing", "Destination marketing examples", "See how local merchants, an Instagram giveaway and a TV partner helped promote events in Lynchburg, Austin and Roanoke."],
            ].map(([href, title, copy]) => (
              <Link key={href} href={href} style={{ display: "block", background: "#fff", border: "1px solid #dae2eb", padding: 24, borderRadius: 16 }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#1559ae" }}>{title} <span aria-hidden="true">→</span></h3>
                <p style={{ marginTop: 8 }}>{copy}</p>
              </Link>
            ))}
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
        <h2 style={H2}>What we’ve learned on site.</h2>
        <ProjectExamples planning />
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
