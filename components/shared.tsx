"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// Design tokens (light, civic style). Legacy names kept so every page picks up the new look.
export const INK = "#0F1B2D";        // headings, primary buttons
export const GRAD = "linear-gradient(90deg, #0F1B2D 0%, #0F1B2D 100%)"; // was the brand gradient; now solid ink
export const BLUE = "#1D6FE0";       // accent: labels, links
export const ORANGE = "#C2410C";     // secondary accent (passes contrast on white)
export const NAVY = "#FFFFFF";       // page background
export const NAVY_MID = "#F4F6F8";   // soft section background
export const NAVY_CARD = "#FFFFFF";  // card background
export const SAND = "#0F1B2D";       // primary text
export const MUTED = "#4A5767";      // body text
export const DIM = "#5B6878";        // secondary text
export const BORDER = "#E3E8EE";     // hairlines
export const FONT = "'Manrope',sans-serif";
export const DC: React.CSSProperties = { fontFamily:FONT, fontWeight:800 };

export function LogoMark({ size=40 }: { size?: number }) {
  return (
    <Image src="/brand/city-activations-mark.svg" alt="City Activations"
      width={size} height={size} unoptimized style={{ display:"block" }}/>
  );
}

export function NavLogo({ dark=false, priority=false }: { dark?: boolean; priority?: boolean }) {
  return (
    <Link href="/" aria-label="City Activations home" style={{ display:"flex", alignItems:"center", width:"min(216px, 62vw)", minWidth:0, minHeight:44 }}>
      <Image
        src={dark ? "/brand/city-activations-reverse.svg" : "/brand/city-activations.svg"}
        alt="City Activations" width={216} height={36} priority={priority} unoptimized
        style={{ display:"block", width:"100%", minWidth:0, height:"auto" }}
      />
    </Link>
  );
}

