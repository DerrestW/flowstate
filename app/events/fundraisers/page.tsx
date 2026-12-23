import Link from "next/link";
import ActivationPageDynamic from "@/components/ActivationPageDynamic";
import RecapLinks from "@/components/RecapLinks";
import { siteMetadata } from "@/lib/siteMetadata";
import TicketGoal from "./TicketGoal";
import styles from "./page.module.css";

export const metadata = siteMetadata({
  path: "/events/fundraisers",
  title: "Fundraising Event Management | City Activations",
  description: "Plan a charity run, street slide or community fundraiser. We help nonprofits manage sponsor benefits, registration, volunteers and event day.",
});

export default function Fundraisers() {
  return (
    <ActivationPageDynamic
      slug="fundraisers"
      title="Fundraising event management"
      cat="FOR NONPROFITS"
      catColor="#C2410C"
      tagline="Get help with registration, sponsors and volunteers, or have us run the whole event."
      heroImg="/email/slide-aerial.jpg"
      heroAlt="Aerial view of The Urban Slide stretching down a downtown street"
      about="How much should your organization keep after expenses? We work backward from that goal to compare ticket prices, sponsor commitments and the number of guests your site can hold. Choose a charity run, a street slide or an event you already host."
      includes={[
        "Budget and ticket targets",
        "Sponsor packages and benefits",
        "Registration and guest emails",
        "Local business promotions",
        "Volunteer shifts and check-in",
        "Site setup and event crews",
        "Sponsor signs and follow-up",
        "Sales and expense recap",
      ]}
      pricing="By scope"
      parentHref="/events"
      parentLabel="Events"
      service={{
        overview: "Start with what your cause needs",
        action: "Plan a fundraiser",
        interest: "Fundraiser",
        story: "See Hill City Slide",
        storyHref: "#lynchburg",
      }}
    >
      <section id="lynchburg" className={styles.story} aria-labelledby="lynchburg-heading">
        <div className={styles.kicker}>Lynchburg, Virginia · 2024 and 2025</div>
        <h2 id="lynchburg-heading">A waterslide for United Way</h2>
        <p>
          United Way of Central Virginia turned Church Street into a 700-foot waterslide for Hill City Slide.
          The fundraiser supported <a href="https://business.lynchburgregion.org/news/details/news-release-7-22-2025">United Way and its local partner agencies</a>.
          A wristband gave riders two hours of unlimited trips down the hill.
        </p>
        <p>
          Our Urban Slide crew supplied the slide. We also worked with event coordinator Tabitha Abbott on a
          promo video and a ticket-holder email. Riders could show their wristbands for
          {" "}<Link href="/destination-marketing#lynchburg">deals at a downtown arcade and café</Link>.
        </p>
        <p className={styles.result}>
          <strong>More than 2,000 people came downtown</strong> for the 2024 fundraiser, according to the
          {" "}<a href="https://downtownlynchburg.com/files/2024-annual-report.pdf#page=5">Downtown Lynchburg Association</a>.
          United Way brought it back for three days in 2025.
        </p>
        <RecapLinks city="lynchburg" />
      </section>
      <TicketGoal />
    </ActivationPageDynamic>
  );
}
