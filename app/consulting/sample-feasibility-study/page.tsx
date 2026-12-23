import Link from "next/link";
import { siteMetadata } from "@/lib/siteMetadata";
import { SiteNav, SiteFooter } from "@/components/shared";

export const metadata = siteMetadata({
  path: "/consulting/sample-feasibility-study",
  title: "Sample Lakefront Feasibility Study | City Activations",
  description: "Explore an illustrative study of a municipal lake, including site access, boat rentals, staffing, concessions and seasonal operating costs.",
});

const INK = "#0F1B2D", BODY = "#4A5767", SUB = "#5B6878", ACCENT = "#1D6FE0", LINE = "#E3E8EE", SOFT = "#F4F6F8";
const WRAP: React.CSSProperties = { maxWidth: 1040, margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(20px,4vw,40px) 0", boxSizing: "border-box" };
const KICK: React.CSSProperties = { fontSize: 13, fontWeight: 700, color: ACCENT };
const H2: React.CSSProperties = { margin: "6px 0 0", fontWeight: 800, fontSize: "clamp(24px,3vw,32px)", letterSpacing: "-0.02em", color: INK };

const RATING: Record<string, [string, string]> = { Strong: ["#E3F5EC", "#176B43"], Limited: ["#FDEBDF", "#9A3412"], Verify: ["#FDF4D8", "#7A5A00"] };
const SITE: [string, string, string][] = [
  ["Shoreline access", "Strong", "Gentle grade on the east bank suits a single launch dock."],
  ["Parking", "Limited", "Adequate for weekday rentals; evening events need overflow parking or a shuttle."],
  ["Water quality", "Verify", "Needs current testing before any activity with water contact."],
  ["Lighting and power", "Limited", "Temporary power required for evening events."],
  ["Restrooms", "Strong", "Existing park facilities within walking distance."],
];
const OPTIONS: string[][] = [
  ["Paddle and pedal boats", "High", "Low", "Low", "Phase 1 pilot"],
  ["Donut boat rentals", "High", "Medium", "Medium", "Phase 1 if dock allows"],
  ["Seasonal light show", "Medium", "Medium", "High", "Phase 2"],
  ["Movies on the lake", "Medium", "Low", "Medium", "Phase 2"],
  ["Motorized rentals", "Low", "High", "High", "Not recommended"],
];
const CONTENTS = ["Executive summary", "Site assessment", "Community and stakeholder input", "Activity options", "Comparable sites", "Revenue and cost model", "Operations and safety plan", "Implementation roadmap"];
const PHASES = [["Phase 1", "Pilot season", "Select an operator, install the launch dock and open non-motorized rentals on weekends."], ["Phase 2", "Events", "Add evening events once parking, power and lighting plans are approved."], ["Phase 3", "Review", "Post-season review of attendance, revenue, incidents and resident feedback."]];

export default function SampleStudyPage() {
  return (
    <div style={{ fontFamily: "'Manrope',sans-serif", color: INK, background: "#fff", lineHeight: 1.6 }}>
      <style>{`
        .t{width:100%;border-collapse:separate;border-spacing:0;overflow:clip;font-size:15px;background:#fff;border:1px solid ${LINE};border-radius:14px}
        .t th,.t td{text-align:left;vertical-align:top;padding:14px 16px;border-bottom:1px solid #EDF0F4;color:${BODY}}
        .t th[scope=row]{color:${INK};font-weight:700}
        .t thead th{background:${SOFT};font-weight:700;font-size:13px;color:${BODY}}
        .t tbody tr:last-child th,.t tbody tr:last-child td{border-bottom:none}
        .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
        .gc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:48px}
        @media (max-width:760px){.g3,.gc{grid-template-columns:minmax(0,1fr)}.gc{gap:32px}}
      `}</style>
      <SiteNav />

      <div style={{ background: SOFT, borderBottom: `1px solid ${LINE}`, marginTop: 64 }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "clamp(36px,6vw,72px) clamp(20px,4vw,40px)", boxSizing: "border-box" }}>
          <div style={{ fontSize: 14, color: SUB }}><Link href="/consulting" style={{ color: ACCENT, fontWeight: 600 }}>Consulting</Link> / Example studies</div>
          <div role="note" style={{ marginTop: 24, display: "flex", gap: 12, alignItems: "flex-start", padding: "14px 16px", borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, fontSize: 15, color: BODY }}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style={{ flex: "0 0 20px", marginTop: 2 }}><circle cx="10" cy="10" r="9" stroke={ACCENT} strokeWidth="1.6" fill="none" /><path d="M10 9v5M10 6v.5" stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" /></svg>
            <span><strong style={{ color: INK }}>Sample report.</strong> The site, the client and every finding are hypothetical. It shows the structure and depth of a City Activations feasibility study.</span>
          </div>
          <div style={{ marginTop: 28, ...KICK, fontSize: 14 }}>Feasibility study</div>
          <h1 style={{ margin: "8px 0 0", fontWeight: 800, fontSize: "clamp(34px,5.5vw,64px)", lineHeight: 1.05, letterSpacing: "-0.035em", color: INK }}>Lakefront Activation Feasibility Study</h1>
          <p style={{ margin: "16px 0 0", fontSize: "clamp(16px,1.5vw,19px)", color: BODY, maxWidth: 720 }}>Can a city-owned lake support rentals, seasonal events and concessions, and what would it take to open them safely in one season?</p>
          <div className="g3" style={{ marginTop: 28 }}>
            {[["Client", "Municipal parks department (hypothetical)"], ["Site", "Urban lake with a public shoreline park"], ["Deliverable", "Written report and presentation"]].map(([k, v]) => (
              <div key={k} style={{ background: "#fff", border: `1px solid ${LINE}`, borderRadius: 14, padding: "16px 18px" }}><div style={{ fontSize: 13, fontWeight: 600, color: SUB }}>{k}</div><div style={{ marginTop: 2, fontWeight: 600 }}>{v}</div></div>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link href="/consulting#consult" style={{ display: "inline-block", background: INK, color: "#fff", padding: "15px 24px", borderRadius: 999, fontWeight: 700 }}>Request a study for your site</Link>
          </div>
        </div>
      </div>

      <div style={WRAP}>
        <div className="gc">
          <div>
            <h2 style={{ margin: 0, fontWeight: 800, fontSize: 24, letterSpacing: "-0.02em" }}>Contents</h2>
            <ol style={{ margin: "14px 0 0", padding: 0, listStyle: "none", fontSize: 15 }}>
              {CONTENTS.map((c, i) => (
                <li key={c} style={{ display: "flex", gap: 14, padding: "10px 0", borderTop: `1px solid ${LINE}`, borderBottom: i === CONTENTS.length - 1 ? `1px solid ${LINE}` : undefined }}><span style={{ color: SUB, width: 20 }}>{i + 1}</span>{c}</li>
              ))}
            </ol>
          </div>
          <div>
            <div style={KICK}>Excerpt · Section 1</div>
            <h2 style={H2}>Executive summary</h2>
            <p style={{ margin: "14px 0 0", color: BODY }}>The lake can support a phased program. Paddle and pedal-boat rentals from a single launch point are the lowest-risk first step and need little new infrastructure. Seasonal evening events are a strong second phase once parking and lighting are addressed. Motorized rentals are not recommended in year one.</p>
            <p style={{ margin: "12px 0 0", color: BODY }}>We recommend a one-season pilot run by a concession operator under a revenue-share agreement, with the city keeping approval of pricing, hours and safety staffing.</p>
          </div>
        </div>
      </div>

      <div style={WRAP}>
        <div style={KICK}>Excerpt · Section 2</div>
        <h2 style={H2}>Site assessment</h2>
        <div style={{ marginTop: 18, overflowX: "auto" }}>
          <table className="t" style={{ minWidth: 600 }}>
            <thead><tr><th scope="col" style={{ width: "24%" }}>Factor</th><th scope="col" style={{ width: "16%" }}>Rating</th><th scope="col" style={{ width: "60%" }}>Finding</th></tr></thead>
            <tbody>{SITE.map(([f, r, n]) => (
              <tr key={f}><th scope="row">{f}</th><td><span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 999, background: RATING[r][0], color: RATING[r][1], fontWeight: 700, fontSize: 13 }}>{r}</span></td><td>{n}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div>

      <div style={WRAP}>
        <div style={KICK}>Excerpt · Section 4</div>
        <h2 style={H2}>Activity options</h2>
        <div style={{ marginTop: 18, overflowX: "auto" }}>
          <table className="t" style={{ minWidth: 640 }}>
            <thead><tr>{["Activity", "Site fit", "Startup cost", "Staffing", "Recommendation"].map((h, i) => <th key={h} scope="col" style={{ width: ["28%", "14%", "15%", "14%", "29%"][i] }}>{h}</th>)}</tr></thead>
            <tbody>{OPTIONS.map(r => (
              <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td style={{ fontWeight: 600, color: INK }}>{r[4]}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div>

      <div style={WRAP}>
        <div style={KICK}>Excerpt · Section 8</div>
        <h2 style={H2}>Implementation roadmap</h2>
        <div className="g3" style={{ marginTop: 18 }}>
          {PHASES.map(([p, t, d]) => (
            <div key={p} style={{ background: SOFT, borderRadius: 16, padding: 22 }}><div style={KICK}>{p}</div><h3 style={{ margin: "4px 0 0", fontSize: 18, fontWeight: 700, color: INK }}>{t}</h3><p style={{ margin: "6px 0 0", color: BODY, fontSize: 15 }}>{d}</p></div>
          ))}
        </div>
      </div>

      <div style={{ ...WRAP, paddingBottom: "clamp(48px,7vw,88px)" }}>
        <div style={{ borderRadius: 20, background: INK, color: "#fff", padding: "clamp(28px,5vw,48px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(24px,3vw,34px)", letterSpacing: "-0.02em", maxWidth: 560, color: "#fff" }}>Want a study like this for your site?</h2>
          <Link href="/consulting#consult" style={{ background: "#fff", color: INK, padding: "15px 24px", borderRadius: 999, fontWeight: 700 }}>Request a consultation</Link>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
