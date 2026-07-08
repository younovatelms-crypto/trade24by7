import { motion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "../ui/Button";
import ChipVisual from "../ui/ChipVisual";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-black bg-grid">
      {/* fog / glow blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-neon-purple/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-brand-red/25 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 w-[24rem] h-[24rem] rounded-full bg-neon-cyan/10 blur-[110px]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-16 items-center w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-red/60 text-brand-pink text-xs font-mono tracking-widest uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
            Fully on-chain roulette
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-white text-glow"
          >
            The Dealer
            <br />
            <span className="text-brand-red">Is Code.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 text-silver text-lg max-w-lg"
          >
            CodeCroupier is a fully on-chain casino powered by verifiable
            smart-contract logic and C-Chip ($CCHIP). No hidden backend.
            No black box. Just the wheel, the wallet, and the contract.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <PrimaryButton>Launch Roulette</PrimaryButton>
            <SecondaryButton>View Contract</SecondaryButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: -6 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <ChipVisual />
        </motion.div>
      </div>
    </section>
  );
}
