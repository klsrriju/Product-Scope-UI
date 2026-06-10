import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ModuleShell from "@/components/ModuleShell";
import { COMPETITORS } from "@/lib/mockData";

export default function MarketRadar({ phase }) {
  const [active, setActive] = useState(COMPETITORS[2]);
  const R = 260;

  return (
    <ModuleShell
      eyebrow="03 / Market Radar"
      title="Competitors as signals, not rows."
      description="A live sweep of the market terrain. Closer to the center means higher threat to your wedge."
      testId="module-radar"
      phase={phase}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
        <div className="relative h-[600px] flex items-center justify-center" data-testid="radar-canvas">
          {/* concentric rings */}
          {[1, 0.78, 0.55, 0.32].map((r, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-white/[0.06]"
              style={{ width: R * 2 * r, height: R * 2 * r }}
            />
          ))}
          {/* cross */}
          <div className="absolute h-px w-[520px] bg-white/[0.04]" />
          <div className="absolute w-px h-[520px] bg-white/[0.04]" />

          {/* sweep */}
          <div className="absolute h-[520px] w-[520px] rounded-full overflow-hidden animate-radar-sweep">
            <div className="absolute inset-0"
              style={{ background: "conic-gradient(from 0deg, rgba(109,93,251,0.45) 0deg, rgba(109,93,251,0) 60deg, transparent 360deg)" }} />
          </div>

          {/* radial gradient under */}
          <div className="absolute h-[600px] w-[600px] rounded-full blur-3xl opacity-40 pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,194,255,0.25) 0%, transparent 60%)" }} />

          {/* center pip */}
          <div className="absolute h-3 w-3 rounded-full bg-white shadow-[0_0_20px_#fff]" />
          <div className="absolute mono-label translate-y-7 text-white/40">YOU</div>

          {/* signals */}
          {COMPETITORS.map((c) => {
            const rad = (c.angle * Math.PI) / 180;
            const x = Math.cos(rad) * R * c.distance;
            const y = Math.sin(rad) * R * c.distance;
            const size = 10 + c.threat * 14;
            return (
              <motion.button
                key={c.id}
                onClick={() => setActive(c)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.25 }}
                transition={{ type: "spring", stiffness: 150 }}
                className="absolute group"
                data-testid={`radar-signal-${c.id}`}
                style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: "translate(-50%,-50%)" }}
              >
                <span
                  className="absolute inset-0 rounded-full animate-data-pulse"
                  style={{ background: c.threat > 0.7 ? "#FF4D6D" : c.threat > 0.5 ? "#6D5DFB" : "#00C2FF", opacity: 0.4 }}
                />
                <span
                  className="block rounded-full"
                  style={{
                    width: size, height: size,
                    background: c.threat > 0.7 ? "#FF4D6D" : c.threat > 0.5 ? "#6D5DFB" : "#00C2FF",
                    boxShadow: `0 0 ${size}px ${c.threat > 0.7 ? "#FF4D6D" : c.threat > 0.5 ? "#6D5DFB" : "#00C2FF"}`,
                  }}
                />
                <span className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 whitespace-nowrap text-xs text-white/80 opacity-0 group-hover:opacity-100 transition">
                  {c.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-4">
          <div className="mono-label text-white/40">Signal inspector</div>
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="glass-strong rounded-3xl p-7"
                data-testid="radar-inspector"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-3xl font-bold">{active.name}</h3>
                  <span className={`mono-label ${active.threat > 0.7 ? "text-[#FF4D6D]" : active.threat > 0.5 ? "text-violet" : "text-cyan"}`}>
                    Threat {(active.threat * 100).toFixed(0)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <div className="mono-label mb-1">Funding</div>
                    <div className="text-white">{active.funding}</div>
                  </div>
                  <div>
                    <div className="mono-label mb-1">Traction</div>
                    <div className="text-white">{active.traction}</div>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-white/5">
                  <div className="mono-label mb-2">Strategic posture</div>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {active.threat > 0.7
                      ? "Direct threat. They own a category bigger than yours and will respond fast. Win on differentiation, not pricing."
                      : active.threat > 0.5
                      ? "Adjacent threat. Watch their roadmap quarterly. You can out-design and out-narrative them."
                      : "Peripheral. Useful as a SEO comparison page anchor, low strategic priority."}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <div className="dot mx-auto" /><div className="mono-label mt-2 text-white/40">Medium</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <div className="dot dot-red mx-auto" /><div className="mono-label mt-2 text-white/40">High threat</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <div className="dot dot-cyan mx-auto" /><div className="mono-label mt-2 text-white/40">Low</div>
            </div>
          </div>
        </div>
      </div>
    </ModuleShell>
  );
}
