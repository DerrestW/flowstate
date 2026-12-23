import Image from "next/image";
import Link from "next/link";
import { SiteNav, SiteFooter } from "@/components/shared";
import ReportDownload from "@/components/ReportDownload";
import { reportCover, reportPath, reportPdf } from "@/lib/conversationReport";
import { siteMetadata } from "@/lib/siteMetadata";
import styles from "./page.module.css";

export const metadata = siteMetadata({
  path: reportPath,
  preview: "lake-austin",
  title: "Lake Austin Conversation Report | City Activations",
  description: "Download a 10-page sample with visitor questions, Austin Rental Boats search trends and a proposed holiday campaign for Lake Austin Lights.",
});

const findings = [
  ["What visitors ask", "A group organizer needed a boat for 12. Another group needed help distinguishing Lake Austin from Lake Travis. Ask for the lake, date and group size before showing boat options."],
  ["When to publish", "Google Search clicks to Austin Rental Boats for “lake austin lights” rose from 349 in October to about 3,300 in November 2026. Have the guide ready in October and measure bookings separately."],
  ["What to change", "The shared cruise and private Duffy boat have different check-in points. Send each guest the directions for their boat. Track arrival questions per 100 reservations to see if the change helps."],
];

export default function LakeAustinReport() {
  return (
    <>
      <SiteNav />
      <main className={styles.main}>
        <div className={styles.hero}>
          <div className={styles.intro}>
            <div>
              <Link href="/consulting#research" className={styles.back}>← Conversation reports</Link>
              <div className={styles.kicker}>Sample report · December 2026</div>
              <h1>Lake Austin conversation report</h1>
              <p>Where do we board? Which boat fits our group? See how questions like these can shape a holiday campaign and help visitors book the right cruise.</p>
              <ReportDownload />
            </div>
            <a className={styles.cover} href={reportPdf} aria-label="Open the Lake Austin conversation report as a PDF">
              <Image priority src={reportCover} alt="Lake Austin report cover with the Pennybacker Bridge and a boat" width={812} height={1050} sizes="(max-width: 760px) 242px, 351px" />
            </a>
          </div>
        </div>
        <section className={styles.body}>
          <div className={styles.kicker}>Inside the report</div>
          <h2>Three decisions for the next season</h2>
          <dl>
            {findings.map(([question, example]) => (
              <div className={styles.row} key={question}>
                <dt>{question}</dt>
                <dd>{example}</dd>
              </div>
            ))}
          </dl>
          <aside className={styles.note}>
            <h3>About the data</h3>
            <p>This independent sample uses ten selected public discussions, local coverage, visitor guides and Google Search Console data from Austin Rental Boats. The clicks measure search traffic. They don’t identify unique visitors, ticket purchases or the impact of a campaign.</p>
            <p>Our team is affiliated with Austin Rental Boats and Things To Do in Austin. We used AI to help review public material. The sample includes no Brandwatch or Tubular exports. The campaign is a proposal, and no city commissioned this study.</p>
          </aside>
          <ReportDownload />
          <div className={styles.links}>
            <Link href="/consulting#consult">Request a report for your city →</Link>
            <Link href="/destination-marketing">See local promotion examples →</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
