import { motion } from "framer-motion";
import data from "../../data/odds.json";
import Reveal from "../ui/Reveal";

function OddsRings() {
  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
      <motion.svg
        viewBox="0 0 300 300"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="150" cy="150" r="140" fill="none" stroke="#7A7A7A" strokeWidth="2" strokeDasharray="6 14" opacity="0.5" />
      </motion.svg>
      <motion.svg
        viewBox="0 0 300 300"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="150" cy="150" r="112" fill="none" stroke="#00E8FF" strokeWidth="1.5" opacity="0.4" />
        <path d="M 150 38 L 160 50 L 140 50 Z" fill="#00E8FF" opacity="0.6" />
      </motion.svg>
      <motion.svg
        viewBox="0 0 300 300"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="150" cy="150" r="86" fill="none" stroke="#D72638" strokeWidth="1.5" strokeDasharray="3 9" opacity="0.55" />
      </motion.svg>

      <div className="absolute inset-[26%] rounded-full bg-gradient-to-br from-[#151515] via-black to-[#0a0a0a] border-2 border-brand-red/50 shadow-[0_0_50px_rgba(215,38,56,0.3)] flex flex-col items-center justify-center text-center px-4">
        <span className="font-display font-black text-lg sm:text-xl text-white leading-tight">
          {data.wheelLabel}
        </span>
        <span className="font-mono text-[10px] sm:text-xs tracking-widest uppercase text-brand-pink mt-1">
          {data.wheelSub}
        </span>
      </div>
    </div>
  );
}

function StatBlock({ label, value }) {
  return (
    <div>
      <p className="text-xs font-mono uppercase tracking-widest text-silver-border mb-1">{label}</p>
      <p className="font-display font-black text-4xl sm:text-5xl text-white">{value}</p>
    </div>
  );
}

export default function OddsSplit() {
  return (
    <section className="relative py-24 bg-bg-coal overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-0 w-72 h-72 -translate-y-1/2 bg-neon-purple/10 blur-[110px] rounded-full" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal direction="left">
          <span className="inline-block px-4 py-1.5 rounded-full border border-brand-red/50 text-brand-pink text-xs font-mono uppercase tracking-widest mb-6">
            {data.eyebrow}
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight text-white mb-5">
            {data.titleLine1}
            <br />
            <span className="text-brand-red">{data.titleLine2}</span>
          </h2>

          <div className="flex divide-x divide-graphite rounded-[14px] border border-graphite bg-white/[0.03] px-6 py-5 w-fit mb-6">
            <div className="pr-8">
              <StatBlock label={data.stats[0].label} value={data.stats[0].value} />
            </div>
            <div className="pl-8">
              <StatBlock label={data.stats[1].label} value={data.stats[1].value} />
            </div>
          </div>

          <p className="text-silver max-w-md">{data.description}</p>
        </Reveal>

        <Reveal direction="right">
          <OddsRings />
        </Reveal>
      </div>
    </section>
  );
}
