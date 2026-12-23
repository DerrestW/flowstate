"use client";
import Link from "next/link";
import { SiteNav, SiteFooter, DC, GRAD, BLUE, ORANGE, NAVY, NAVY_MID, NAVY_CARD, SAND, MUTED, DIM, BORDER, GradientBtn, EventInquiryForm } from "@/components/shared";

const SERVICES = [
  { n:"01", title:"Feasibility Studies", color:BLUE, desc:"What a lake, park or street can support, what it would take to open, and how it could pay for itself." },
  { n:"02", title:"Operations Reviews", color:"#8B3CF7", desc:"An outside look at staffing, layout, guest flow and day-of procedures for a site or program you already run." },
  { n:"03", title:"Activity & Rental Planning", color:ORANGE, desc:"Which activities fit the site, how rentals and concessions should run, and the equipment, staff and permits involved." },
  { n:"04", title:"Revenue & Pricing", color:"#C8A96E", desc:"Ticketing, rental, concession and sponsorship models, benchmarked against comparable sites." },
  { n:"05", title:"Safety & Event Operations", color:"#E86B9A", desc:"Capacity, crowd flow, vendor coordination and emergency procedures." },
  { n:"06", title:"Marketing & Outreach", color:BLUE, desc:"Resident engagement, launch campaigns and partner outreach that fill the first season." },
];

const STUDIES = [
  { title:"Lakefront Activation Feasibility Study", sub:"Rentals, events and concessions on a municipal lake", bar:ORANGE, href:"/consulting/sample-feasibility-study" },
  { title:"Downtown Street Event Feasibility Study", sub:"Routing, permits, capacity and sponsor revenue", bar:BLUE, href:null },
  { title:"Park Concession & Rental Operations Plan", sub:"Staffing, pricing and safety for a rental program", bar:"#8B3CF7", href:null },
];

const STEPS = [
  { n:"01", title:"Assess", desc:"Site visit, current use, permits, staffing and constraints." },
  { n:"02", title:"Listen", desc:"Interviews with staff, residents, vendors and user groups." },
  { n:"03", title:"Benchmark", desc:"Comparable waterfronts, programs and pricing." },
  { n:"04", title:"Recommend", desc:"A written plan, prioritized and costed, presented to your team." },
  { n:"05", title:"Launch", desc:"Optional support through the first season, then a review." },
];

const PROOF = [
  { img:"/img-urban-slide.png", tag:"Street event", title:"Urban Slide — Hampton, VA", sub:"Permitted street closure, operated end to end" },
  { img:"/events/lake-austin-lights/hero.jpg", tag:"Seasonal · Waterfront", title:"Lake Austin Lights", sub:"Holiday light cruise on Lake Austin" },
  { img:"/img-donut-boat-hut.png", tag:"Permanent · Rentals", title:"Donut Boats — Mozart's", sub:"Ongoing waterfront rental operation, Austin, TX" },
];