const NAV_ITEMS = [
  { label:"Events", href:"/events", children:[
    {label:"Urban Slide",href:"/events/urban-slide"},{label:"Mud Runs",href:"/events/mud-runs"},
    {label:"Color Runs",href:"/events/color-runs"},{label:"5K / Marathons",href:"/events/5k-marathons"},
    {label:"Triathlons",href:"/events/triathlons"},{label:"Conventions",href:"/events/conventions"},
    {label:"Trade Shows",href:"/events/trade-shows"},{label:"Fundraisers",href:"/events/fundraisers"},
  ]},
  { label:"Seasonal", href:"/seasonal", children:[
    {label:"Light Shows",href:"/seasonal/light-shows"},
    {label:"Crawfish Festivals",href:"/seasonal/crawfish-festival"},
    {label:"Movies on the Lake",href:"/seasonal/movies-on-the-lake"},
  ]},
  { label:"Waterfront", href:"/permanent", children:[
    {label:"Donut Boat Rentals",href:"/permanent/donut-boat-rentals"},
    {label:"Boat Rentals",href:"/permanent/boat-rentals"},
    {label:"Paddle Boards",href:"/permanent/paddle-boards"},
  ]},
  { label:"Consulting", href:"/consulting", children:[
    { label:"Consulting services", href:"/consulting" },
    { label:"Conversation reports", href:"/consulting#research" },
    { label:"Lake Austin report", href:"/consulting/lake-austin-conversation-report" },
    { label:"Sample feasibility study", href:"/consulting/sample-feasibility-study" },
  ]},
  { label:"Services", href:"/services", children:[
    { label:"Destination marketing", href:"/destination-marketing" },
    { label:"Fundraising events", href:"/events/fundraisers" },
    { label:"Ticketing (Townfetti)", href:"https://townfetti.com" },
    { label:"Event Operations", href:"/services#event-operations" },
    { label:"Campaign services", href:"/services#destination-marketing" },
    { label:"Media Buying", href:"/services#media-buying" },
  ]},
  { label:"Live now", href:"/live" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string|null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); setOpenMenu(null); }, []);

  return (
    <>
      <style>{`
        .nav-link:hover{color:#1D6FE0!important}
        .drop-item:hover{background:#F4F6F8!important;color:#0F1B2D!important}
        .mob-link:hover{color:#1D6FE0!important}
        *{box-sizing:border-box;margin:0;padding:0} a{text-decoration:none;color:inherit}
        @media(max-width:1099px){.nav-desktop{display:none!important}.nav-hamburger{display:flex!important}}
        @media(min-width:1100px){.nav-hamburger{display:none!important}}
      `}</style>

      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, height:64, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 clamp(16px,3vw,32px)", background:"rgba(255,255,255,0.96)", backdropFilter:"blur(12px)", borderBottom: scrolled||mobileOpen ? `1px solid ${BORDER}` : "1px solid transparent", fontFamily:FONT, transition:"border-color 0.3s ease" }}>
        <NavLogo priority/>

        {/* Desktop nav */}
        <div className="nav-desktop" style={{ display:"flex", gap:"0.25rem", alignItems:"center" }}>
          {NAV_ITEMS.map(item => (
            <div key={item.href} style={{ position:"relative" }}
              onMouseEnter={() => item.children && setOpenMenu(item.href)}
              onMouseLeave={() => setOpenMenu(null)}>
              <Link href={item.href} className="nav-link" style={{ fontSize:15, fontWeight:600, color:INK, padding:"8px 11px", borderRadius:8, display:"flex", alignItems:"center", gap:4, transition:"color 0.2s" }}>
                {item.label}
                {item.children && <span style={{ fontSize:9, opacity:0.5 }}>▾</span>}
              </Link>
              {item.children && openMenu===item.href && (
                <div style={{ position:"absolute", top:"100%", left:0, background:"#fff", border:`1px solid ${BORDER}`, borderRadius:14, padding:"0.5rem", minWidth:220, boxShadow:"0 18px 40px rgba(15,27,45,0.12)", zIndex:100 }}>
                  {item.children.map(child => (
                    <Link key={child.href} href={child.href} className="drop-item" style={{ display:"block", padding:"9px 14px", fontSize:14, fontWeight:500, color:MUTED, borderRadius:8, transition:"all 0.15s" }}>{child.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/#contact" style={{ fontSize:15, fontWeight:700, padding:"11px 20px", borderRadius:999, background:INK, color:"#fff", marginLeft:10 }}>Request a proposal</Link>
        </div>

        {/* Mobile hamburger */}
        <button className="nav-hamburger" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)} style={{ background:"#fff", border:"1px solid #D5DCE4", borderRadius:999, width:44, height:44, alignItems:"center", justifyContent:"center", cursor:"pointer", display:"none" }}>
          {mobileOpen
            ? <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="#0F1B2D" strokeWidth="2"/></svg>
            : <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d="M0 1h18M0 6h18M0 11h18" stroke="#0F1B2D" strokeWidth="2"/></svg>}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ position:"fixed", top:64, left:0, right:0, bottom:0, background:"#fff", zIndex:999, overflowY:"auto", padding:"1.5rem", fontFamily:FONT }}>
          {NAV_ITEMS.map(item => (
            <div key={item.href} style={{ marginBottom:"0.25rem" }}>
              <Link href={item.href} onClick={() => setMobileOpen(false)} className="mob-link" style={{ display:"block", padding:"14px 0", fontSize:20, fontWeight:800, color:INK, borderBottom:`1px solid ${BORDER}`, transition:"color 0.15s" }}>
                {item.label}
              </Link>
              {item.children && (
                <div style={{ padding:"0.5rem 0 0.75rem 1rem" }}>
                  {item.children.map(child => (
                    <Link key={child.href} href={child.href} onClick={() => setMobileOpen(false)} style={{ display:"block", padding:"8px 0", fontSize:15, color:MUTED, fontWeight:500 }}>{child.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div style={{ marginTop:"1.5rem" }}>
            <Link href="/#contact" onClick={() => setMobileOpen(false)} style={{ display:"block", textAlign:"center", fontSize:16, fontWeight:700, padding:"15px", borderRadius:999, background:INK, color:"#fff" }}>
              Request a proposal
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  const cols: { title: string; links: [string,string][] }[] = [
    { title:"Services", links:[["Event production","/events"],["Fundraising events","/events/fundraisers"],["Waterfront operations","/permanent"],["Seasonal events","/seasonal"],["Consulting","/consulting"],["Destination marketing","/destination-marketing"],["Ticketing (Townfetti)","https://townfetti.com"]] },
    { title:"Company", links:[["Our story","/#story"],["Our team","/#team"],["Case studies","/#work"],["For procurement","/#capabilities"],["Live now","/live"],["Contact","/#contact"]] },
  ];
  return (
    <footer style={{ background:"#fff", borderTop:`1px solid ${BORDER}`, fontFamily:FONT }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"48px clamp(20px,4vw,40px) 24px", display:"flex", flexWrap:"wrap", gap:32 }}>
        <div style={{ flex:"2 1 280px", minWidth:0 }}>
          <NavLogo/>
          <p style={{ fontSize:15, color:DIM, lineHeight:1.65, marginTop:"0.9rem", maxWidth:320 }}>Events, waterfront programs and planning for public spaces. Founded in Houston, Texas, in 2012.</p>
        </div>
        {cols.map(col => (
          <div key={col.title} style={{ flex:"1 1 160px", minWidth:0, display:"flex", flexDirection:"column", gap:8, fontSize:15 }}>
            <strong style={{ color:INK }}>{col.title}</strong>
            {col.links.map(([label,href]) => (
              <Link key={label} href={href} style={{ color:MUTED }}>{label}</Link>
            ))}
          </div>
        ))}
        <div style={{ flex:"1 1 200px", minWidth:0, display:"flex", flexDirection:"column", gap:8, fontSize:15 }}>
          <strong style={{ color:INK }}>Contact</strong>
          <a href="mailto:derrest@cityactivations.com" style={{ color:MUTED }}>derrest@cityactivations.com</a>
          <span style={{ color:MUTED }}>Houston, Texas</span>
        </div>
      </div>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"18px clamp(20px,4vw,40px) 32px", display:"flex", flexWrap:"wrap", justifyContent:"space-between", gap:8, fontSize:14, color:DIM }}>
        <span>© {new Date().getFullYear()} City Activations · FlowState Experiences LLC</span>
      </div>
    </footer>
  );
}

export function GradientBtn({ children, href, onClick, size="md" }: { children: React.ReactNode; href?: string; onClick?: () => void; size?: "sm"|"md"|"lg" }) {
  const pad = size==="lg"?"15px 28px":size==="sm"?"8px 16px":"12px 22px";
  const fs = size==="lg"?16:size==="sm"?13:15;
  const style: React.CSSProperties = { fontSize:fs, fontWeight:700, padding:pad, borderRadius:999, background:INK, color:"#fff", fontFamily:FONT, border:"none", display:"inline-block", cursor:"pointer" };
  if (href) return <Link href={href} style={style}>{children}</Link>;
  return <button onClick={onClick} style={style}>{children}</button>;
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize:14, fontWeight:700, color:BLUE, marginBottom:"0.6rem", fontFamily:FONT }}>{children}</div>;
}

export function SectionHeading({ children, light=false }: { children: React.ReactNode; light?: boolean }) {
  return <h2 style={{ ...DC, fontSize:"clamp(30px,4vw,48px)", lineHeight:1.1, letterSpacing:"-0.03em", color: light ? "#fff" : SAND, marginBottom:"1rem" }}>{children}</h2>;
}

const US_STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];
const INTEREST_OPTIONS = ["Consulting","Feasibility Study","Conversation Report","DMO Marketing","Urban Slide","Mud Run","Color Run","5K/Marathon","Triathlon","Convention","Trade Show","Crawfish Festival","Light Show","Movies on Lake","Donut Boat","Boat Rentals","Paddle Boards","Fundraiser","Street Closure","Ticketing","Staffing","Marketing"];

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function DatePicker({ value, onChange, inputStyle }: { value: string; onChange: (v: string) => void; inputStyle: React.CSSProperties }) {
  const now = new Date();
  const [month, setMonth] = useState(() => value ? String(parseInt(value.split("-")[1])) : "");
  const [day, setDay] = useState(() => value ? String(parseInt(value.split("-")[2])) : "");
  const [year, setYear] = useState(() => value ? value.split("-")[0] : "");

  const currentYear = now.getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear + i);

  const daysInMonth = (m: number, y: number) => new Date(y, m, 0).getDate();
  const maxDay = month && year ? daysInMonth(parseInt(month), parseInt(year)) : 31;
  const days = Array.from({ length: maxDay }, (_, i) => i + 1);

  const sel: React.CSSProperties = { ...inputStyle, cursor: "pointer", appearance: "none" as const, WebkitAppearance: "none" as const, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%234A5767' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 32 };

  const update = (m: string, d: string, y: string) => {
    if (m && d && y) {
      const dd = Math.min(parseInt(d), daysInMonth(parseInt(m), parseInt(y)));
      onChange(`${y}-${m.padStart(2,"0")}-${String(dd).padStart(2,"0")}`);
    } else {
      onChange("");
    }
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1.5fr", gap: 8 }}>
      <select aria-label="Month" style={sel} value={month} onChange={e => { setMonth(e.target.value); update(e.target.value, day, year); }}>
        <option value="">Month</option>
        {MONTHS.map((m, i) => <option key={m} value={String(i+1)}>{m}</option>)}
      </select>
      <select aria-label="Day" style={sel} value={day} onChange={e => { setDay(e.target.value); update(month, e.target.value, year); }}>
        <option value="">Day</option>
        {days.map(d => <option key={d} value={String(d)}>{d}</option>)}
      </select>
      <select aria-label="Year" style={sel} value={year} onChange={e => { setYear(e.target.value); update(month, day, e.target.value); }}>
        <option value="">Year</option>
        {years.map(y => <option key={y} value={String(y)}>{y}</option>)}
      </select>
    </div>
  );
}

export function EventInquiryForm({ defaultExperience, showInterests=false }: { defaultExperience?: string; showInterests?: boolean }) {
  const isFundraiser = defaultExperience === "Fundraiser";
  const [form, setForm] = useState({ name:"",email:"",phone:"",organization:"",city:"",state:"",event_date:"",budget_range:"",message:"",experience_interest: defaultExperience?[defaultExperience]:[] as string[], website:"" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|null>(null);
  const [startedAt] = useState(() => Date.now()); // time-trap: bots submit instantly
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) => setForm(f=>({...f,[k]:e.target.value}));
  const toggle = (v:string) => setForm(f=>({...f,experience_interest:f.experience_interest.includes(v)?f.experience_interest.filter(x=>x!==v):[...f.experience_interest,v]}));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError(null);
    try {
      const r = await fetch("/api/inquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ ...form, elapsed_ms: Date.now()-startedAt })});
      if (r.ok) { setSubmitted(true); return; }
      const d = await r.json().catch(()=>({}));
      setError(d.error || "Something went wrong. Please try again.");
    } catch {
      setError("We couldn't reach the server. Check your connection and try again.");
    } finally { setLoading(false); }
  };
  const today = new Date().toISOString().slice(0,10);
  const IS: React.CSSProperties = { width:"100%", boxSizing:"border-box", padding:"13px 14px", fontSize:16, borderRadius:12, border:"1px solid #C9D2DC", background:"#fff", color:INK, fontFamily:FONT };
  const LS: React.CSSProperties = { fontSize:14, fontWeight:600, color:INK, marginBottom:6, display:"block", fontFamily:FONT };
  const req = <span aria-hidden="true" style={{ color:ORANGE }}> *</span>;
  if (submitted) return (
    <div role="status" style={{ textAlign:"center", padding:"3rem 2rem", border:`1px solid ${BORDER}`, borderRadius:20, background:"#F4F6F8", fontFamily:FONT }}>
      <div style={{ ...DC, fontSize:36, color:INK, letterSpacing:"-0.02em", marginBottom:"0.75rem" }}>Thanks, we got it.</div>
      <p style={{ color:MUTED, margin:0 }}>Thanks, {form.name.split(" ")[0] || "friend"}. We&apos;ll reply to <strong style={{ color:SAND }}>{form.email}</strong> within 48 hours.</p>
    </div>
  );
  return (
    <form onSubmit={submit} noValidate={false} style={{ display:"flex", flexDirection:"column", gap:"1.25rem", fontFamily:FONT }}>
      {/* Honeypot: off-screen (not display:none, which many bots skip). Humans never see or tab to it. */}
      <div aria-hidden="true" style={{ position:"absolute", left:"-10000px", top:"auto", width:1, height:1, overflow:"hidden" }}>
        <label htmlFor="inq-website">Website</label>
        <input id="inq-website" type="text" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off"/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"1rem" }}>
        <div><label htmlFor="inq-name" style={LS}>Name{req}</label><input id="inq-name" required maxLength={100} autoComplete="name" style={IS} value={form.name} onChange={set("name")} placeholder="Alex Johnson"/></div>
        <div><label htmlFor="inq-email" style={LS}>Work email{req}</label><input id="inq-email" required type="email" maxLength={200} autoComplete="email" inputMode="email" style={IS} value={form.email} onChange={set("email")} placeholder={isFundraiser ? "alex@nonprofit.org" : "alex@city.gov"}/></div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"1rem" }}>
        <div><label htmlFor="inq-phone" style={LS}>Phone</label><input id="inq-phone" type="tel" maxLength={30} autoComplete="tel" inputMode="tel" style={IS} value={form.phone} onChange={set("phone")} placeholder="(555) 000-0000"/></div>
        <div><label htmlFor="inq-org" style={LS}>Organization</label><input id="inq-org" maxLength={200} autoComplete="organization" style={IS} value={form.organization} onChange={set("organization")} placeholder={isFundraiser ? "Your organization" : "City of Fredericksburg"}/></div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:"1rem" }}>
        <div><label htmlFor="inq-city" style={LS}>City{req}</label><input id="inq-city" required maxLength={100} autoComplete="address-level2" style={IS} value={form.city} onChange={set("city")} placeholder="Houston"/></div>
        <div><label htmlFor="inq-state" style={LS}>State{req}</label>
          <select id="inq-state" required autoComplete="address-level1" style={{...IS,cursor:"pointer"}} value={form.state} onChange={set("state")}>
            <option value="">—</option>{US_STATES.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:"1rem" }}>
        <div>
          <label style={LS}>Target event date</label>
          <DatePicker value={form.event_date} onChange={v => setForm(f=>({...f,event_date:v}))} inputStyle={IS} />
        </div>
        <div><label htmlFor="inq-budget" style={LS}>Budget range</label>
          <select id="inq-budget" style={{...IS,cursor:"pointer"}} value={form.budget_range} onChange={set("budget_range")}>
            <option value="">Not sure yet</option><option>Under $25K</option><option>$25K–$50K</option><option>$50K–$100K</option><option>$100K+</option>
          </select>
        </div>
      </div>
      {showInterests && (
        <fieldset style={{ border:"none", padding:0, margin:0 }}>
          <legend style={LS}>What are you interested in?</legend>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {INTEREST_OPTIONS.map(v=>{const a=form.experience_interest.includes(v);return(
              <button type="button" key={v} aria-pressed={a} onClick={()=>toggle(v)} style={{ fontSize:14, padding:"8px 14px", borderRadius:999, cursor:"pointer", background:a?INK:"#fff", color:a?"#fff":MUTED, border:`1px solid ${a?INK:"#C9D2DC"}`, fontFamily:"inherit", transition:"all 0.15s" }}>{a?"✓ ":""}{v}</button>
            );})}
          </div>
        </fieldset>
      )}
      <div><label htmlFor="inq-msg" style={LS}>{isFundraiser ? "What are you raising money for?" : "Tell us about your vision"}</label>
        <textarea id="inq-msg" maxLength={2000} style={{...IS,minHeight:110,resize:"vertical"}} value={form.message} onChange={set("message")} placeholder={isFundraiser ? "Tell us about your cause, net fundraising goal, expected turnout and where you need help." : "Where would it happen, when, and what are you imagining?"}/>
      </div>
      {error && <p role="alert" style={{ margin:0, padding:"10px 14px", borderRadius:10, background:"#FDEBDF", border:"1px solid #F5C3A5", color:INK, fontSize:14 }}>{error} You can also email <a href="mailto:derrest@cityactivations.com" style={{ color:SAND, textDecoration:"underline" }}>derrest@cityactivations.com</a>.</p>}
      <button type="submit" disabled={loading} aria-busy={loading} style={{ fontSize:16, fontWeight:700, padding:"15px", borderRadius:999, border:"none", cursor:loading?"wait":"pointer", background:loading?"#5B6878":INK, color:"#fff", fontFamily:FONT }}>
        {loading?"Sending...":"Send request"}
      </button>
      <p style={{ margin:0, fontSize:12, color:DIM, textAlign:"center" }}>We reply within 48 hours. No spam, ever.</p>
    </form>
  );
}
