"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ToastProps {
  visible: boolean;
  type: "success" | "error";
  message: string;
  onDismiss: () => void;
  duration?: number;
}

export default function Toast({
  visible,
  type,
  message,
  onDismiss,
  duration = 5000,
}: ToastProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (visible) {
      timerRef.current = setTimeout(onDismiss, duration);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible, onDismiss, duration]);

  const isSuccess = type === "success";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="alert"
          aria-live="polite"
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.96 }}
          transition={{ type: "spring", damping: 28, stiffness: 380 }}
          className="fixed top-6 right-4 sm:right-6 z-[100] w-[calc(100vw-2rem)] sm:w-auto sm:max-w-sm"
        >
          <div className="glass-strong rounded-2xl overflow-hidden border border-white/15 shadow-2xl shadow-black/50">
            {/* Colour bar */}
            <div
              className={`h-0.5 w-full ${
                isSuccess
                  ? "bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                  : "bg-gradient-to-r from-transparent via-rose-500 to-transparent"
              }`}
            />

            <div className="flex items-start gap-3 p-4 pr-3">
              {/* Icon */}
              <div
                className={`flex-shrink-0 mt-0.5 w-8 h-8 rounded-full flex items-center justify-center ${
                  isSuccess ? "bg-amber-400/15" : "bg-rose-500/15"
                }`}
              >
                {isSuccess ? (
                  <svg
                    className="w-4 h-4 text-amber-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-rose-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                    />
                  </svg>
                )}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0 pt-0.5">
                <p
                  className={`text-sm font-semibold mb-0.5 ${
                    isSuccess ? "text-amber-400" : "text-rose-400"
                  }`}
                >
                  {isSuccess ? "Message Sent!" : "Something went wrong"}
                </p>
                <p className="text-xs text-white/60 leading-relaxed">{message}</p>
              </div>

              {/* Dismiss */}
              <button
                onClick={onDismiss}
                className="flex-shrink-0 w-7 h-7 rounded-full glass flex items-center justify-center text-white/40 hover:text-white/80 transition-colors"
                aria-label="Dismiss notification"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Progress bar */}
            <div className="h-0.5 bg-white/5">
              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: duration / 1000, ease: "linear" }}
                className={`h-full ${
                  isSuccess ? "bg-amber-400/50" : "bg-rose-500/50"
                }`}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
