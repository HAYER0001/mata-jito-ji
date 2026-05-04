"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function GalleryTeaser() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="glass rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden"
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 50% 120%, rgba(120,60,220,0.18) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <span className="inline-block text-amber-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              Visual Tour
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Explore Our Campus
              <br />
              <span className="text-gradient-gold">in 3D</span>
            </h2>
            <p className="text-white/50 max-w-md mx-auto text-sm leading-relaxed mb-8">
              Rotate through our immersive 3D photo gallery. Drag, spin, and
              step inside Mata Jeeto Ji Girls College.
            </p>

            {/* Preview grid */}
            <div className="flex justify-center gap-3 mb-8 flex-wrap">
              {[
                { icon: "🏛️", label: "Campus" },
                { icon: "📚", label: "Library" },
                { icon: "🏠", label: "Hostel" },
                { icon: "💻", label: "Labs" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass-strong rounded-xl px-4 py-3 text-center w-20"
                >
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <div className="text-white/50 text-xs">{item.label}</div>
                </div>
              ))}
            </div>

            <a
              href="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-all duration-200 hover:scale-105 shadow-lg shadow-amber-400/20 text-sm"
            >
              Open 3D Gallery
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
