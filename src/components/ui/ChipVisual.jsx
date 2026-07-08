import { motion } from "framer-motion";

/**
 * A single small "coin" that orbits around the chip.
 * It's rendered inside a rotating parent (the orbit) and counter-rotates
 * itself so the coin face stays upright while it travels, plus a gentle
 * vertical bob so the motion doesn't feel mechanically flat.
 *
 * radius is expressed as a percentage of the container's half-width
 * (0–50), so the orbit scales with the container at every breakpoint
 * instead of being pinned to a fixed pixel value.
 */
function OrbitCoin({ radiusPct, size, duration, delay = 0, reverse = false, label = "C" }) {
  return (
    <motion.div
      className="absolute inset-0 flex items-start justify-center"
      style={{ transformOrigin: "50% 50%" }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear", delay }}
    >
      <motion.div
        style={{ marginTop: `calc(50% - ${radiusPct}%)` }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <motion.div
          animate={{ rotate: reverse ? 360 : -360 }}
          transition={{ duration, repeat: Infinity, ease: "linear", delay }}
          className="rounded-full flex items-center justify-center font-display font-black text-black"
          style={{
            width: size,
            height: size,
            background: "linear-gradient(135deg, #E0E0E0, #7A7A7A 55%, #CCCCCC)",
            boxShadow: "0 0 14px rgba(224,224,224,0.35), inset 0 0 6px rgba(0,0,0,0.4)",
            fontSize: size * 0.42,
          }}
        >
          {label}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function ChipVisual() {
  return (
    <div className="relative w-[min(80vw,20rem)] h-[min(80vw,20rem)] sm:w-96 sm:h-96 mx-auto">
      {/* outer rotating ring */}
      <motion.svg
        viewBox="0 0 300 300"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="150" cy="150" r="140" fill="none" stroke="#7A7A7A" strokeWidth="2" strokeDasharray="4 10" opacity="0.6" />
        <circle cx="150" cy="150" r="120" fill="none" stroke="#9A00FF" strokeWidth="1.5" opacity="0.35" />
      </motion.svg>

      {/* counter-rotating ring */}
      <motion.svg
        viewBox="0 0 300 300"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="150" cy="150" r="100" fill="none" stroke="#00E8FF" strokeWidth="1" strokeDasharray="2 8" opacity="0.4" />
      </motion.svg>

      {/* orbiting coins — radius is a % of the container so it scales responsively */}
      <OrbitCoin radiusPct={47} size={26} duration={14} label="$" />
      <OrbitCoin radiusPct={47} size={20} duration={20} delay={2} reverse label="C" />
      <OrbitCoin radiusPct={40} size={16} duration={26} delay={5} label="¢" />
      <OrbitCoin radiusPct={40} size={22} duration={17} delay={1} reverse label="$" />

      {/* chip body */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-[#1a1a1a] via-black to-[#0a0a0a] border-4 border-[#7A7A7A]/70 shadow-[0_0_60px_rgba(215,38,56,0.35)] flex items-center justify-center">
        <div className="absolute inset-3 rounded-full border-2 border-dashed border-brand-red/40" />
        <div className="text-center">
          <div className="font-display font-black text-4xl sm:text-5xl text-white text-glow">CC</div>
          <div className="font-mono text-xs tracking-[0.3em] text-brand-pink mt-1">$CCHIP</div>
        </div>
      </div>

      {/* pulse glow */}
      <motion.div
        className="absolute inset-8 rounded-full pointer-events-none"
        animate={{
          boxShadow: [
            "0 0 20px 0 rgba(215,38,56,0.25)",
            "0 0 45px 8px rgba(215,38,56,0.4)",
            "0 0 20px 0 rgba(215,38,56,0.25)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
