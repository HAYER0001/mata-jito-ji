"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Facility = {
  id: string;
  icon: string;
  title: string;
  desc: string;
  bentoClass?: string;
  accent?: string;
  featured?: boolean;
};

const facilities: Facility[] = [
  {
    id: "hostel",
    icon: "🏠",
    title: "Safe Hostel for Girls",
    desc: "A secure, comfortable residential facility designed exclusively for our students. 24/7 security, wardens, nutritious meals, and a homely atmosphere — giving parents the peace of mind their daughters deserve.",
    bentoClass: "bento-hostel",
    accent: "from-amber-500/20 to-purple-600/20",
    featured: true,
  },
  {
    id: "study",
    icon: "📚",
    title: "Study Atmosphere",
    desc: "Quiet, well-lit reading halls designed to maximise focus and productivity.",
    accent: "from-blue-500/10 to-indigo-600/10",
  },
  {
    id: "wifi",
    icon: "📡",
    title: "Wi-Fi Campus",
    desc: "High-speed wireless internet across the entire campus.",
    accent: "from-cyan-500/10 to-blue-600/10",
  },
  {
    id: "library",
    icon: "🏛️",
    title: "Library",
    desc: "Thousands of volumes spanning arts, humanities, and reference materials with periodical subscriptions and digital resources.",
    bentoClass: "bento-library",
    accent: "from-violet-500/10 to-purple-600/10",
  },
  {
    id: "sports",
    icon: "🏸",
    title: "Sports Areas",
    desc: "Outdoor and indoor sports facilities encouraging physical wellness.",
    accent: "from-green-500/10 to-emerald-600/10",
  },
  {
    id: "computer",
    icon: "💻",
    title: "Computer Labs",
    desc: "Modern computer laboratories equipped with the latest hardware and software to build essential digital literacy and practical skills.",
    bentoClass: "bento-computer",
    accent: "from-sky-500/10 to-cyan-600/10",
  },
  {
    id: "cafeteria",
    icon: "🍽️",
    title: "Cafeteria",
    desc: "Affordable, nutritious meals served in a clean and welcoming space.",
    accent: "from-orange-500/10 to-red-600/10",
  },
  {
    id: "transport",
    icon: "🚌",
    title: "Transportation",
    desc: "Safe college bus routes connecting students from surrounding areas to ensure reliable daily commuting.",
    bentoClass: "bento-transport",
    accent: "from-yellow-500/10 to-amber-600/10",
  },
  {
    id: "healthcare",
    icon: "🏥",
    title: "On-site Healthcare",
    desc: "First-aid and medical assistance available on campus for student wellbeing.",
    accent: "from-rose-500/10 to-pink-600/10",
  },
];

function FacilityCard({
  facility,
  index,
}: {
  facility: Facility;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        delay: (index % 4) * 0.08,
      }}
      className={`${facility.bentoClass ?? ""} relative rounded-2xl overflow-hidden group transition-transform duration-300 hover:-translate-y-1`}
    >
      {/* Background gradient layer */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${facility.accent ?? "from-white/5 to-white/0"} transition-opacity duration-500 opacity-100 group-hover:opacity-150`}
        aria-hidden="true"
      />

      <div
        className={`relative h-full glass border border-white/10 rounded-2xl p-6 flex flex-col ${
          facility.featured ? "min-h-72 justify-between" : "justify-start"
        }`}
      >
        {facility.featured && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-400 text-xs font-medium tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Featured
            </span>
          </div>
        )}

        <div>
          <div
            className={`text-4xl mb-4 transition-transform duration-300 group-hover:scale-110 ${
              facility.featured ? "text-5xl" : ""
            }`}
          >
            {facility.icon}
          </div>
          <h3
            className={`font-bold text-white mb-2 group-hover:text-amber-400 transition-colors duration-200 ${
              facility.featured ? "text-2xl" : "text-base"
            }`}
          >
            {facility.title}
          </h3>
          <p
            className={`text-white/55 leading-relaxed ${
              facility.featured ? "text-base" : "text-sm"
            }`}
          >
            {facility.desc}
          </p>
        </div>

        {facility.featured && (
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex flex-wrap gap-3">
              {["24/7 Security", "Wardens", "Meals Included", "Girls Only"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full glass-strong text-white/70 border border-white/15"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        )}

        {/* Glow border on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            boxShadow: facility.featured
              ? "inset 0 0 0 1px rgba(212,160,23,0.3), 0 0 40px rgba(212,160,23,0.08)"
              : "inset 0 0 0 1px rgba(255,255,255,0.15)",
          }}
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
}

export default function Facilities() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="facilities" className="relative py-28 px-6">
      {/* Decorative orb */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] opacity-10 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, #7c3aed 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 36 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <span className="inline-block text-amber-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            Campus Life
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
            World-Class
            <br />
            <span className="text-gradient-gold">Facilities</span>
          </h2>
          <div className="accent-bar w-48 mx-auto mb-6" />
          <p className="text-white/55 max-w-xl mx-auto text-base leading-relaxed">
            Everything a student needs to thrive — safe, modern, and thoughtfully
            designed to support learning and wellbeing.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {facilities.map((facility, index) => (
            <FacilityCard key={facility.id} facility={facility} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
