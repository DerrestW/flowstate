"use client";
import { useState, useEffect } from "react";
import { SiteNav, SiteFooter, DC, GRAD, BLUE, ORANGE, NAVY, NAVY_MID, NAVY_CARD, SAND, MUTED, DIM, BORDER, EventInquiryForm } from "@/components/shared";
import Link from "next/link";

type StaticFallback = {
  title: string; cat: string; catColor: string; tagline: string;
  heroImg: string; heroAlt?: string; galleryImgs?: string[]; videoId?: string;
  about: string; includes: string[]; capacity?: string;
  duration?: string; pricing?: string; parentHref: string;
  parentLabel: string; stats?: { value: string; label: string }[];
  slug: string;
  example?: { result: string; context: string };
  service?: { overview: string; action: string; interest: string; story: string; storyHref: string };
  children?: React.ReactNode;
};

// The catalog still contains the original starter copy and gallery for these
// pages. Ignore only those values so new catalog edits still take precedence.
const retiredDefaults: Record<string, { images: string[]; copy: string[] }> = {
  fundraisers: {
    images: ["/img-fundraiser.png"],
    copy: [
      "Fundraisers",
      "Raise more. Give more.",
      "Custom fundraising activations that break attendance and donation records.",
    ],
  },
  "urban-slide": {
    images: ["/img-urban-slide.png", "/img-urban-slide-splash.png"],
    copy: [
      "1,000 feet of pure summer",
      "Our flagship activation. A 1,000-foot modular water slide that shuts down streets and opens up cities. The most-photographed day of the summer — fully managed from permits to teardown.",
    ],
  },
  "color-run": {
    images: ["/img-color-run-1.png", "/img-color-run-2.png"],
    copy: [
      "5K color powder runs that turn your city into a living rainbow. Family-friendly, photogenic, and a social media magnet.",
      "5K color powder runs that turn your city into a living rainbow. Family-friendly, photogenic, and a social media magnet that drives thousands.",
    ],
  },
};

