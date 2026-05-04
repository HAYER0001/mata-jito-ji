"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const subjects = [
  "Hindi Literature",
  "English Literature",
  "History",
  "Political Science",
  "Economics",
  "Geography",
  "Sociology",
  "Philosophy",
  "Sanskrit",
  "Home Science",
  "Public Administration",
  "Drawing & Painting",
];

const programFeatures = [
  {
    icon: "📜",
    title: "3-Year Program",
    desc: "Comprehensive undergraduate curriculum spanning six semesters.",
  },
  {
    icon: "🏛️",
    title: "MGSU Affiliated",
    desc: "Recognized degree from Maharaja Ganga Singh University, Bikaner.",
  },
  {
    icon: "👩‍🏫",
    title: "Expert Faculty",
    desc: "Dedicated educators committed to academic excellence and mentorship.",
  },
  {
    icon: "📊",
    title: "Holistic Growth",
    desc: "Beyond academics — sports, arts, and leadership development.",
  },
];

function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Academics() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="academics" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <span className="inline-block text-amber-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              Academics
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
              Bachelor of Arts
              <br />
              <span className="text-gradient-gold">(B.A. Program)</span>
            </h2>
            <div className="accent-bar w-48 mx-auto mb-6" />
            <p className="text-white/55 max-w-xl mx-auto text-base leading-relaxed">
              Our flagship undergraduate program empowers women with knowledge
              across arts, humanities, and social sciences — building confident,
              capable graduates ready for tomorrow.
            </p>
          </div>
        </FadeUp>

        {/* Program highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {programFeatures.map((feat, i) => (
            <FadeUp key={feat.title} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 h-full hover:bg-white/10 transition-colors duration-300 group">
                <div className="text-3xl mb-3">{feat.icon}</div>
                <h3 className="text-white font-semibold mb-2 group-hover:text-amber-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Subjects grid */}
        <div ref={sectionRef} className="glass rounded-3xl p-8 sm:p-10">
          <FadeUp>
            <h3 className="text-xl font-bold text-white mb-2">
              Subjects Offered
            </h3>
            <p className="text-white/45 text-sm mb-8">
              Students choose from a wide range of subjects to build their
              personal academic path.
            </p>
          </FadeUp>

          <div className="flex flex-wrap gap-3">
            {subjects.map((subject, i) => (
              <motion.span
                key={subject}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-sm text-white/80 hover:text-amber-400 hover:border-amber-400/30 transition-colors duration-200 cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400/60 flex-shrink-0" />
                {subject}
              </motion.span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <FadeUp delay={0.2}>
          <div className="mt-10 text-center">
            <p className="text-white/40 text-sm mb-4">
              Admissions open for academic year 2024–25
            </p>
            <a
              href="#footer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-all duration-200 hover:scale-105 text-sm shadow-lg shadow-amber-400/20"
            >
              Apply for Admission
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
        </FadeUp>
      </div>
    </section>
  );
}
