// Which days outreach email may go out. All dates are Houston (America/Chicago) calendar days.
const TZ = "America/Chicago";

/** YYYY-MM-DD for the given moment in Houston. */
export function houstonDate(now: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

const iso = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
const weekday = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();

/** nth weekday of a month (dow 0 = Sunday). */
function nth(y: number, m: number, dow: number, n: number) {
  return 1 + ((dow - weekday(y, m, 1) + 7) % 7) + (n - 1) * 7;
}
/** Fixed-date holiday: the date itself plus the weekday it is observed on (Sat → Fri, Sun → Mon). */
function fixed(y: number, m: number, d: number) {
  const dow = weekday(y, m, d);
  return dow === 6 ? [iso(y, m, d), iso(y, m, d - 1)] : dow === 0 ? [iso(y, m, d), iso(y, m, d + 1)] : [iso(y, m, d)];
}

/** US federal holidays, plus the day after Thanksgiving, Christmas Eve and New Year's Eve. */
export function holidays(y: number) {
  const thanksgiving = nth(y, 11, 4, 4);
  const lastMonMay = 31 - ((weekday(y, 5, 31) + 6) % 7);
  return new Set([
    ...fixed(y, 1, 1), ...fixed(y + 1, 1, 1),       // New Year's Day (Jan 1 on a Saturday is observed Dec 31)
    iso(y, 1, nth(y, 1, 1, 3)),                     // MLK Day
    iso(y, 2, nth(y, 2, 1, 3)),                     // Presidents' Day
    iso(y, 5, lastMonMay),                          // Memorial Day
    ...fixed(y, 6, 19),                             // Juneteenth
    ...fixed(y, 7, 4),                              // Independence Day
    iso(y, 9, nth(y, 9, 1, 1)),                     // Labor Day
    iso(y, 10, nth(y, 10, 1, 2)),                   // Columbus / Indigenous Peoples' Day
    ...fixed(y, 11, 11),                            // Veterans Day
    iso(y, 11, thanksgiving), iso(y, 11, thanksgiving + 1), // Thanksgiving + day after
    iso(y, 12, 24), ...fixed(y, 12, 25),            // Christmas Eve + Christmas
    iso(y, 12, 31),                                 // New Year's Eve
  ]);
}

/** null when it's fine to send, otherwise why not. */
export function noSendReason(now: Date): "weekend" | "holiday" | null {
  const day = houstonDate(now);
  const [y, m, d] = day.split("-").map(Number);
  const dow = weekday(y, m, d);
  if (dow === 0 || dow === 6) return "weekend";
  return holidays(y).has(day) ? "holiday" : null;
}
