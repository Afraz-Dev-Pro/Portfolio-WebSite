"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const SESSION_KEY = "afraz-portfolio-loaded";

export function Preloader() {
  const reduceMotion = useReducedMotion();
  const motionDisabled = reduceMotion ?? (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || sessionStorage.getItem(SESSION_KEY)) {
      const immediate = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(immediate);
    }

    sessionStorage.setItem(SESSION_KEY, "true");
    const started = performance.now();
    const progressTimer = window.setInterval(() => setPercent(Math.min(100, Math.round((performance.now() - started) / 6.5))), 16);
    const timeout = window.setTimeout(() => setVisible(false), 650);
    return () => { window.clearInterval(progressTimer); window.clearTimeout(timeout); };
  }, [reduceMotion]);

  return <AnimatePresence>
    {visible && <motion.div className="preloader" initial={{ y: 0 }} animate={{ y: 0 }} exit={motionDisabled ? { opacity: 0 } : { y: "-100%" }} transition={{ duration: motionDisabled ? 0.01 : 0.85, ease: [0.76, 0, 0.24, 1] }} aria-label="Loading Afraz Ahamed portfolio" role="status">
      <div className="preloader-inner">
        <svg className="preloader-circuit" viewBox="0 0 340 180" fill="none" aria-hidden="true"><path d="M12 90h75l24-24h118l24 24h75M42 45h76l18 18m114 72h-76l-18-18M88 135H32m220-90h56" stroke="currentColor" strokeWidth="1"/><circle cx="12" cy="90" r="3" fill="currentColor"/><circle cx="328" cy="90" r="3" fill="currentColor"/><circle cx="280" cy="45" r="3" fill="currentColor"/><circle cx="88" cy="135" r="3" fill="currentColor"/></svg>
        <span className="preloader-mark">AFRAZ.SYS</span>
        <motion.div className="preloader-track" aria-hidden="true"><motion.div className="preloader-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.62, ease: "easeInOut" }} /></motion.div>
        <span className="preloader-percent">INITIALIZING / {percent}%</span>
      </div>
    </motion.div>}
  </AnimatePresence>;
}
