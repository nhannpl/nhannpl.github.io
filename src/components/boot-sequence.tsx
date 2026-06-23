"use client";

import { useEffect, useState } from "react";

export function BootSequence() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || window.sessionStorage.getItem("portfolio-booted")) return;
    window.sessionStorage.setItem("portfolio-booted", "true");
    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const closeTimer = window.setTimeout(() => setClosing(true), 1450);
    const hideTimer = window.setTimeout(() => setVisible(false), 2050);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(closeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const skip = () => {
    setClosing(true);
    window.setTimeout(() => setVisible(false), 500);
  };

  if (!visible) return null;

  return (
    <div aria-live="polite" className="boot-sequence" data-closing={closing}>
      <div className="boot-sequence__scan" />
      <div className="boot-sequence__content">
        <span className="boot-sequence__code">PORTFOLIO.OS / 2026</span>
        <strong>Nhan Nguyen</strong>
        <span className="boot-sequence__status">Loading interface system</span>
        <div className="boot-sequence__track"><span /></div>
      </div>
      <button onClick={skip} type="button">Skip intro</button>
    </div>
  );
}
