import { motion } from "framer-motion";
import { useState } from "react";

/**
 * ============================================================================
 * ASSET PATHS — update these three to match your real files in /assets/coin
 * ============================================================================
 * MASCOT_SRC  → the main character/robot/chip image (front-and-center)
 * COIN_SRC    → the small coin image used for every orbiting coin
 * GROUND_SRC  → optional soft elliptical shadow under the mascot (screenshot
 *               style). Leave null to fall back to a CSS-drawn shadow.
 */
const MASCOT_SRC = "/assets/coin/mascot.png";
const COIN_SRC = "/assets/coin/coin.png";
const GROUND_SRC = null; // e.g. "/assets/coin/ground-shadow.png"

/**
 * A single small coin image that orbits around the mascot.
 * It's rendered inside a rotating parent (the orbit) and counter-rotates
 * itself so the coin face stays upright while it travels, plus a gentle
 * vertical bob so the motion doesn't feel mechanically flat.
 *
 * radius is expressed as a percentage of the container's half-width
 * (0–50), so the orbit scales with the container at every breakpoint
 * instead of being pinned to a fixed pixel value.
 */
function OrbitCoin({ radiusPct, size, duration, delay = 0, reverse = false, src, glowRgb }) {
  const [failed, setFailed] = useState(false);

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
          className="rounded-full flex items-center justify-center"
          style={{
            width: size,
            height: size,
            filter: `drop-shadow(0 0 8px rgba(${glowRgb},0.55))`,
          }}
        >
          {!failed && src ? (
            <img
              src={src}
              alt=""
              className="w-full h-full object-contain select-none pointer-events-none"
              draggable={false}
              onError={() => setFailed(true)}
            />
          ) : (
            // Fallback so the layout never breaks if the asset path is wrong
            <div
              className="w-full h-full rounded-full flex items-center justify-center font-display font-black text-black text-xs"
              style={{ background: "linear-gradient(135deg, #FFD86B, #B8860B 55%, #FFE9A8)" }}
            >
              $
            </div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * glowRgb lets a parent (e.g. the Hero carousel) sync the mascot's pulse
 * color to whatever accent is currently active, so the whole hero feels
 * like one coordinated moment rather than a static visual next to
 * changing text. Defaults to the brand red used elsewhere in the site.
 */
export default function ChipVisual({ glowRgb = "215,38,56" }) {
  const [mascotFailed, setMascotFailed] = useState(false);

  return (
    <div className="relative w-[min(80vw,22rem)] h-[min(80vw,22rem)] sm:w-[26rem] sm:h-[26rem] mx-auto">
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

      {/* orbiting coin images — radius is a % of the container so it scales responsively */}
      <OrbitCoin radiusPct={47} size={34} duration={14} src={COIN_SRC} glowRgb={glowRgb} />
      <OrbitCoin radiusPct={47} size={26} duration={20} delay={2} reverse src={COIN_SRC} glowRgb={glowRgb} />
      <OrbitCoin radiusPct={40} size={20} duration={26} delay={5} src={COIN_SRC} glowRgb={glowRgb} />
      <OrbitCoin radiusPct={40} size={28} duration={17} delay={1} reverse src={COIN_SRC} glowRgb={glowRgb} />

      {/* mascot — floats gently, glow pulses with the active brand color */}
      <motion.div
        className="absolute inset-10 flex items-center justify-center"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="relative w-full h-full flex items-center justify-center"
          animate={{
            filter: [
              `drop-shadow(0 0 25px rgba(${glowRgb},0.35))`,
              `drop-shadow(0 0 45px rgba(${glowRgb},0.55))`,
              `drop-shadow(0 0 25px rgba(${glowRgb},0.35))`,
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {!mascotFailed ? (
            <img
              src={MASCOT_SRC}
              alt="CodeCroupier mascot"
              className="w-[80%] h-[80%] object-contain select-none pointer-events-none"
              draggable={false}
              onError={() => setMascotFailed(true)}
            />
          ) : (
            // Fallback to the original CSS chip if the image path isn't set yet
            <div className="w-[75%] h-[75%] rounded-full bg-gradient-to-br from-[#1a1a1a] via-black to-[#0a0a0a] border-4 border-[#7A7A7A]/70 flex items-center justify-center">
              <div className="absolute inset-3 rounded-full border-2 border-dashed border-brand-red/40" />
              <div className="text-center">
                <div className="font-display font-black text-4xl sm:text-5xl text-white text-glow">CodeCroupier</div>
                <div className="font-mono text-xs tracking-[0.3em] text-brand-pink mt-1">$CCHIP</div>
              </div>
            </div>
          )}
        </motion.div>

        {/* ground shadow beneath the mascot, screenshot-style */}
        {GROUND_SRC ? (
          <img
            src={GROUND_SRC}
            alt=""
            className="absolute bottom-[6%] w-[55%] opacity-70 select-none pointer-events-none"
            draggable={false}
          />
        ) : (
          <motion.div
            className="absolute bottom-[8%] w-[50%] h-6 rounded-full blur-md"
            animate={{ backgroundColor: `rgba(${glowRgb},0.35)`, opacity: [0.5, 0.7, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </motion.div>

      {/* ambient pulse glow behind everything */}
      <motion.div
        className="absolute inset-10 rounded-full pointer-events-none -z-10"
        animate={{
          boxShadow: [
            `0 0 20px 0 rgba(${glowRgb},0.25)`,
            `0 0 45px 8px rgba(${glowRgb},0.4)`,
            `0 0 20px 0 rgba(${glowRgb},0.25)`,
          ],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}