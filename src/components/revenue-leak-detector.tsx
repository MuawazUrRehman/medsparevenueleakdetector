import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, ShieldCheck, TrendingDown, Clock, PhoneMissed } from "lucide-react";
import logo from "@/assets/evovisions-logo.jpeg.asset.json";
import { saveLead } from "@/lib/leads.functions";

type Answer = { label: string; score: number };
type Question = {
  id: string;
  title: string;
  subtitle?: string;
  scored: boolean;
  answers: Answer[];
};

const QUESTIONS: Question[] = [
  {
    id: "q1",
    title: "How quickly does your team reply to new inquiries?",
    subtitle: "Calls, DMs, web forms — first response time.",
    scored: true,
    answers: [
      { label: "Within 5 minutes", score: 0 },
      { label: "Within an hour", score: 1 },
      { label: "Same day", score: 2 },
      { label: "Next day or longer", score: 3 },
    ],
  },
  {
    id: "q2",
    title: "What happens to after-hours inquiries?",
    scored: true,
    answers: [
      { label: "Auto-replied and booked overnight", score: 0 },
      { label: "Replied first thing in the morning", score: 1 },
      { label: "Sometimes missed", score: 2 },
      { label: "Usually lost", score: 3 },
    ],
  },
  {
    id: "q3",
    title: "How are missed calls handled?",
    scored: true,
    answers: [
      { label: "Auto text-back within seconds", score: 0 },
      { label: "Voicemail returned same day", score: 1 },
      { label: "Returned when staff has time", score: 2 },
      { label: "Often not returned", score: 3 },
    ],
  },
  {
    id: "q4",
    title: "How do you follow up with leads who don't book right away?",
    scored: true,
    answers: [
      { label: "Automated 7+ touch nurture", score: 0 },
      { label: "A few manual follow-ups", score: 1 },
      { label: "One follow-up, then forgotten", score: 2 },
      { label: "No follow-up at all", score: 3 },
    ],
  },
  {
    id: "q5",
    title: "What is your no-show or last-minute cancel rate?",
    scored: true,
    answers: [
      { label: "Under 5%", score: 0 },
      { label: "5–10%", score: 1 },
      { label: "10–20%", score: 2 },
      { label: "Over 20%", score: 3 },
    ],
  },
  {
    id: "q6",
    title: "About how many inquiries does your med spa get per month?",
    subtitle: "Calls, forms, DMs, and paid ad leads combined.",
    scored: false,
    answers: [
      { label: "Under 50", score: 40 },
      { label: "50 – 150", score: 100 },
      { label: "150 – 300", score: 225 },
      { label: "300+", score: 400 },
    ],
  },
  {
    id: "q7",
    title: "What's your average appointment value?",
    scored: false,
    answers: [
      { label: "Under $200", score: 150 },
      { label: "$200 – $500", score: 350 },
      { label: "$500 – $1,000", score: 750 },
      { label: "Over $1,000", score: 1250 },
    ],
  },
];

type Tier = { label: string; pct: number; tone: string; badge: string };
function getTier(score: number): Tier {
  if (score <= 3) return { label: "Low Leak", pct: 0.05, tone: "success", badge: "Healthy funnel" };
  if (score <= 7) return { label: "Moderate Leak", pct: 0.1, tone: "blush", badge: "Room to grow" };
  if (score <= 11) return { label: "High Leak", pct: 0.2, tone: "rose", badge: "Real revenue at risk" };
  return { label: "Severe Leak", pct: 0.3, tone: "maroon", badge: "Urgent attention" };
}

function insightFor(label: string) {
  switch (label) {
    case "Low Leak":
      return {
        insight:
          "Your med spa is converting inquiries well. The next gains come from tightening follow-up and reactivating old leads.",
        fix: "Layer in a simple 30-day reactivation sequence for past consults — typically 2–4 extra bookings/month.",
      };
    case "Moderate Leak":
      return {
        insight:
          "Most inquiries are reaching you, but slow replies and weak follow-up are quietly costing bookings each week.",
        fix: "Turn on instant-reply for calls, forms, and DMs so every lead is touched within 60 seconds — every time.",
      };
    case "High Leak":
      return {
        insight:
          "A real share of your inquiries are going cold before anyone speaks to them. Your ad spend is working harder than your team.",
        fix: "Automate the first 3 touches (text + email) and add a missed-call text-back. This alone often recovers 15–25% of lost leads.",
      };
    default:
      return {
        insight:
          "A large portion of your revenue is leaking before patients ever book. The funnel — not the marketing — is the bottleneck.",
        fix: "Install a full speed-to-lead + nurture system this month. Most spas see double-digit booking lifts within 30 days.",
      };
  }
}

type Lead = { name: string; email: string; phone: string; spa: string };

