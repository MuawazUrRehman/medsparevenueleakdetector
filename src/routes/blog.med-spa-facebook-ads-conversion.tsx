import { createFileRoute, Link } from "@tanstack/react-router";

const URL = "https://medsparevenueleakdetector.lovable.app/blog/med-spa-facebook-ads-conversion";
const TITLE = "Convert Med Spa Facebook Ad Leads: Speed-to-Lead Guide";
const DESCRIPTION =
  "How med spas turn cold Facebook Ad leads into booked appointments with 5-minute speed-to-lead, SMS-first follow-up, and 14-day automated sequences.";

export const Route = createFileRoute("/blog/med-spa-facebook-ads-conversion")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          author: { "@type": "Organization", name: "Evovisions" },
          publisher: { "@type": "Organization", name: "Evovisions" },
          mainEntityOfPage: URL,
        }),
      },
    ],
  }),
  component: FacebookAdsConversionGuide,
});

function FacebookAdsConversionGuide() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="mx-auto max-w-2xl px-5 py-10 sm:px-8 sm:py-14">
        <nav className="mb-8 text-sm">
          <Link to="/" className="text-muted-foreground hover:text-foreground">
            ← Back to Revenue Leak Detector
          </Link>
        </nav>

        <article className="prose prose-neutral max-w-none">
          <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--rose)]">
            Med Spa Marketing Guide
          </p>
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--navy)] sm:text-4xl">
            How to Convert Med Spa Facebook Ad Leads Into Booked Appointments
          </h1>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Most med spas don't have a Facebook Ads problem — they have a
            follow-up problem. Here's the speed-to-lead and automation playbook
            that turns cold form fills into paying clients.
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold text-[var(--navy)]">
            Why most med spa Facebook Ad leads never book
          </h2>
          <p className="mt-3 text-foreground/90">
            Meta lead-form leads are cheap and high-volume, but intent is low.
            A prospect fills the form while scrolling, then gets on with their
            day. If you call two hours later, they've forgotten which spa they
            inquired with — and often which treatment.
          </p>
          <p className="mt-3 text-foreground/90">
            Industry benchmarks are brutal: contact a lead in 5 minutes and
            you're up to 100× more likely to qualify them than at 30 minutes.
            Wait an hour and conversion drops off a cliff.
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold text-[var(--navy)]">
            The 5-minute speed-to-lead rule
          </h2>
          <p className="mt-3 text-foreground/90">
            The single highest-ROI change for a med spa running Facebook Ads is
            a first response within 5 minutes — ideally within 60 seconds.
            That's not humanly possible during treatments, so it has to be
            automated.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-foreground/90">
            <li>
              <strong>Instant SMS, not email.</strong> SMS open rates sit near
              98%; email is under 20%. Fire an SMS the moment the lead form
              submits.
            </li>
            <li>
              <strong>Use their first name and the treatment.</strong> "Hi
              Sarah — thanks for asking about Botox at [Spa]. Want to grab a
              time this week?" beats a generic auto-reply every time.
            </li>
            <li>
              <strong>Offer two concrete time slots.</strong> Decisions are
              easier than open-ended calendars. Attach a booking link as
              backup.
            </li>
          </ul>

          <h2 className="mt-10 font-display text-2xl font-semibold text-[var(--navy)]">
            A 14-day automated follow-up sequence
          </h2>
          <p className="mt-3 text-foreground/90">
            Roughly 50% of med spa bookings from paid ads happen after the
            first touch. Silence after day one is where the revenue leaks.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-foreground/90">
            <li><strong>Minute 0</strong> — SMS with first name + treatment + two time slots.</li>
            <li><strong>Minute 5</strong> — Personal call attempt from a real number.</li>
            <li><strong>Hour 1</strong> — Follow-up SMS with a short before/after or review.</li>
            <li><strong>Day 1</strong> — Second call attempt + email with FAQ and pricing range.</li>
            <li><strong>Day 3</strong> — SMS check-in ("still want to grab a spot?").</li>
            <li><strong>Day 7</strong> — Value SMS: aftercare tip, myth-buster, or short video.</li>
            <li><strong>Day 14</strong> — Time-bound offer (consult credit or bundle) with clear expiry.</li>
          </ol>

          <h2 className="mt-10 font-display text-2xl font-semibold text-[var(--navy)]">
            Qualify before you book
          </h2>
          <p className="mt-3 text-foreground/90">
            Speed-to-lead brings in more bookings, but not all of them are
            good. Add two or three qualifying questions on the Facebook lead
            form — treatment interest, timeframe, budget range — and route
            hotter leads to a human faster while keeping the automated
            sequence running for the rest.
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold text-[var(--navy)]">
            Track the metrics that actually move revenue
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-foreground/90">
            <li><strong>Time-to-first-response</strong> (target: under 5 minutes, 24/7).</li>
            <li><strong>Lead-to-consult rate</strong> (target: 25%+ for cold FB leads).</li>
            <li><strong>Consult-to-booked rate</strong> (target: 60%+).</li>
            <li><strong>Cost per booked appointment</strong>, not cost per lead.</li>
          </ul>

          <div className="mt-12 rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <h3 className="font-display text-xl font-semibold text-[var(--navy)]">
              Not sure where your leaks are?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Take the 90-second Medspa Revenue Leak Detector and get an
              estimate of the revenue you're losing — plus the first leak to
              fix.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:opacity-95"
            >
              Run the scorecard
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}