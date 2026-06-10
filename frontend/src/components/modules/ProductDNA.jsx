import ModuleShell from "@/components/ModuleShell";
import IntelligenceCore from "@/components/IntelligenceCore";
import { PRODUCT_DNA } from "@/lib/mockData";
import { motion } from "framer-motion";

export default function ProductDNAModule({ phase }) {
  return (
    <ModuleShell
      eyebrow="02 / Product DNA"
      title="The genetic code of your startup."
      description="A living identity that compounds with every research signal we collect."
      testId="module-dna"
      phase={phase}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
        <div className="space-y-8">
          <div>
            <div className="mono-label mb-2">Codename</div>
            <h2 className="font-display text-6xl font-black tracking-tighter">{PRODUCT_DNA.name}</h2>
            <p className="text-secondary mt-2 text-lg">{PRODUCT_DNA.tagline}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 rounded-2xl overflow-hidden">
            {[
              ["Industry", PRODUCT_DNA.industry],
              ["Audience", PRODUCT_DNA.audience],
              ["Problem", PRODUCT_DNA.problem],
              ["Solution", PRODUCT_DNA.solution],
              ["Positioning", PRODUCT_DNA.positioning],
              ["Stage", PRODUCT_DNA.stage],
            ].map(([k, v]) => (
              <div key={k} className="bg-surface1 p-5">
                <div className="mono-label mb-2">{k}</div>
                <p className="text-sm text-white/85 leading-relaxed">{v}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {PRODUCT_DNA.signals.map((s) => (
              <div
                key={s.label}
                className="glass rounded-full px-4 py-2 flex items-center gap-2"
                data-testid={`dna-signal-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span className={s.tone === "cyan" ? "dot dot-cyan" : "dot"} />
                <span className="mono-label text-white/40">{s.label}</span>
                <span className="text-sm text-white">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex items-center justify-center"
        >
          <IntelligenceCore size={460} />
          <div className="absolute -bottom-4 mono-label text-white/40">Neural identity sphere · v3.1</div>
        </motion.div>
      </div>
    </ModuleShell>
  );
}
