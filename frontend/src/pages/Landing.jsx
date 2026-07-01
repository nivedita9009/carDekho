import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShieldCheck, Gauge, MessageCircle } from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Weighted Recommendations",
    desc: "Every car is scored against your budget, safety, mileage, and purpose priorities — not just a filtered list.",
  },
  {
    icon: ShieldCheck,
    title: "Plain-English Explanations",
    desc: "Understand exactly why a car suits you, with pros, cons, and the best-fit buyer profile.",
  },
  {
    icon: Gauge,
    title: "Side-by-Side Comparison",
    desc: "Compare up to 3 shortlisted cars with best-value highlights across every spec.",
  },
  {
    icon: MessageCircle,
    title: "Ask the AI Assistant",
    desc: "Describe your driving habits in plain language and get grounded recommendations instantly.",
  },
];

export default function Landing() {
  return (
    <div className="animate-fadeIn">
      <section className="relative overflow-hidden rounded-3xl glass-card px-6 py-20 text-center sm:px-10">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand-400/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />

        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-600 dark:text-brand-300">
          <Sparkles size={14} /> AI-powered car research
        </span>

        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          What car is <span className="text-brand-500">right for you?</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
          Stop scrolling endless listings. Tell us your budget and priorities —
          we'll turn confusion into a confident, explained shortlist.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/find" className="btn-primary text-base">
            Start Finding <ArrowRight size={18} />
          </Link>
          <Link to="/browse" className="btn-secondary text-base">
            Browse All Cars
          </Link>
        </div>
      </section>

      <section className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="glass-card p-6 transition hover:-translate-y-1">
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
              <Icon size={22} />
            </div>
            <h3 className="mb-1 font-bold">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
          </div>
        ))}
      </section>

      <section className="mt-16 glass-card flex flex-col items-center gap-4 px-6 py-12 text-center">
        <h2 className="text-2xl font-bold">From "I don't know" to "I'm confident."</h2>
        <p className="max-w-xl text-slate-500 dark:text-slate-400">
          Answer a few quick questions about how you drive, and our weighted
          scoring engine ranks the best real cars in our dataset for you —
          with the reasoning laid out clearly.
        </p>
        <Link to="/find" className="btn-primary">
          Get My Shortlist <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
