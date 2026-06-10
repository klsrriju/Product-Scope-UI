import { useEffect } from "react";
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

  useEffect(() => {
    document.title = `ProdScope AI — ${active}`;
  }, [active]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-void text-white grain-overlay" data-testid="command-center">
      {/* ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, rgba(109,93,251,0.4) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full blur-3xl opacity-25"
          style={{ background: "radial-gradient(circle, rgba(0,194,255,0.4) 0%, transparent 70%)" }} />
      </div>

      {/* top-left identity strip */}
      <div className="absolute top-6 left-6 z-30 flex items-center gap-3" data-testid="cc-identity">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 group"
        >
          <span className="relative h-2.5 w-2.5 rounded-full bg-violet shadow-[0_0_12px_#6D5DFB]" />
          <span className="font-display text-base font-bold tracking-tight group-hover:text-violet transition">ProdScope</span>
          <span className="mono-label text-white/40">AI</span>
        </button>
        <span className="h-4 w-px bg-white/10 mx-2" />
        <div className="mono-label text-white/40">Lumina · Series A</div>
      </div>

      <AnimatePresence mode="wait">
        <Active key={active} onNavigate={(id) => navigate(`/command/${id}`)} />
      </AnimatePresence>

      <IntelligenceFeed />

      <FloatingDock
        modules={MODULES}
        active={active}
        onSelect={(id) => navigate(`/command/${id}`)}
      />
    </div>
  );
}
