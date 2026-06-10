import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import FloatingDock from "@/components/FloatingDock";
import IntelligenceFeed from "@/components/IntelligenceFeed";
import { MODULES } from "@/lib/mockData";

import Overview from "@/components/modules/Overview";
import ProductDNA from "@/components/modules/ProductDNA";
import MarketRadar from "@/components/modules/MarketRadar";
import FeatureGenome from "@/components/modules/FeatureGenome";
import PersonaLab from "@/components/modules/PersonaLab";
import SimulationChamber from "@/components/modules/SimulationChamber";
import ThreatEngine from "@/components/modules/ThreatEngine";
import LaunchCenter from "@/components/modules/LaunchCenter";

const MAP = {
  overview: Overview,
  dna: ProductDNA,
  radar: MarketRadar,
  genome: FeatureGenome,
  personas: PersonaLab,
  simulation: SimulationChamber,
  threats: ThreatEngine,
  launch: LaunchCenter,
};

export default function Command() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const active = moduleId && MAP[moduleId] ? moduleId : "overview";
  const Active = MAP[active];
  const [phase, setPhase] = useState(() => localStorage.getItem("prodscope-phase") || "startup");
  const isHack = phase === "hackathon";

  useEffect(() => {
    document.title = `ProdScope AI — ${active}`;
  }, [active]);

  // Listen to localStorage changes for cross-tab sync
  useEffect(() => {
    const onStorage = () => setPhase(localStorage.getItem("prodscope-phase") || "startup");
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const togglePhase = () => {
    const next = isHack ? "startup" : "hackathon";
    setPhase(next);
    localStorage.setItem("prodscope-phase", next);
  };

  return (
    <div
      className={`relative h-screen w-screen overflow-hidden text-white grain-overlay transition-colors duration-700 ${isHack ? "theme-hack" : "bg-void"}`}
      data-testid="command-center"
      data-phase={phase}
    >
      {/* ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        {isHack ? (
          <>
            <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-35"
              style={{ background: "radial-gradient(circle, rgba(255,23,68,0.55) 0%, transparent 70%)" }} />
            <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-30"
              style={{ background: "radial-gradient(circle, rgba(255,138,61,0.45) 0%, transparent 70%)" }} />
          </>
        ) : (
          <>
            <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-30"
              style={{ background: "radial-gradient(circle, rgba(109,93,251,0.4) 0%, transparent 70%)" }} />
            <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-25"
              style={{ background: "radial-gradient(circle, rgba(0,194,255,0.4) 0%, transparent 70%)" }} />
          </>
        )}
      </div>

      {/* top-left identity strip */}
      <div className="absolute top-6 left-6 z-30 flex items-center gap-3" data-testid="cc-identity">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 group"
        >
          <span
            className="relative h-2.5 w-2.5 rounded-full"
            style={{
              background: isHack ? "#FF1744" : "#6D5DFB",
              boxShadow: `0 0 12px ${isHack ? "#FF1744" : "#6D5DFB"}`,
            }}
          />
          <span className="font-display text-base font-bold tracking-tight group-hover:opacity-80 transition">ProdScope</span>
          <span className="mono-label text-white/40">AI</span>
        </button>
        <span className="h-4 w-px bg-white/10 mx-2" />
        <div className="mono-label text-white/40">{isHack ? "Lumina · Hackathon Sprint" : "Lumina · Series A"}</div>
      </div>

      {/* top-right phase toggle */}
      <button
        onClick={togglePhase}
        className="absolute top-6 right-6 z-30 flex items-center gap-2 glass rounded-full px-4 py-2 hover:border-white/20 transition"
        data-testid="cc-phase-toggle"
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: isHack ? "#FF1744" : "#D9FF50", boxShadow: `0 0 10px ${isHack ? "#FF1744" : "#D9FF50"}` }}
        />
        <span className="mono-label" style={{ color: isHack ? "#FF1744" : "#D9FF50" }}>
          {isHack ? "HACKATHON MODE" : "STARTUP MODE"}
        </span>
        <span className="text-[10px] text-white/40">↔ switch</span>
      </button>

      <AnimatePresence mode="wait">
        <Active key={active} onNavigate={(id) => navigate(`/command/${id}`)} phase={phase} />
      </AnimatePresence>

      <IntelligenceFeed phase={phase} />

      <FloatingDock
        modules={MODULES}
        active={active}
        onSelect={(id) => navigate(`/command/${id}`)}
        phase={phase}
      />
    </div>
  );
}
