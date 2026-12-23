"use client";

import { useRef, useState } from "react";
import styles from "./HostQuotes.module.css";

type Quote = { quote: string; by: string; role: string; organization: string };

export default function HostQuotes({ quotes }: { quotes: Quote[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function move(direction: number) {
    const row = track.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const next = (active + direction + quotes.length) % quotes.length;
    row.scrollTo({ left: (row.children[next] as HTMLElement).offsetLeft });
  }

  return (
    <section
      id="hosts" aria-labelledby="partners" className={styles.hosts}
      onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className={styles.eyebrow}>The Urban Slide</div>
      <h2 id="partners">What our hosts say.</h2>
      <div
        ref={track} id="host-quotes" className={styles.track}
        onScroll={event => {
          const row = event.currentTarget;
          const range = row.scrollWidth - row.clientWidth;
          const progress = range > 0 ? Math.min(1, Math.max(0, row.scrollLeft / range)) : 0;
          setActive(Math.round(progress * (quotes.length - 1)));
        }}
      >
        {quotes.map(({ quote, by, role, organization }) => (
          <figure key={by}>
            <blockquote>“{quote}”</blockquote>
            <figcaption><strong>{by}</strong>{role}<br />{organization}</figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous host quote" aria-controls="host-quotes" onClick={() => move(-1)}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path d="M16 10H4m5-5-5 5 5 5" /></svg>
        </button>
        <span aria-live="polite" aria-atomic="true">
          <span aria-hidden="true">{active + 1} / {quotes.length}</span>
          <span className={styles.reader}>Quote {active + 1} of {quotes.length}. {quotes[active].by}. {quotes[active].quote}</span>
        </span>
        <button type="button" aria-label="Next host quote" aria-controls="host-quotes" onClick={() => move(1)}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
        </button>
      </div>
    </section>
  );
}