export function RevenueLeakDetector() {
  const [step, setStep] = useState<"start" | "quiz" | "form" | "result">("start");
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [lead, setLead] = useState<Lead>({ name: "", email: "", phone: "", spa: "" });

  const totalSteps = QUESTIONS.length + 1; // +1 form
  const currentStep = step === "quiz" ? qIndex + 1 : step === "form" ? totalSteps : 0;
  const progress = step === "start" ? 0 : step === "result" ? 100 : (currentStep / totalSteps) * 100;

  const handleAnswer = (val: number) => {
    const next = [...answers];
    next[qIndex] = val;
    setAnswers(next);
    setTimeout(() => {
      if (qIndex < QUESTIONS.length - 1) setQIndex(qIndex + 1);
      else setStep("form");
    }, 180);
  };

  const handleBack = () => {
    if (step === "form") {
      setStep("quiz");
      setQIndex(QUESTIONS.length - 1);
    } else if (step === "quiz") {
      if (qIndex === 0) setStep("start");
      else setQIndex(qIndex - 1);
    } else if (step === "result") {
      setStep("form");
    }
  };

  const score = QUESTIONS.reduce(
    (sum, q, i) => (q.scored && answers[i] != null ? sum + (answers[i] as number) : sum),
    0,
  );
  const monthlyInquiries = answers[5] ?? 0;
  const apptValue = answers[6] ?? 0;
  const tier = getTier(score);
  const leak = Math.round(monthlyInquiries * tier.pct * apptValue);
  const leakFmt = leak.toLocaleString("en-US");

  const labelFor = (qi: number) => {
    const a = answers[qi];
    if (a == null) return "";
    return QUESTIONS[qi].answers.find((x) => x.score === a)?.label ?? "";
  };

  const handleFormSubmit = async () => {
    setStep("result");
    try {
      await saveLead({
        data: {
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          spa: lead.spa,
          score,
          tier: tier.label,
          estimatedLeak: leak,
          replyTime: labelFor(0),
          afterHours: labelFor(1),
          missedCalls: labelFor(2),
          followUp: labelFor(3),
          noShow: labelFor(4),
          monthlyInquiries: labelFor(5),
          apptValue: labelFor(6),
        },
      });
    } catch (err) {
      console.error("Failed to save lead", err);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-5 py-6 sm:px-8 sm:py-10">
        <Header />
        {step !== "start" && step !== "result" && (
          <ProgressBar progress={progress} onBack={handleBack} />
        )}

        <main className="mt-6 flex-1 sm:mt-10">
          <AnimatePresence mode="wait">
            {step === "start" && <Start key="start" onStart={() => setStep("quiz")} />}
            {step === "quiz" && (
              <Quiz
                key={`q-${qIndex}`}
                question={QUESTIONS[qIndex]}
                selected={answers[qIndex]}
                onAnswer={handleAnswer}
              />
            )}
            {step === "form" && (
              <LeadForm
                key="form"
                lead={lead}
                setLead={setLead}
                onSubmit={handleFormSubmit}
              />
            )}
            {step === "result" && (
              <Result
                key="result"
                tier={tier}
                leak={leakFmt}
                score={score}
                spa={lead.spa || "your med spa"}
              />
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-10 pt-6 text-center text-xs text-muted-foreground">
          <div className="text-sm font-semibold text-[var(--navy)]">
            Medspa Revenue Leak Detector
          </div>
          <div className="mt-1">© {new Date().getFullYear()} Evovisions · Built for premium med spas</div>
        </footer>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="relative flex items-center">
      <div className="flex items-center gap-2">
        <img src={logo.url} alt="Evovisions logo" className="h-9 w-9 shrink-0 rounded-full object-cover" />
        <span className="text-sm font-semibold tracking-wide text-[var(--navy)]">EVOVISIONS</span>
      </div>
      <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-xs font-semibold tracking-wide text-[var(--navy)] sm:text-sm">
        Medspa Revenue Leak Detector
      </span>
    </div>
  );
}

function ProgressBar({ progress, onBack }: { progress: number; onBack: () => void }) {
  return (
    <div className="mt-8 flex items-center gap-3">
      <button
        onClick={onBack}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card text-[var(--navy)] transition hover:bg-secondary"
        aria-label="Go back"
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="h-full rounded-full bg-[var(--rose)]"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.35, ease: "easeOut" as const },
};

function Start({ onStart }: { onStart: () => void }) {
  return (
    <motion.section {...fade} className="flex flex-col items-center text-center">
      <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--navy)] sm:text-5xl">
        Find the revenue your med&nbsp;spa is quietly leaking.
      </h1>
      <p className="mt-5 max-w-md text-base text-muted-foreground sm:text-lg">
        A 7-question scorecard that pinpoints where bookings slip away — missed
        calls, slow replies, cold leads — and what to fix first.
      </p>
      <button
        onClick={onStart}
        className="mt-8 w-full rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-[oklch(0.55_0.12_15/0.25)] transition hover:opacity-95 active:scale-[0.98] sm:w-auto"
      >
        Start the 90-second scorecard
      </button>
      <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5" />
        Private · No spam · Results in under 2 minutes
      </div>

      <div className="mt-12 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { icon: PhoneMissed, label: "Missed calls & DMs" },
          { icon: Clock, label: "Slow reply times" },
          { icon: TrendingDown, label: "Cold paid-ad leads" },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-sm"
          >
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary text-[var(--rose)]">
              <Icon className="h-4 w-4" />
            </div>
            <span className="text-sm font-medium text-[var(--navy)]">{label}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

function Quiz({
  question,
  selected,
  onAnswer,
}: {
  question: Question;
  selected: number | null;
  onAnswer: (v: number) => void;
}) {
  return (
    <motion.section {...fade}>
      <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-[var(--navy)] sm:text-3xl">
        {question.title}
      </h2>
      {question.subtitle && (
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">{question.subtitle}</p>
      )}
      <div className="mt-8 flex flex-col gap-3">
        {question.answers.map((a) => {
          const isSelected = selected === a.score;
          return (
            <button
              key={a.label}
              onClick={() => onAnswer(a.score)}
              className={[
                "group flex w-full items-center justify-between rounded-2xl border bg-card p-5 text-left shadow-sm transition",
                "hover:border-[var(--rose)] hover:shadow-md",
                isSelected
                  ? "border-[var(--rose)] bg-secondary"
                  : "border-border",
              ].join(" ")}
            >
              <span className="text-base font-medium text-[var(--navy)] sm:text-lg">
                {a.label}
              </span>
              <span
                className={[
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full border transition",
                  isSelected
                    ? "border-[var(--rose)] bg-[var(--rose)] text-primary-foreground"
                    : "border-border text-transparent group-hover:border-[var(--rose)]",
                ].join(" ")}
              >
                <Check className="h-3.5 w-3.5" />
              </span>
            </button>
          );
        })}
      </div>
    </motion.section>
  );
}

function LeadForm({
  lead,
  setLead,
  onSubmit,
}: {
  lead: Lead;
  setLead: (l: Lead) => void;
  onSubmit: () => void;
}) {
  const valid = lead.name && lead.email && lead.spa;
  return (
    <motion.section {...fade}>
      <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-[var(--navy)] sm:text-3xl">
        Where should we send your results?
      </h2>
      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        You'll see your score, estimated monthly leak, and the first fix — instantly.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) onSubmit();
        }}
        className="mt-8 flex flex-col gap-4"
      >
        <Field label="Your name" value={lead.name} onChange={(v) => setLead({ ...lead, name: v })} placeholder="Jane Doe" />
        <Field label="Email" type="email" value={lead.email} onChange={(v) => setLead({ ...lead, email: v })} placeholder="jane@medspa.com" />
        <Field label="Phone (optional)" type="tel" required={false} value={lead.phone} onChange={(v) => setLead({ ...lead, phone: v })} placeholder="(555) 123-4567" />
        <Field label="Med spa name" value={lead.spa} onChange={(v) => setLead({ ...lead, spa: v })} placeholder="Glow Aesthetic Spa" />

        <button
          type="submit"
          disabled={!valid}
          className="mt-2 w-full rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-[oklch(0.55_0.12_15/0.25)] transition hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          See my results
        </button>
        <p className="text-center text-xs text-muted-foreground">
          We respect your privacy. Your details are only used to share your results.
        </p>
      </form>
    </motion.section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-[var(--navy)]">{label}</span>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-border bg-card px-4 py-3.5 text-base text-[var(--navy)] placeholder:text-muted-foreground/70 focus:border-[var(--rose)] focus:outline-none focus:ring-2 focus:ring-[var(--rose)]/20"
      />
    </label>
  );
}

function Result({
  tier,
  leak,
  score,
  spa,
}: {
  tier: Tier;
  leak: string;
  score: number;
  spa: string;
}) {
  const { insight, fix } = insightFor(tier.label);
  return (
    <motion.section {...fade}>
      <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--navy-soft)]">
            {tier.badge}
          </span>
          <span className="text-xs text-muted-foreground">Score {score} / 15</span>
        </div>
        <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--navy)] sm:text-4xl">
          {spa} has a <span className="text-[var(--rose)]">{tier.label.toLowerCase()}</span>.
        </h2>

        <div className="mt-6 rounded-2xl bg-[oklch(0.97_0.04_155)] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--success,oklch(0.4_0.1_155))]">
            Estimated monthly revenue leak
          </p>
          <p className="mt-1 font-display text-4xl font-semibold tracking-tight text-[oklch(0.32_0.1_155)] sm:text-5xl">
            ${leak}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Based on your inquiry volume, average ticket, and current funnel.
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--navy-soft)]">
              Your insight
            </p>
            <p className="mt-1 text-base text-[var(--navy)]">{insight}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--navy-soft)]">
              The simple fix
            </p>
            <p className="mt-1 text-base text-[var(--navy)]">{fix}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl bg-[var(--navy)] p-6 text-primary-foreground sm:p-8">
        <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
          Want a free 15-minute Revenue Leak Review?
        </h3>
        <p className="mt-3 text-sm text-white/80 sm:text-base">
          We'll look at your score and show you the first 2 leaks we would fix to
          help your med spa recover more booked appointments — without adding
          more front desk work.
        </p>
        <a
          href="https://calendly.com/evovisions-sync-call/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg transition hover:opacity-95 active:scale-[0.98] sm:w-auto"
        >
          Book My Free Review
        </a>
      </div>
    </motion.section>
  );
}