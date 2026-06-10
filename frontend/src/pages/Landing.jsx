import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import IntelligenceCore from "@/components/IntelligenceCore";
import {
  ArrowRight, Brain, Radar, Dna, Users, Activity, AlertTriangle, Rocket, Sparkles,
} from "lucide-react";

const MODULES = [
  { id: "dna", icon: Brain, name: "Product DNA", desc: "Living identity that evolves with every research signal — industry, audience, positioning." },
  { id: "radar", icon: Radar, name: "Market Radar", desc: "Competitors as signals on a sweeping radar. Threat distance, not a spreadsheet." },
  { id: "genome", icon: Dna, name: "Feature Genome", desc: "Decode the base pairs of your category. Spot differentiators and unclaimed gaps." },
  { id: "personas", icon: Users, name: "Persona Lab", desc: "Synthetic users you can interview. Goals, pain, motivations — alive." },
  { id: "simulation", icon: Activity, name: "Simulation Chamber", desc: "Watch your launch unfold across 36 weeks of competitive response." },
  { id: "threats", icon: AlertTriangle, name: "Threat & Opportunity Engine", desc: "A live cause-and-effect network of risks and upside." },
  { id: "launch", icon: Rocket, name: "Launch Command", desc: "Strategy, pricing, GTM sequencing — generated from your intelligence graph." },
];

const STEPS = [
  { n: "01", k: "SCAN", t: "Continuous research", d: "We monitor markets, funding events, competitor releases, and customer signals 24/7." },
  { n: "02", k: "SYNTHESIZE", t: "Build the intelligence model", d: "Signals fold into a digital twin of your startup. The graph compounds as your category moves." },
  { n: "03", k: "DOMINATE", t: "Act with conviction", d: "Recommendations that read like a co-founder, not a dashboard. Ship the next move, not the next chart." },
];

