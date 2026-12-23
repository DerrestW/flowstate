import Link from "next/link";
import { Cover } from "@/components/Cover";
import RecapLinks from "@/components/RecapLinks";
import { SiteNav, SiteFooter } from "@/components/shared";
import { siteMetadata } from "@/lib/siteMetadata";
import { reportPath } from "@/lib/conversationReport";
import styles from "./page.module.css";

export const metadata = siteMetadata({
  path: "/destination-marketing",
  title: "Destination Marketing for Cities & DMOs | City Activations",
  description: "See how Lynchburg wristband deals, an Austin cruise giveaway and a Roanoke TV partnership connected local events with visitors.",
  preview: "destination-marketing",
});

const services = [
  ["Social listening & city branding", "We look for questions visitors ask and places residents recommend. We turn those findings into a campaign theme, sample headlines and a guide to using your city’s brand across partner channels."],
  ["Local media & creators", "We pitch local newsrooms, plan paid station promotions and manage influencer outreach, contracts, creative briefs, approvals and usage rights. You see which placements are paid and which are editorial."],
  ["Paid media & reporting", "We manage search and social budgets, test messages and tag each partner’s links. A board report separates exposure, booking activity and merchant redemptions where partners can supply them."],
];

export default function DestinationMarketing() {
  return (
    <>
      <SiteNav />
      <main className={styles.main}>
        <Cover
          title="Destination marketing for cities"
          description="Give visitors a plan for the whole day, from the first ticket to the last stop downtown."
          photo="/events/lake-austin-lights/hero.jpg"
          alt="A boat under the holiday light tunnel at Lake Austin Lights"
        >
          <a href="#examples">See the campaigns</a>
          <Link href="/#contact">Plan a campaign</Link>
        </Cover>

        <section className={styles.wrap} id="examples" aria-labelledby="examples-title">
          <div className={styles.kicker}>Local promotions</div>
          <h2 id="examples-title">How we promoted events in three cities</h2>
          <article className={styles.example} id="lynchburg">
            <div>
              <div className={styles.place}>Lynchburg, VA · 2024–25</div>
              <h3>A wristband for the rest of the day</h3>
            </div>
            <div className={styles.copy}>
              <p>United Way of Central Virginia brought The Urban Slide to Church Street for its <Link href="/events/fundraisers#lynchburg">Hill City Slide fundraiser</Link>. We worked with event coordinator Tabitha Abbott on a branded promo video and delivered a second cut her team could update with its own text.</p>
              <p>We also helped refine the ticket-holder email. Alongside riding tips, guests found a reason to stay downtown. Their wristbands unlocked $5 admission at Super Rad Arcade and 10% off at Marigold Cafe.</p>
              <p className={styles.fact}><strong>More than 2,000 people came downtown</strong> in 2024, according to the <a href="https://downtownlynchburg.com/files/2024-annual-report.pdf#page=5" aria-label="Downtown Lynchburg Association, 2024 annual report, page 5 (PDF)">Downtown Lynchburg Association</a>, the promotion partner. The slide <a href="https://www.liberty.edu/champion/2025/08/30/hill-city-slide-brings-central-virginia-families-together-for-summer-fun/">returned in 2025</a>.</p>
              <RecapLinks city="lynchburg" />
            </div>
          </article>

          <article className={styles.example} id="austin">
            <div>
              <div className={styles.place}>Austin, TX · 2026</div>
              <h3>A holiday guide and a cruise giveaway</h3>
            </div>
            <div className={styles.copy}>
              <p>Our team runs <a href="https://www.thingstodoinaustin.com/">ThingsToDoInAustin.com</a> and <a href="https://www.instagram.com/doingthingsinaustin/">@doingthingsinaustin</a> on Instagram. We featured Lake Austin Lights in our holiday guide so people comparing attractions could see what a night on the water looks like.</p>
              <p className={styles.fact}>We offered <strong>five pairs of cruise tickets</strong> and sent newsletter readers to Instagram to enter the giveaway.</p>
              <div className={styles.links}>
                <a href="https://www.thingstodoinaustin.com/guides/austin-christmas-lights">Read the holiday guide</a>
                <a href="https://www.instagram.com/p/Df0KmzZyoRi/">See the giveaway</a>
              </div>
            </div>
          </article>

          <article className={styles.example} id="roanoke">
            <div>
              <div className={styles.place}>Roanoke, VA · 2025</div>
              <h3>Local TV put the host on the air</h3>
            </div>
            <div className={styles.copy}>
              <p>Downtown Roanoke, Inc. teamed up with sponsor WDBJ7 for Star City Slide on the Second Street Bridge. We supplied The Urban Slide and advised the host on when to promote ticket price changes and how to involve local creators.</p>
              <p className={styles.fact}>Downtown Roanoke’s marketing director, Joya Garris, made <strong>two local TV appearances</strong> to explain the event on <em>Here @ Home</em> and <em>7@four</em>.</p>
              <div className={styles.links}>
                <a href="https://www.downtownroanoke.org/news-item/new-fundraiser-makes-a-splash-downtown">Read the host’s story</a>
                <a href="https://www.wdbj7.com/2025/05/15/star-city-slide-set-open-june/">See WDBJ7 coverage</a>
              </div>
            </div>
          </article>
        </section>

        <section className={styles.services} aria-labelledby="services-title">
          <div className={styles.wrap}>
            <div className={styles.kicker}>For destination marketing organizations (DMOs)</div>
            <h2 id="services-title">What we can do for your city</h2>
            <div className={styles.grid}>
              {services.map(([title, copy]) => (
                <div key={title}><h3>{title}</h3><p>{copy}</p></div>
              ))}
            </div>
            <Link className={styles.primary} href="/#contact">Discuss your campaign <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className={styles.sample} aria-labelledby="sample-title">
          <div className={styles.wrap}>
            <div className={styles.kicker}>Sample campaign theme · Lake Austin</div>
            <h2 id="sample-title">Lake Austin after dark</h2>
            <p>Should the first ad show a boat entering the lights, or how easy it is to plan a group outing? Our sample report uses public conversations and Austin Rental Boats search data to propose a test.</p>
            <Link className={styles.primary} href={reportPath}>Explore the sample report <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
