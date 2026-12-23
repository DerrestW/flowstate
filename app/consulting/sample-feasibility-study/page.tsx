"use client";
import Link from "next/link";
import { SiteNav, SiteFooter, DC, GRAD, BLUE, ORANGE, NAVY, NAVY_MID, NAVY_CARD, SAND, MUTED, DIM, BORDER, GradientBtn } from "@/components/shared";

const CONTENTS = ["Executive summary","Site assessment","Community and stakeholder input","Activity options","Comparable sites","Revenue and cost model","Operations and safety plan","Implementation roadmap"];

const SITE = [
  { factor:"Shoreline access", rating:"Strong", color:"#34D399", note:"Gentle grade on the east bank suits a single launch dock." },
  { factor:"Parking", rating:"Limited", color:ORANGE, note:"Adequate for weekday rentals; evening events need overflow parking or a shuttle." },
  { factor:"Water quality", rating:"Verify", color:"#FACC15", note:"Needs current testing before any activity with water contact." },
  { factor:"Lighting and power", rating:"Limited", color:ORANGE, note:"Temporary power required for evening events." },
  { factor:"Restrooms", rating:"Strong", color:"#34D399", note:"Existing park facilities within walking distance." },
];

const OPTIONS = [
  ["Paddle and pedal boats","High","Low","Low","Phase 1 pilot"],
  ["Donut boat rentals","High","Medium","Medium","Phase 1 if dock allows"],
  ["Seasonal light show","Medium","Medium","High","Phase 2"],
  ["Movies on the lake","Medium","Low","Medium","Phase 2"],
  ["Motorized rentals","Low","High","High","Not recommended"],
];

const PHASES = [
  { t:"Phase 1 · Pilot season", d:"Select an operator, install the launch dock and open non-motorized rentals on weekends." },
  { t:"Phase 2 · Events", d:"Add evening events once parking, power and lighting plans are approved." },
  { t:"Phase 3 · Review", d:"Post-season review of attendance, revenue, incidents and resident feedback." },
];

