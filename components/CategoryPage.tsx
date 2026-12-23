"use client";
import { SiteNav, SiteFooter, GradientBtn, DC, BLUE, NAVY, NAVY_MID, SAND, MUTED } from "@/components/shared";
import Link from "next/link";

export type ActivationItem = {
  title: string;
  href: string;
  cat: string;
  img: string;
  color: string;
  tagline: string;
  desc: string;
  includes?: string[];
};

type Props = {
  eyebrow: string;
  headline: string;
  subline: string;
  heroImg: string;
  items: ActivationItem[];
  formTitle?: string;
};

export default function CategoryPage({ eyebrow, headline, subline, heroImg, items, formTitle }: Props) {
  const sentence = (t: string) => t === t.toUpperCase() ? t.charAt(0) + t.slice(1).toLowerCase() : t;
  return (
    <div style={{ fontFamily: "'Manrope',sans-serif", background: NAVY, color: SAND }}>
      <style>{`.cat-card img{transition:transform .5s ease}.cat-card:hover img{transform:scale(1.05)}@media(prefers-reduced-motion:reduce){.cat-card img{transition:none}}`}</style>
      <SiteNav/>

      {/* Hero */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px clamp(10px,2vw,24px) 0", boxSizing: "border-box" }}>
        <section style={{ minHeight: 440, position: "relative", display: "flex", alignItems: "flex-end", borderRadius: "clamp(16px,2vw,24px)", overflow: "hidden", background: SAND }}>
          <img src={heroImg} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}/>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,18,32,0.1) 0%, rgba(10,18,32,0.55) 50%, rgba(10,18,32,0.9) 100%)" }}/>
          <div style={{ position: "relative", zIndex: 2, padding: "clamp(24px,5vw,56px)", maxWidth: 760 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#9CC4FF", marginBottom: 8 }}>{sentence(eyebrow)}</div>
            <h1 style={{ ...DC, fontSize: "clamp(36px,6vw,64px)", lineHeight: 1.05, letterSpacing: "-0.035em", marginBottom: "0.75rem", color: "#fff" }}>{sentence(headline)}</h1>
            <p style={{ fontSize: 18, color: "#DCE3EC", maxWidth: 560, lineHeight: 1.6 }}>{subline}</p>
          </div>
        </section>
      </div>

      {/* Grid */}
      <section style={{ padding: "clamp(56px,8vw,96px) clamp(20px,4vw,40px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,300px),1fr))", gap: "28px 24px" }}>
            {items.map(item => (
              <Link key={item.href} href={item.href} className="cat-card" style={{ display: "flex", flexDirection: "column", color: SAND }}>
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden", position: "relative", borderRadius: 18 }}>
                  <img src={item.img} alt={item.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}/>
                  <span style={{ position: "absolute", top: 14, left: 14, fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 999, color: SAND, background: "rgba(255,255,255,0.92)", textTransform: "capitalize" }}>{item.cat.toLowerCase()}</span>
                </div>
                <h3 style={{ ...DC, fontSize: 22, letterSpacing: "-0.02em", marginTop: 16 }}>{item.title}</h3>
                <p style={{ fontSize: 15, color: SAND, fontWeight: 600, marginTop: 4 }}>{item.tagline}</p>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.6, marginTop: 6, flex: 1 }}>{item.desc}</p>
                <span style={{ fontSize: 15, fontWeight: 700, color: BLUE, marginTop: 10 }}>View details →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 clamp(20px,4vw,40px) clamp(56px,8vw,96px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", borderRadius: 20, background: NAVY_MID, padding: "clamp(28px,5vw,56px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
          <div style={{ maxWidth: 620 }}>
            <h2 style={{ ...DC, fontSize: "clamp(26px,3.5vw,40px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>{sentence(formTitle || "Host one in your city")}</h2>
            <p style={{ fontSize: 17, color: MUTED, marginTop: 8 }}>Tell us about your site, dates and goals.</p>
          </div>
          <GradientBtn href="/#contact" size="lg">Request a proposal</GradientBtn>
        </div>
      </section>

      <SiteFooter/>
    </div>
  );
}