export default function Landing() {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yCore = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacityCore = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  useEffect(() => { document.title = "ProdScope AI — Startup Intelligence OS"; }, []);

  return (
    <main className="relative min-h-screen bg-void text-white overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5" data-testid="nav-logo">
            <span className="relative h-6 w-6 rounded-md bg-violet/20 grid place-items-center">
              <span className="absolute inset-0 rounded-md bg-violet/30 blur-md" />
              <span className="relative h-2 w-2 rounded-full bg-violet shadow-[0_0_10px_#6D5DFB]" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">ProdScope</span>
            <span className="mono-label text-violet">AI</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
            <a href="#modules" className="hover:text-white transition">Modules</a>
            <a href="#plan" className="hover:text-white transition">Master Plan</a>
            <a href="#manifesto" className="hover:text-white transition">Manifesto</a>
          </div>
          <button
            onClick={() => navigate("/command")}
            className="btn-ghost text-sm"
            data-testid="nav-cta"
          >
            <span>Open Command Center</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-24 pb-16">
        <motion.div style={{ y: yCore, opacity: opacityCore }} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <IntelligenceCore size={720} />
        </motion.div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8"
            data-testid="hero-badge"
          >
            <Sparkles size={12} className="text-violet" />
            <span className="mono-label text-white/70">Startup Intelligence OS · v3.1</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-black tracking-[-0.04em] leading-[0.85]"
            data-testid="hero-headline"
          >
            Build Less.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-violet">Know More.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-8 text-lg md:text-xl text-secondary max-w-2xl mx-auto text-balance"
          >
            Your startup deserves an intelligence team before it deserves code. ProdScope continuously researches your market and synthesises a living digital twin of your company.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="mt-10 flex items-center justify-center gap-4 flex-wrap"
          >
            <button
              onClick={() => navigate("/command")}
              className="btn-primary"
              data-testid="hero-cta-primary"
            >
              Create Intelligence Profile
              <ArrowRight size={16} />
            </button>
            <a href="#modules" className="btn-ghost" data-testid="hero-cta-secondary">
              See it in motion
            </a>
          </motion.div>

          <div className="mt-20 grid grid-cols-3 gap-4 md:gap-8 max-w-3xl mx-auto">
            {[
              { v: "12,486", k: "signals / day" },
              { v: "94%", k: "synthesis precision" },
              { v: "36w", k: "market horizon" },
            ].map((s, i) => (
              <motion.div
                key={s.k}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="text-left"
              >
                <div className="font-display text-3xl md:text-4xl font-black">{s.v}</div>
                <div className="mono-label">{s.k}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 mono-label text-white/30">scroll to descend ↓</div>
      </section>

      {/* MASTER PLAN */}
      <section id="plan" className="relative py-32 md:py-48">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 mb-20">
            <div>
              <div className="mono-label text-violet mb-4">The Master Plan</div>
              <h2 className="font-display text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                Three movements.<br />One outcome.
              </h2>
            </div>
            <p className="text-secondary text-lg md:text-xl max-w-xl self-end">
              ProdScope does not sit beside your work — it precedes it. Every action we recommend has already been pressure-tested against the market your startup is entering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 rounded-3xl overflow-hidden">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-void relative p-10 min-h-[320px] flex flex-col"
                data-testid={`master-plan-${i}`}
              >
                <div className="font-display text-[7rem] font-black text-white/[0.05] leading-none -ml-2">{s.n}</div>
                <div className="-mt-12 relative">
                  <div className="mono-label text-violet mb-3">{s.k}</div>
                  <h3 className="font-display text-3xl font-bold tracking-tight">{s.t}</h3>
                  <p className="mt-3 text-white/60 leading-relaxed">{s.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section id="modules" className="relative py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 mb-16">
            <div>
              <div className="mono-label text-violet mb-4">Seven environments</div>
              <h2 className="font-display text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                Not a dashboard.<br />A research lab.
              </h2>
            </div>
            <p className="text-secondary text-lg md:text-xl max-w-xl self-end">
              Each module is its own world — radar, genome, simulation. They share one brain: your startup&apos;s intelligence graph.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MODULES.map((m, i) => {
              const Icon = m.icon;
              const wide = i === 0;
              return (
                <motion.button
                  key={m.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/command/${m.id}`)}
                  data-testid={`module-card-${m.id}`}
                  className={`group relative text-left rounded-3xl p-8 overflow-hidden glass hover:border-white/20 transition ${wide ? "lg:col-span-2 min-h-[260px]" : ""}`}
                >
                  <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition duration-700"
                    style={{ background: "rgba(109,93,251,0.4)" }} />
                  <div className="relative flex flex-col h-full justify-between gap-8">
                    <div className="flex items-start justify-between">
                      <div className="h-10 w-10 rounded-xl bg-white/5 grid place-items-center border border-white/10">
                        <Icon size={18} className="text-violet" />
                      </div>
                      <span className="mono-label text-white/30">0{i + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{m.name}</h3>
                      <p className="mt-3 text-secondary text-sm md:text-base leading-relaxed max-w-md">{m.desc}</p>
                      <div className="mt-5 inline-flex items-center gap-2 text-sm text-white/70 group-hover:text-white transition">
                        <span>Enter environment</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* MANIFESTO / Why */}
      <section id="manifesto" className="relative py-32 md:py-40">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="mono-label text-violet mb-4">Manifesto</div>
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter leading-[1] text-balance">
            Most founders ship code into a market they have never modeled.<br />
            <span className="text-secondary">We refuse to keep doing that.</span>
          </h2>
          <p className="mt-10 text-secondary text-lg max-w-2xl mx-auto text-balance">
            Investors run diligence. Big companies run strategy. Startups run on hope. ProdScope gives founders a Bloomberg terminal for their own category — before line one of code ships.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 md:py-48">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="h-[700px] w-[700px] rounded-full blur-3xl opacity-60"
            style={{ background: "radial-gradient(circle, rgba(109,93,251,0.35) 0%, rgba(0,194,255,0.1) 50%, transparent 70%)" }} />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] text-balance">
            Your startup deserves an intelligence team.
          </h2>
          <p className="mt-6 text-secondary text-lg">Spin one up in 90 seconds.</p>
          <button
            onClick={() => navigate("/command")}
            className="btn-primary mt-10 mx-auto"
            data-testid="cta-bottom"
          >
            Create Intelligence Profile
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <footer className="relative border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-3xl font-black tracking-tighter">ProdScope <span className="text-violet">AI</span></div>
            <p className="mono-label mt-2 text-white/40">© 2026 — Startup Intelligence OS</p>
          </div>
          <div className="flex gap-8 mono-label text-white/40">
            <span>Manifesto</span>
            <span>Modules</span>
            <span>Changelog</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