export default function ActivationPageDynamic(fallback: StaticFallback) {
  const { service, children } = fallback;
  const [data, setData] = useState(fallback);
  const [activeImg, setActiveImg] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/experiences?slug=${fallback.slug}`)
      .then(r => r.json())
      .then(exp => {
        if (!exp || !exp.title) return;
        const retired = retiredDefaults[fallback.slug];
        const currentPhoto = (photo: unknown): photo is string =>
          typeof photo === "string" && !!photo.trim() && !retired?.images.includes(photo.trim());
        const currentText = (copy?: string) => copy && !retired?.copy.includes(copy.trim()) ? copy : undefined;
        const gallery: string[] = Array.isArray(exp.gallery_images) ? exp.gallery_images.filter(currentPhoto) : [];
        const hero = currentPhoto(exp.hero_image) ? exp.hero_image : gallery[0];
        setData(prev => {
          // Extract YouTube video ID from URL
          let videoId = prev.videoId;
          if (exp.video_url) {
            const match = exp.video_url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
            if (match) videoId = match[1];
          }
          return ({
          ...prev,
          videoId,
          title: currentText(exp.title) || prev.title,
          tagline: currentText(exp.tagline) || prev.tagline,
          about: currentText(exp.long_description || exp.description) || prev.about,
          heroImg: hero || prev.heroImg,
          galleryImgs: gallery.length ? gallery : hero ? [hero] : prev.galleryImgs,
          capacity: (exp.capacity_min && exp.capacity_max)
            ? `${Number(exp.capacity_min).toLocaleString()}–${Number(exp.capacity_max).toLocaleString()} people`
            : prev.capacity,
          duration: exp.duration || prev.duration,
          pricing: exp.price_starting
            ? `From $${Number(exp.price_starting).toLocaleString()} ${exp.price_unit || "per event"}`
            : prev.pricing,
          // Use DB includes if they exist and have content
          includes: (exp.includes && Array.isArray(exp.includes) && exp.includes.filter((s:string)=>s.trim()).length > 0)
            ? exp.includes.filter((s:string)=>s.trim())
            : prev.includes,
        }); });
      })
      .catch(() => {}) // Silently fall back to hardcoded data if Supabase is unavailable
      .finally(() => setLoading(false));
  }, [fallback.slug]);

  const allImgs = Array.isArray(data.galleryImgs) && data.galleryImgs.length ? data.galleryImgs : [data.heroImg];

  const activePhoto = allImgs[activeImg] || allImgs[0];
  return (
    <div style={{ fontFamily:"'Manrope',sans-serif", background:NAVY, color:SAND }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0} a{text-decoration:none;color:inherit}
        @media(max-width:768px){
          .act-layout{grid-template-columns:minmax(0,1fr)!important}
          .act-service{gap:1.25rem!important}
          .act-service .act-description{display:contents}
          .act-service .act-sidebar{grid-row:2}
          .act-service .act-photos > div{margin-bottom:0!important}
          .act-sidebar{position:static!important}
          .act-includes{grid-template-columns:1fr!important}
          .act-stats{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}
          .act-stats > div{padding:16px 8px!important}
        }
        @media(max-width:420px){
          .act-stats{grid-template-columns:minmax(0,1fr)!important}
          .act-stats > div{display:grid;grid-template-columns:5rem 1fr;align-items:center;gap:16px;text-align:left!important;padding:10px 16px!important}
          .act-stats > div > div:first-child{font-size:24px!important}
        }
      `}</style>
      <SiteNav/>
      {videoOpen && data.videoId && (
        <div onClick={()=>setVideoOpen(false)} style={{ position:"fixed", inset:0, background:"rgba(10,18,32,0.92)", zIndex:9999, display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem" }}>
          <div onClick={e=>e.stopPropagation()} style={{ width:"100%", maxWidth:900, position:"relative" }}>
            <button aria-label="Close video" onClick={()=>setVideoOpen(false)} style={{ position:"absolute", top:-44, right:0, background:"none", border:"none", color:"#fff", fontSize:28, cursor:"pointer" }}>✕</button>
            <div style={{ position:"relative", paddingBottom:"56.25%", height:0, borderRadius:16, overflow:"hidden" }}>
              <iframe src={`https://www.youtube.com/embed/${data.videoId}?autoplay=1`} style={{ position:"absolute", top:0, left:0, width:"100%", height:"100%", border:"none" }} allow="autoplay; fullscreen" allowFullScreen/>
            </div>
          </div>
        </div>
      )}

      <div style={{ paddingTop:72 }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"1.5rem 1.5rem 0" }}>
          <Link href={data.parentHref} style={{ fontSize:14, color:BLUE, fontWeight:600, display:"inline-flex", alignItems:"center", gap:6 }}>← {data.parentLabel}</Link>
        </div>

        <div style={{ maxWidth:1100, margin:"0 auto", padding:"1.5rem 1.5rem 0", display:"grid", gridTemplateColumns:"minmax(0,1fr) 360px", gap:"3rem", alignItems:"start" }} className={service ? "act-layout act-service" : "act-layout"}>
          {/* Left */}
          <div className="act-description">
            <div className="act-photos">
              <div style={{ position:"relative", borderRadius:18, overflow:"hidden", height:"clamp(260px,45vw,440px)", marginBottom:"0.75rem" }}>
                <img src={activePhoto} alt={activePhoto === fallback.heroImg && fallback.heroAlt ? fallback.heroAlt : data.title} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                {!service && <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(17,24,39,0.6) 0%, transparent 60%)" }}/>}
                {data.videoId && (
                  <button onClick={()=>setVideoOpen(true)} style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:60, height:60, borderRadius:"50%", background:"rgba(255,255,255,0.15)", border:"2px solid rgba(255,255,255,0.5)", backdropFilter:"blur(8px)", cursor:"pointer", fontSize:20, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}>▶</button>
                )}
                {!service && <span style={{ position:"absolute", bottom:16, left:16, fontSize:12, fontWeight:700, padding:"5px 12px", borderRadius:999, color:"#0F1B2D", background:"rgba(255,255,255,0.92)", textTransform:"capitalize" }}>{data.cat.toLowerCase()}</span>}
              </div>
              {allImgs.length > 1 && (
                <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:"2.5rem" }}>
                  {allImgs.map((img,i) => (
                    <button key={i} type="button" aria-label={`Show photo ${i+1} of ${allImgs.length}`} aria-pressed={activeImg===i} onClick={()=>setActiveImg(i)} style={{ width:80, height:60, borderRadius:8, overflow:"hidden", cursor:"pointer", border:`2px solid ${activeImg===i?BLUE:"transparent"}`, transition:"border-color 0.15s", flexShrink:0 }}>
                      <img src={img} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div>
              <h2 style={{ ...DC, fontSize:28, lineHeight:1.2, letterSpacing:"-0.02em", marginBottom:"0.75rem", marginTop:"1.5rem" }}>{service?.overview ?? "About this activation"}</h2>
              <p style={{ fontSize:17, color:MUTED, lineHeight:1.75, marginBottom:data.example ? "1rem" : "2.5rem" }}>{data.about}</p>
              {data.example && (
                <div style={{ borderLeft: "3px solid #1D6FE0", paddingLeft: 16, marginBottom: "2.5rem" }}>
                  <strong style={{ fontSize: 19, lineHeight: 1.35 }}>{data.example.result}</strong>
                  <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.55, marginTop: 6 }}>{data.example.context}</p>
                </div>
              )}

              <h2 style={{ ...DC, fontSize:24, letterSpacing:"-0.02em", marginBottom:"1rem" }}>{service ? "What we can manage" : "What’s included"}</h2>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:"0.75rem", marginBottom:"2.5rem" }} className="act-includes">
                {data.includes.map(inc => (
                  <div key={inc} style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px", background:NAVY_MID, borderRadius:12 }}>
                    <span aria-hidden="true" style={{ color:BLUE, fontSize:14, fontWeight:800, flexShrink:0 }}>✓</span>
                    <span style={{ fontSize:15, color:SAND, fontWeight:500 }}>{inc}</span>
                  </div>
                ))}
              </div>

              {data.stats && data.stats.length > 0 && (
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))", gap:"1rem" }} className="act-stats">
                  {data.stats.map(s => (
                    <div key={s.label} style={{ padding:"1.25rem 0.75rem", background:NAVY_CARD, borderRadius:14, border:`1px solid ${BORDER}`, textAlign:"center" }}>
                      <div style={{ ...DC, fontSize:"clamp(22px,3vw,28px)", color:SAND, letterSpacing:"-0.02em" }}>{s.value}</div>
                      <div style={{ fontSize:13, color:DIM, fontWeight:600, marginTop:2 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              )}
              {children}
            </div>
          </div>

          {/* Sidebar */}
          <div className="act-sidebar" style={{ position:"sticky", top:88 }}>
            <div style={{ background:"#fff", borderRadius:18, padding:"1.75rem", border:`1px solid ${BORDER}`, boxShadow:"0 18px 40px rgba(15,27,45,0.08)" }}>
              <span style={{ fontSize:13, fontWeight:700, padding:"4px 12px", borderRadius:999, background:"#E8F1FD", color:BLUE, marginBottom:"1rem", display:"inline-block", textTransform:"capitalize" }}>{data.cat.toLowerCase()}</span>
              <h1 style={{ ...DC, fontSize:service ? "clamp(28px,3vw,31px)" : "clamp(28px,3vw,38px)", lineHeight:1.05, letterSpacing:"-0.03em", marginBottom:"0.5rem" }}>{data.title}</h1>
              <p style={{ fontSize:16, color:MUTED, marginBottom:"1.5rem" }}>{data.tagline}</p>

              {([data.capacity&&["Capacity",data.capacity], data.duration&&["Duration",data.duration], data.pricing&&["Pricing",data.pricing]] as ([string,string]|false)[]).filter((x): x is [string,string] => !!x).map(([label,value]) => (
                <div key={label} style={{ display:"flex", justifyContent:"space-between", gap:12, padding:"0.75rem 0", borderTop:`1px solid ${BORDER}` }}>
                  <span style={{ fontSize:14, fontWeight:600, color:DIM }}>{label}</span>
                  <span style={{ fontSize:14, fontWeight:700, color:SAND, textAlign:"right" }}>{value}</span>
                </div>
              ))}

              <div style={{ marginTop:"1.5rem", display:"flex", flexDirection:"column", gap:10 }}>
                <a href="#inquiry" style={{ display:"block", textAlign:"center", fontSize:16, fontWeight:700, padding:"14px", borderRadius:999, background:SAND, color:"#fff" }}>{service?.action ?? "Request a proposal"}</a>
                <a href={service?.storyHref ?? "/#contact"} style={{ display:"block", textAlign:"center", fontSize:15, fontWeight:700, padding:"13px", borderRadius:999, border:"1px solid #C9D2DC", color:SAND }}>{service?.story ?? "Ask a question"}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Inquiry form */}
        <section id="inquiry" style={{ padding:"5rem 1.5rem", background:NAVY_MID, marginTop:"4rem" }}>
          <div style={{ maxWidth:720, margin:"0 auto", background:"#fff", border:`1px solid ${BORDER}`, borderRadius:20, padding:"clamp(20px,4vw,40px)" }}>
            <div style={{ marginBottom:"2.5rem" }}>
              <div style={{ fontSize:14, fontWeight:700, color:BLUE, marginBottom:8 }}>{service ? "Request a proposal" : "Book this activation"}</div>
              <h2 style={{ ...DC, fontSize:"clamp(28px,4vw,44px)", lineHeight:1.1, letterSpacing:"-0.03em" }}>{service?.action ?? `Host ${data.title} in your city`}</h2>
            </div>
            <EventInquiryForm defaultExperience={service?.interest ?? data.title}/>
          </div>
        </section>
      </div>

      <SiteFooter/>
    </div>
  );
}
