"use client";

import { useState } from "react";
import styles from "./page.module.css";

const fields = [
  ["goal", "Net fundraising goal"],
  ["cost", "Fixed event costs"],
  ["sponsors", "Cash sponsorships"],
  ["ticket", "Net amount per ticket"],
] as const;
const example = { goal: "5000", cost: "8000", sponsors: "3000", ticket: "25" };

export default function TicketGoal() {
  const [values, setValues] = useState(example);
  const [goal, cost, sponsors, ticket] = fields.map(([name]) => {
    const raw = values[name].trim().replace(/^\$\s*/, "");
    const value = /^\d{1,3}(,\d{3}){1,2}(\.\d{0,2})?$/.test(raw) ? raw.replace(/,/g, "") : raw;
    // Work in cents so exact multiples do not round up to an extra ticket.
    return /^(?:\d{1,9}(?:\.\d{0,2})?|\.\d{1,2})$/.test(value)
      ? Math.round(Number(value) * 100) : NaN;
  });
  const needed = Math.max(0, goal + cost - sponsors);
  const valid = Number.isFinite(needed) && ticket > 0;
  const count = valid ? Math.ceil(needed / ticket) : 0;

  return (
    <section className={styles.planner} id="ticket-planning" aria-labelledby="ticket-heading">
      <div className={styles.kicker}>Ticket planning</div>
      <h2 id="ticket-heading">How many tickets do you need?</h2>
      <p>Try your own numbers in place of this example. Count only confirmed cash sponsorships. Use the ticket price after fees and per-person costs.</p>
      <div className={styles.inputs}>
        {fields.map(([name, label]) => (
          <label key={name}>
            {label}
            <span>
              <span aria-hidden="true">$</span>
              <input type="text" inputMode="decimal" aria-label={label + " in dollars"} maxLength={16}
                value={values[name]} onChange={e => setValues({ ...values, [name]: e.target.value })} />
            </span>
          </label>
        ))}
      </div>
      <div className={styles.total}>
        <output aria-live="polite" aria-atomic="true">
          {valid ? (count ? <><strong>{count.toLocaleString("en-US")}</strong> paid {count === 1 ? "ticket" : "tickets"} to reach your goal</>
            : "Sponsorships cover your costs and goal.") : "Enter all four amounts and a positive net ticket price."}
        </output>
        <button type="button" onClick={() => setValues(example)}>Reset example</button>
      </div>
      <p className={styles.note}>We add your goal to fixed costs, subtract cash sponsorships and divide by the net amount per ticket. We round up to a whole ticket.</p>
    </section>
  );
}
