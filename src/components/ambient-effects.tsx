"use client";

import { useEffect, useRef } from "react";
import type { ThemeId } from "@/core/constants";

type Particle = {
  x: number;
  y: number;
  z: number;
  speed: number;
  size: number;
};

export function AmbientEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let theme = (document.documentElement.dataset.theme ?? "cyberpunk") as ThemeId;
    const pointer = { x: 0.5, y: 0.5 };
    let particles: Particle[] = [];

    const colors: Record<ThemeId, [string, string]> = {
      cyberpunk: ["86,242,214", "255,79,216"],
      cinematic: ["241,173,99", "255,244,224"],
      spatial: ["157,140,255", "81,219,255"],
      editorial: ["154,77,46", "195,150,90"],
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const particleCount = reducedMotion ? 18 : Math.min(85, Math.floor((width * height) / 15000));
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random(),
        speed: 0.08 + Math.random() * 0.28,
        size: 0.4 + Math.random() * 1.6,
      }));
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX / width;
      pointer.y = event.clientY / height;
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    const onThemeChange = (event: Event) => {
      theme = (event as CustomEvent<ThemeId>).detail;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const [primary, secondary] = colors[theme];

      if (theme === "spatial") {
        const glow = context.createRadialGradient(
          width * pointer.x,
          height * pointer.y,
          0,
          width * pointer.x,
          height * pointer.y,
          Math.max(width, height) * 0.58,
        );
        glow.addColorStop(0, `rgba(${primary},0.11)`);
        glow.addColorStop(0.5, `rgba(${secondary},0.035)`);
        glow.addColorStop(1, "transparent");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }

      particles.forEach((particle, index) => {
        if (!reducedMotion) {
          particle.y -= particle.speed * (theme === "spatial" ? 1.5 : 0.55);
          particle.x += Math.sin(index + particle.y * 0.004) * 0.08;
          if (particle.y < -8) {
            particle.y = height + 8;
            particle.x = Math.random() * width;
          }
        }
        const parallaxX = (pointer.x - 0.5) * 18 * particle.z;
        const parallaxY = (pointer.y - 0.5) * 18 * particle.z;
        context.beginPath();
        context.fillStyle = `rgba(${index % 4 === 0 ? secondary : primary},${0.08 + particle.z * 0.28})`;
        context.arc(particle.x + parallaxX, particle.y + parallaxY, particle.size * (0.5 + particle.z), 0, Math.PI * 2);
        context.fill();
      });

      if (!reducedMotion) animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("portfolio-theme-change", onThemeChange);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("portfolio-theme-change", onThemeChange);
    };
  }, []);

  return (
    <>
      <canvas aria-hidden="true" className="ambient-canvas" ref={canvasRef} />
      <div aria-hidden="true" className="ambient-grid" />
      <div aria-hidden="true" className="ambient-noise" />
      <div aria-hidden="true" className="cursor-aura" />
    </>
  );
}
