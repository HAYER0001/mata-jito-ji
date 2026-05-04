"use client";

import { motion, type Variants } from "framer-motion";

const floatVariants: Variants = {
  animate: {
    y: [0, -18, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
  },
};

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const stats = [
  { value: "20+", label: "Years of Excellence" },
  { value: "1000+", label: "Graduates" },
  { value: "B.A.", label: "Undergraduate Program" },
  { value: "MGSU", label: "Affiliated University" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
    >
      {/* Orbs */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute top-20 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }}
        aria-hidden="true"
      />
      <motion.div
        variants={floatVariants}
        animate="animate"
        style={{
          background: "radial-gradient(circle, #d97706, transparent)",
        }}
        className="absolute bottom-10 -right-32 w-80 h-80 rounded-full opacity-15 blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut" as const,
          delay: 1,
        }}
        className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #1d4ed8, transparent)" }}
        aria-hidden="true"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-amber-400 text-xs font-medium tracking-[0.15em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Established 2004 · Suratgarh, Rajasthan
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-gradient-white">Mata Jeeto Ji</span>
          <br />
          <span className="text-gradient-gold">Girls College</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-4"
        >
          Empowering young women through quality education — shaping futures,
          building character, and nurturing ambition.
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-sm text-white/40 mb-10 tracking-wide"
        >
          Affiliated with{" "}
          <span className="text-amber-400/80">
            Maharaja Ganga Singh University
          </span>
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <a
            href="#academics"
            className="px-8 py-3.5 rounded-full font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-all duration-200 shadow-lg shadow-amber-400/20 hover:shadow-amber-400/40 hover:scale-105 text-sm"
          >
            Explore Programs
          </a>
          <a
            href="#facilities"
            className="px-8 py-3.5 rounded-full font-medium text-white glass hover:bg-white/10 transition-all duration-200 text-sm border border-white/20"
          >
            Our Facilities
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl px-4 py-5 text-center hover:bg-white/10 transition-colors duration-300"
            >
              <div className="text-2xl sm:text-3xl font-bold text-gradient-gold mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-white/50 tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-amber-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