export default function ConsultingPage() {
  return (
    <div style={{ fontFamily:"'Barlow',sans-serif", background:NAVY, color:SAND }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0} a{text-decoration:none;color:inherit}
        .proof img{transition:transform .5s ease}.proof:hover img{transform:scale(1.05)}
        @media(prefers-reduced-motion:reduce){.proof img{transition:none}}
      `}</style>
      <SiteNav/>

      {/* HERO */}
      <section style={{ position:"relative", minHeight:"88vh", display:"flex", alignItems:"flex-end", padding:"120px 1.5rem 4.5rem", overflow:"hidden" }}>
        <img src="/events/lake-austin-lights/hero.jpg" alt="Boats on Lake Austin under holiday lights" fetchPriority="high" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover" }}/>
        <div style={{ position:"absolute", inset:0, background:`linear-gradient(180deg, rgba(17,24,39,0.55) 0%, rgba(17,24,39,0.35) 40%, ${NAVY} 100%)` }}/>
        <div style={{ position:"relative", maxWidth:1100, margin:"0 auto", width:"100%" }}>
          <div style={{ display:"inline-block", fontSize:11, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:SAND, padding:"6px 14px", borderRadius:100, border:"0.5px solid rgba(226,232,240,0.3)", background:"rgba(17,24,39,0.5)", marginBottom:"1.25rem" }}>New · Waterfront &amp; Activation Consulting</div>
          <h1 style={{ ...DC, fontSize:"clamp(48px,8vw,104px)", lineHeight:0.9, letterSpacing:1, marginBottom:"1.5rem", maxWidth:900 }}>
            PLANS BUILT BY PEOPLE<br/>
            <span style={{ background:GRAD, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>WHO RUN THE EVENTS.</span>
          </h1>
          <p style={{ fontSize:"clamp(16px,1.6vw,19px)", color:MUTED, lineHeight:1.7, fontWeight:300, maxWidth:620, marginBottom:"2rem" }}>
            We help cities and parks departments turn lakes, waterfronts and public spaces into safe, well-run destinations that earn revenue.
          </p>
          <div style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
            <GradientBtn href="#consult" size="lg">Request a Consultation</GradientBtn>
            <Link href="/consulting/sample-feasibility-study" style={{ ...DC, fontSize:15, letterSpacing:"0.06em", textTransform:"uppercase", padding:"14px 32px", borderRadius:100, border:"1px solid rgba(226,232,240,0.4)", color:SAND }}>See a Sample Study</Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding:"5rem 1.5rem" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:BLUE, marginBottom:"0.75rem" }}>What We Help With</div>
          <h2 style={{ ...DC, fontSize:"clamp(36px,5vw,60px)", lineHeight:0.95, letterSpacing:1, marginBottom:"1rem" }}>ONE TEAM. EVERY ANGLE.</h2>
          <p style={{ fontSize:16, color:MUTED, fontWeight:300, lineHeight:1.7, maxWidth:640, marginBottom:"2.5rem" }}>
            Water is where we started. The same work applies to parks, plazas, streets and festival grounds. A new service, backed by years of running public events and waterfront rentals.
          </p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"1rem" }}>
            {SERVICES.map(s => (
              <div key={s.n} style={{ background:NAVY_CARD, borderRadius:18, padding:"1.75rem", border:`0.5px solid ${BORDER}`, position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:s.color }}/>
                <div style={{ ...DC, fontSize:14, color:s.color, marginBottom:6 }}>{s.n}</div>
                <div style={{ ...DC, fontSize:26, letterSpacing:0.5, marginBottom:8 }}>{s.title.toUpperCase()}</div>
                <p style={{ fontSize:14, color:MUTED, lineHeight:1.7, fontWeight:300 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXAMPLE STUDIES */}
      <section style={{ padding:"5rem 1.5rem", background:NAVY_MID }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:ORANGE, marginBottom:"0.75rem" }}>Example Studies</div>
          <h2 style={{ ...DC, fontSize:"clamp(36px,5vw,60px)", lineHeight:0.95, letterSpacing:1, marginBottom:"1rem" }}>SEE WHAT YOU GET.</h2>
          <p style={{ fontSize:16, color:MUTED, fontWeight:300, lineHeight:1.7, maxWidth:640, marginBottom:"2.75rem" }}>
            Samples of the reports we deliver, written for hypothetical sites so you can see the structure and depth before you engage us.
          </p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:"2rem" }}>
            {STUDIES.map(s => {
              const cover = (
                <div style={{ background:SAND, color:NAVY, borderRadius:6, padding:"1.75rem", aspectRatio:"8.5 / 11", display:"flex", flexDirection:"column", boxShadow:"0 24px 50px rgba(0,0,0,0.45)" }}>
                  <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:"#5A6475" }}>Sample Report</div>
                  <div style={{ height:4, width:44, background:s.bar, margin:"1.1rem 0" }}/>
                  <div style={{ ...DC, fontSize:30, lineHeight:0.95, letterSpacing:0.5 }}>{s.title.toUpperCase()}</div>
                  <div style={{ marginTop:"auto", fontSize:11, color:"#5A6475" }}>City Activations</div>
                </div>
              );
              const meta = (
                <div style={{ marginTop:"1.1rem" }}>
                  <div style={{ fontSize:13, color:MUTED, fontWeight:300 }}>{s.sub}</div>
                  <div style={{ marginTop:8, fontSize:11, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color: s.href ? ORANGE : DIM }}>{s.href ? "Read the sample →" : "Coming soon"}</div>
                </div>
              );
              return s.href
                ? <Link key={s.title} href={s.href} style={{ display:"block" }}>{cover}{meta}</Link>
                : <div key={s.title}>{cover}{meta}</div>;
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ padding:"5rem 1.5rem" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:"#8B3CF7", marginBottom:"0.75rem" }}>How It Works</div>
          <h2 style={{ ...DC, fontSize:"clamp(36px,5vw,60px)", lineHeight:0.95, letterSpacing:1, marginBottom:"2.5rem" }}>FIVE STEPS TO OPENING DAY.</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:"1.5rem" }}>
            {STEPS.map(s => (
              <div key={s.n} style={{ borderTop:"0.5px solid rgba(226,232,240,0.2)", paddingTop:"1.25rem" }}>
                <div style={{ ...DC, fontSize:48, lineHeight:1, background:GRAD, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", display:"inline-block" }}>{s.n}</div>
                <div style={{ ...DC, fontSize:24, letterSpacing:0.5, margin:"0.5rem 0 0.4rem" }}>{s.title.toUpperCase()}</div>
                <p style={{ fontSize:14, color:MUTED, lineHeight:1.65, fontWeight:300 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPERATING EXPERIENCE */}
      <section style={{ padding:"5rem 1.5rem", background:NAVY_MID }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:BLUE, marginBottom:"0.75rem" }}>Operating Experience</div>
          <h2 style={{ ...DC, fontSize:"clamp(36px,5vw,60px)", lineHeight:0.95, letterSpacing:1, marginBottom:"2.5rem" }}>WE&apos;VE RUN IT OURSELVES.</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"1.25rem" }}>
            {PROOF.map(p => (
              <div key={p.title} className="proof" style={{ background:NAVY_CARD, borderRadius:18, overflow:"hidden", border:`0.5px solid ${BORDER}` }}>
                <div style={{ aspectRatio:"4 / 3", overflow:"hidden" }}><img src={p.img} alt={p.title} loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/></div>
                <div style={{ padding:"1.25rem 1.5rem 1.5rem" }}>
                  <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase", color:ORANGE, marginBottom:6 }}>{p.tag}</div>
                  <div style={{ ...DC, fontSize:24, letterSpacing:0.5, marginBottom:4 }}>{p.title.toUpperCase()}</div>
                  <p style={{ fontSize:14, color:MUTED, fontWeight:300 }}>{p.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOWNFETTI */}
      <section style={{ padding:"4rem 1.5rem" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", background:NAVY_CARD, borderRadius:20, border:`0.5px solid ${BORDER}`, padding:"2.5rem", display:"flex", flexWrap:"wrap", gap:"1.5rem", alignItems:"center", justifyContent:"space-between", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:GRAD }}/>
          <div style={{ flex:"1 1 420px" }}>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:ORANGE, marginBottom:"0.5rem" }}>Ticketing by Townfetti</div>
            <div style={{ ...DC, fontSize:"clamp(28px,3.5vw,40px)", lineHeight:1, letterSpacing:0.5, marginBottom:"0.6rem" }}>OUR OWN TICKETING PLATFORM.</div>
            <p style={{ fontSize:15, color:MUTED, fontWeight:300, lineHeight:1.7, maxWidth:560 }}>Timed waves, capacity caps, sponsor codes and fast check-in, built for the events we run and available for yours.</p>
          </div>
          <a href="https://townfetti.com" target="_blank" rel="noopener" style={{ ...DC, fontSize:15, letterSpacing:"0.06em", textTransform:"uppercase", padding:"14px 32px", borderRadius:100, border:"1px solid rgba(226,232,240,0.4)", color:SAND }}>Visit Townfetti →</a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="consult" style={{ padding:"5rem 1.5rem 6rem" }}>
        <div style={{ maxWidth:760, margin:"0 auto" }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:BLUE, marginBottom:"0.75rem", textAlign:"center" }}>Request a Consultation</div>
          <h2 style={{ ...DC, fontSize:"clamp(36px,5vw,60px)", lineHeight:0.95, letterSpacing:1, marginBottom:"1rem", textAlign:"center" }}>LET&apos;S PLAN YOUR SITE.</h2>
          <p style={{ fontSize:16, color:MUTED, fontWeight:300, lineHeight:1.7, textAlign:"center", marginBottom:"2.5rem" }}>Tell us about the space and what you want it to become.</p>
          <EventInquiryForm defaultExperience="Consulting" showInterests/>
        </div>
      </section>

      <SiteFooter/>
    </div>
  );
}
