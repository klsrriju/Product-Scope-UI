import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Compass, Dna, Radar, GitBranch, Users, Activity, AlertTriangle, Rocket,
} from "lucide-react";

const ICONS = {
  overview: Compass,
  dna: Dna,
  radar: Radar,
  genome: GitBranch,
  personas: Users,
  simulation: Activity,
  threats: AlertTriangle,
  launch: Rocket,
};

function DockIcon({ id, label, active, onClick, mouseX, phase }) {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (val) => {
    const r = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - r.x - r.width / 2;
  });
  const scaleRaw = useTransform(distance, [-140, 0, 140], [1, 1.35, 1]);
  const scale = useSpring(scaleRaw, { stiffness: 220, damping: 18 });
  const Icon = ICONS[id] ?? Compass;
  const isHack = phase === "hackathon";
  const activeBg = isHack ? "bg-[#FF1744]" : "bg-violet";
  const activeShadow = isHack ? "shadow-[0_8px_24px_rgba(255,23,68,0.5)]" : "shadow-[0_8px_24px_rgba(109,93,251,0.45)]";
  const dotColor = isHack ? "#FF1744" : "#6D5DFB";

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      style={{ scale }}
      whileTap={{ scale: 0.92 }}
      data-testid={`dock-${id}`}
      className={`relative h-12 w-12 rounded-2xl flex items-center justify-center transition-colors ${
        active ? `${activeBg} text-white ${activeShadow}` : "bg-white/5 text-white/80 hover:bg-white/10"
      }`}
      aria-label={label}
    >
      <Icon size={18} strokeWidth={1.6} />
      {active && <span className="absolute -bottom-2 h-1 w-1 rounded-full" style={{ background: dotColor, boxShadow: `0 0 8px ${dotColor}` }} />}
    </motion.button>
  );
}

export default function FloatingDock({ modules, active, onSelect, phase = "startup" }) {
  const mouseX = useMotionValue(Infinity);
  const navigate = useNavigate();
  const isHack = phase === "hackathon";
  const accent = isHack ? "#FF1744" : "#6D5DFB";

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
      data-testid="floating-dock"
    >
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="glass-strong flex items-end gap-2 rounded-[28px] px-4 py-3 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
      >
        <button
          onClick={() => navigate("/")}
          className="h-12 px-3 rounded-2xl flex items-center gap-2 text-white/70 hover:text-white hover:bg-white/5"
          data-testid="dock-home"
        >
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: accent, boxShadow: `0 0 10px ${accent}` }} />
          <span className="mono-label text-white/70">Prodscope</span>
        </button>
        <span className="h-8 w-px bg-white/10 mx-1" />
        {modules.map((m) => (
          <DockIcon
            key={m.id}
            id={m.id}
            label={m.label}
            active={active === m.id}
            onClick={() => onSelect(m.id)}
            mouseX={mouseX}
            phase={phase}
          />
        ))}
        <span className="h-8 w-px bg-white/10 mx-1" />
        <div className="h-12 px-3 rounded-2xl flex items-center gap-2 text-white/60">
          <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: accent, boxShadow: `0 0 10px ${accent}` }} />
          <span className="mono-label">Live</span>
        </div>
      </motion.div>
    </div>
  );
}
