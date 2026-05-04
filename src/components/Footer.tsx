"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer
      id="footer"
      ref={ref}
      className="relative py-20 px-6 overflow-hidden"
    >
      {/* Top divider */}
      <div className="accent-bar w-full absolute top-0 left-0 opacity-40" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="glass rounded-3xl p-8 sm:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* College info */}
            <div className="md:col-span-1">
              <div className="text-xs font-medium tracking-[0.2em] text-amber-400 uppercase mb-2">
                Est. 2004
              </div>
              <h3 className="text-xl font-bold text-white mb-1">
                Mata Jeeto Ji Girls College
              </h3>
              <p className="text-white/40 text-sm mb-4">Suratgarh, Rajasthan</p>
              <p className="text-white/50 text-sm leading-relaxed">
                Empowering young women through quality education and holistic
                development since 2004.
              </p>
              <div className="mt-5 text-xs text-white/35">
                Affiliated with{" "}
                <span className="text-amber-400/70">
                  Maharaja Ganga Singh University, Bikaner
                </span>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-white/80 font-semibold text-sm mb-4 tracking-wide uppercase">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "Home", href: "#hero" },
                  { label: "Academics", href: "#academics" },
                  { label: "Facilities", href: "#facilities" },
                  { label: "Hostel", href: "#facilities" },
                  { label: "Admissions", href: "#footer" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/50 hover:text-amber-400 transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact / Admissions */}
            <div>
              <h4 className="text-white/80 font-semibold text-sm mb-4 tracking-wide uppercase">
                Admissions & Contact
              </h4>
              <div className="space-y-4">
                <div className="glass-strong rounded-xl p-4">
                  <p className="text-white/40 text-xs mb-1">Address</p>
                  <p className="text-white/75 text-sm">
                    Mata Jeeto Ji Girls College
                    <br />
                    Suratgarh, Sri Ganganagar
                    <br />
                    Rajasthan, India
                  </p>
                </div>
                <div className="glass-strong rounded-xl p-4">
                  <p className="text-white/40 text-xs mb-1">
                    Admissions Open
                  </p>
                  <p className="text-white/75 text-sm font-medium">
                    Academic Year 2024–25
                  </p>
                  <p className="text-white/45 text-xs mt-1">
                    Contact the college office for eligibility and dates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs text-center sm:text-left">
              © {new Date().getFullYear()} Mata Jeeto Ji Girls College, Suratgarh. All rights reserved.
            </p>
            <p className="text-white/25 text-xs">
              Affiliated · MGSU Bikaner
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