const H2: React.CSSProperties = { ...DC, fontSize:"clamp(30px,4vw,44px)", lineHeight:1, letterSpacing:0.5, marginBottom:"1.25rem" };
const EYEBROW: React.CSSProperties = { fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:DIM, marginBottom:6 };
const TH: React.CSSProperties = { textAlign:"left", padding:"12px 16px", fontSize:11, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", color:MUTED, background:NAVY_MID, borderBottom:`0.5px solid ${BORDER}` };
const TD: React.CSSProperties = { padding:"14px 16px", fontSize:14, color:MUTED, borderBottom:`0.5px solid ${BORDER}`, verticalAlign:"top" };

export default function SampleStudyPage() {
  return (
    <div style={{ fontFamily:"'Barlow',sans-serif", background:NAVY, color:SAND }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} a{text-decoration:none;color:inherit} table{border-collapse:separate;border-spacing:0;width:100%}`}</style>
      <SiteNav/>

      <section style={{ padding:"110px 1.5rem 3rem", background:`linear-gradient(160deg,#0D1A2E 0%,${NAVY} 100%)` }}>
        <div style={{ maxWidth:960, margin:"0 auto" }}>
          <div style={{ fontSize:13, color:DIM, marginBottom:"1.5rem" }}><Link href="/consulting" style={{ color:BLUE }}>Consulting</Link> / Example studies</div>
          <div role="note" style={{ padding:"12px 16px", borderLeft:`3px solid ${ORANGE}`, background:"rgba(255,107,43,0.08)", borderRadius:"0 8px 8px 0", fontSize:14, color:SAND, marginBottom:"2rem" }}>
            Sample report. The site, the client and every finding are hypothetical. It shows the structure and depth of a City Activations feasibility study.
          </div>
          <h1 style={{ ...DC, fontSize:"clamp(42px,7vw,84px)", lineHeight:0.9, letterSpacing:1, marginBottom:"1.25rem" }}>
            LAKEFRONT ACTIVATION<br/><span style={{ background:GRAD, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>FEASIBILITY STUDY.</span>
          </h1>
          <p style={{ fontSize:"clamp(16px,1.6vw,19px)", color:MUTED, fontWeight:300, lineHeight:1.7, maxWidth:680 }}>
            Can a city-owned lake support rentals, seasonal events and concessions, and what would it take to open them safely in one season?
          </p>
          <div style={{ marginTop:"2rem", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"1rem" }}>
            {[["Client","Municipal parks department (hypothetical)"],["Site","Urban lake with a public shoreline park"],["Deliverable","Written report and presentation"]].map(([k,v]) => (
              <div key={k} style={{ background:NAVY_CARD, border:`0.5px solid ${BORDER}`, borderRadius:12, padding:"1rem 1.25rem" }}>
                <div style={EYEBROW}>{k}</div><div style={{ fontSize:15 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding:"3rem 1.5rem" }}>
        <div style={{ maxWidth:960, margin:"0 auto", display:"flex", flexWrap:"wrap", gap:"3rem" }}>
          <div style={{ flex:"1 1 260px" }}>
            <h2 style={H2}>CONTENTS</h2>
            <ol style={{ listStyle:"none" }}>
              {CONTENTS.map((c,i) => (
                <li key={c} style={{ display:"flex", gap:14, padding:"10px 0", borderTop:`0.5px solid ${BORDER}`, fontSize:15, color:MUTED }}><span style={{ color:DIM, width:20 }}>{i+1}</span>{c}</li>
              ))}
            </ol>
          </div>
          <div style={{ flex:"2 1 480px" }}>
            <div style={EYEBROW}>Excerpt · 1</div>
            <h2 style={H2}>EXECUTIVE SUMMARY</h2>
            <p style={{ fontSize:16, color:MUTED, fontWeight:300, lineHeight:1.8, marginBottom:"1rem" }}>The lake can support a phased program. Paddle and pedal-boat rentals from a single launch point are the lowest-risk first step and need little new infrastructure. Seasonal evening events are a strong second phase once parking and lighting are addressed. Motorized rentals are not recommended in year one.</p>
            <p style={{ fontSize:16, color:MUTED, fontWeight:300, lineHeight:1.8 }}>We recommend a one-season pilot run by a concession operator under a revenue-share agreement, with the city keeping approval of pricing, hours and safety staffing.</p>
          </div>
        </div>
      </section>

      <section style={{ padding:"3rem 1.5rem" }}>
        <div style={{ maxWidth:960, margin:"0 auto" }}>
          <div style={EYEBROW}>Excerpt · 2</div>
          <h2 style={H2}>SITE ASSESSMENT</h2>
          <div style={{ overflowX:"auto", borderRadius:14, border:`0.5px solid ${BORDER}`, background:NAVY_CARD }}>
            <table style={{ minWidth:600 }}>
              <thead><tr><th scope="col" style={{ ...TH, width:"24%" }}>Factor</th><th scope="col" style={{ ...TH, width:"16%" }}>Rating</th><th scope="col" style={TH}>Finding</th></tr></thead>
              <tbody>{SITE.map(r => (
                <tr key={r.factor}><th scope="row" style={{ ...TD, color:SAND, fontWeight:600, textAlign:"left" }}>{r.factor}</th><td style={{ ...TD, color:r.color, fontWeight:600 }}>{r.rating}</td><td style={TD}>{r.note}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ padding:"3rem 1.5rem" }}>
        <div style={{ maxWidth:960, margin:"0 auto" }}>
          <div style={EYEBROW}>Excerpt · 4</div>
          <h2 style={H2}>ACTIVITY OPTIONS</h2>
          <div style={{ overflowX:"auto", borderRadius:14, border:`0.5px solid ${BORDER}`, background:NAVY_CARD }}>
            <table style={{ minWidth:640 }}>
              <thead><tr>{["Activity","Site fit","Startup cost","Staffing","Recommendation"].map((h,i) => <th key={h} scope="col" style={{ ...TH, width: i===0?"28%":i===4?"28%":"14%" }}>{h}</th>)}</tr></thead>
              <tbody>{OPTIONS.map(r => (
                <tr key={r[0]}><th scope="row" style={{ ...TD, color:SAND, fontWeight:600, textAlign:"left" }}>{r[0]}</th>{r.slice(1).map((c,i) => <td key={i} style={TD}>{c}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ padding:"3rem 1.5rem" }}>
        <div style={{ maxWidth:960, margin:"0 auto" }}>
          <div style={EYEBROW}>Excerpt · 8</div>
          <h2 style={H2}>IMPLEMENTATION ROADMAP</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"1rem" }}>
            {PHASES.map(p => (
              <div key={p.t} style={{ background:NAVY_CARD, border:`0.5px solid ${BORDER}`, borderRadius:14, padding:"1.5rem", position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:GRAD }}/>
                <div style={{ ...DC, fontSize:20, letterSpacing:0.5, marginBottom:8 }}>{p.t.toUpperCase()}</div>
                <p style={{ fontSize:14, color:MUTED, fontWeight:300, lineHeight:1.7 }}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding:"4rem 1.5rem 6rem" }}>
        <div style={{ maxWidth:960, margin:"0 auto", textAlign:"center", borderTop:`0.5px solid ${BORDER}`, paddingTop:"3.5rem" }}>
          <h2 style={{ ...DC, fontSize:"clamp(34px,5vw,56px)", lineHeight:0.95, letterSpacing:1, marginBottom:"1.5rem" }}>WANT A STUDY LIKE THIS FOR YOUR SITE?</h2>
          <GradientBtn href="/consulting#consult" size="lg">Request a Consultation</GradientBtn>
        </div>
      </section>

      <SiteFooter/>
    </div>
  );
}
