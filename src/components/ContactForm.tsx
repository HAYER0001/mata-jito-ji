"use client";

import {
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useFormStatus } from "react-dom";
import { motion, useInView } from "framer-motion";
import { sendEmail, type ContactFormState } from "@/app/actions/sendEmail";
import Toast from "./Toast";

// ─── Submit button (useFormStatus must live inside the <form>) ────────────────

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl font-semibold text-black bg-amber-400 hover:bg-amber-300 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-400/20 hover:shadow-amber-400/30 text-sm"
    >
      {pending ? (
        <>
          <svg
            className="w-4 h-4 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Sending…
        </>
      ) : (
        <>
          Send Message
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
              d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
            />
          </svg>
        </>
      )}
    </button>
  );
}

// ─── Field wrapper ────────────────────────────────────────────────────────────

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-white/60 tracking-wide uppercase">
        {label}
        {required && <span className="text-amber-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1.5 text-xs text-rose-400"
        >
          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </motion.p>
      )}
    </div>
  );
}

// Shared input class
const inputClass =
  "w-full bg-white/5 border border-white/12 hover:border-white/20 focus:border-amber-400/50 focus:bg-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-all duration-200 ring-0 focus:ring-2 focus:ring-amber-400/15";

// ─── Contact info sidebar ─────────────────────────────────────────────────────

const contactItems = [
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: "Address",
    value: "Mata Jeeto Ji Girls College\nSuratgarh, Sri Ganganagar\nRajasthan – 335804",
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: "Email",
    value: "info@mjjgc.in",
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Office Hours",
    value: "Monday – Saturday\n9:00 AM – 4:00 PM IST",
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
    label: "Affiliated With",
    value: "Maharaja Ganga Singh University\nBikaner, Rajasthan",
  },
];

// ─── Main ContactForm Component ───────────────────────────────────────────────

export default function ContactForm() {
  const [state, formAction] = useActionState<ContactFormState, FormData>(
    sendEmail,
    null
  );
  const [toastVisible, setToastVisible] = useState(false);
  const [toastType, setToastType] = useState<"success" | "error">("success");
  const [charCount, setCharCount] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const dismissToast = useCallback(() => setToastVisible(false), []);

  // React to action state changes
  useEffect(() => {
    if (!state) return;
    if (state.success) {
      setToastType("success");
      formRef.current?.reset();
      setCharCount(0);
    } else if (!state.errors) {
      // Network/service error (no field-level errors)
      setToastType("error");
    }
    if (state.success || !state.errors) {
      setToastVisible(true);
    }
  }, [state]);

  return (
    <>
      {/* Toast notification */}
      <Toast
        visible={toastVisible}
        type={toastType}
        message={state?.message ?? ""}
        onDismiss={dismissToast}
      />

      <section id="contact" className="relative py-28 px-6" ref={sectionRef}>
        {/* Ambient glow */}
        <div
          className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[700px] h-[300px] opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #d4a017, transparent)" }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block text-amber-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              Get in Touch
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
              Send Us a{" "}
              <span className="text-gradient-gold">Message</span>
            </h2>
            <div className="accent-bar w-48 mx-auto mb-5" />
            <p className="text-white/50 max-w-md mx-auto text-sm leading-relaxed">
              Have a question about admissions, facilities, or our programs? We'd
              love to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
            {/* ── Form card ─────────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <div className="glass rounded-3xl p-6 sm:p-8 border border-white/10">
                <form ref={formRef} action={formAction} noValidate className="space-y-5">
                  {/* Name + Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Full Name" error={state?.errors?.name} required>
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="e.g. Priya Sharma"
                        maxLength={100}
                        className={inputClass}
                        aria-describedby={state?.errors?.name ? "name-error" : undefined}
                      />
                    </Field>

                    <Field label="Email Address" error={state?.errors?.email} required>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={inputClass}
                        aria-describedby={state?.errors?.email ? "email-error" : undefined}
                      />
                    </Field>
                  </div>

                  {/* Phone */}
                  <Field label="Phone Number" error={state?.errors?.phone}>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm select-none">
                        +91
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="98XXXXXXXX (optional)"
                        className={`${inputClass} pl-12`}
                      />
                    </div>
                  </Field>

                  {/* Message */}
                  <Field label="Message" error={state?.errors?.message} required>
                    <div className="relative">
                      <textarea
                        name="message"
                        rows={5}
                        maxLength={2000}
                        placeholder="Tell us about your query, interest in admissions, or anything else…"
                        className={`${inputClass} resize-none`}
                        onChange={(e) => setCharCount(e.target.value.length)}
                      />
                      <span
                        className={`absolute bottom-3 right-3 text-[10px] tabular-nums ${
                          charCount > 1800 ? "text-amber-400" : "text-white/20"
                        }`}
                      >
                        {charCount}/2000
                      </span>
                    </div>
                  </Field>

                  {/* General error (no field errors but action failed) */}
                  {state && !state.success && !state.errors && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {state.message}
                    </motion.div>
                  )}

                  <SubmitButton />

                  <p className="text-[11px] text-white/25 text-center leading-relaxed">
                    Your information is only used to respond to your enquiry and is
                    never shared with third parties.
                  </p>
                </form>
              </div>
            </motion.div>

            {/* ── Contact info sidebar ───────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="lg:col-span-2 flex flex-col gap-4"
            >
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="glass rounded-2xl p-5 flex items-start gap-4 hover:bg-white/8 transition-colors duration-300 group"
                >
                  <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 group-hover:bg-amber-400/15 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-white/40 tracking-wide uppercase mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm text-white/75 leading-relaxed whitespace-pre-line">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}

              {/* Admissions badge */}
              <div className="glass rounded-2xl p-5 border border-amber-400/15 bg-amber-400/5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-xs text-amber-400 font-semibold tracking-wide uppercase">
                    Admissions Open
                  </span>
                </div>
                <p className="text-sm text-white/65 leading-relaxed">
                  Applications are being accepted for the{" "}
                  <strong className="text-white/80">2024–25</strong> academic
                  year. Send us a message or visit the campus office.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
