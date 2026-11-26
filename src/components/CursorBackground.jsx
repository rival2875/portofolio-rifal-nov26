"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";

export default function CursorBackground({ isLightMode }) {
  const containerRef = useRef(null);
  const primaryOrbRef = useRef(null);
  const secondaryOrbRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const primaryOrb = primaryOrbRef.current;
    const secondaryOrb = secondaryOrbRef.current;
    const canvas = canvasRef.current;
    if (!primaryOrb || !secondaryOrb || !canvas) return;

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // QuickTo GSAP untuk gerakan background glow super mulus mengikuti cursor
    const movePrimaryX = gsap.quickTo(primaryOrb, "x", {
      duration: 0.55,
      ease: "power3.out",
    });
    const movePrimaryY = gsap.quickTo(primaryOrb, "y", {
      duration: 0.55,
      ease: "power3.out",
    });

    const moveSecondaryX = gsap.quickTo(secondaryOrb, "x", {
      duration: 1.1,
      ease: "power2.out",
    });
    const moveSecondaryY = gsap.quickTo(secondaryOrb, "y", {
      duration: 1.1,
      ease: "power2.out",
    });

    // Partikel sparkle & jejak cahaya saat kursor bergerak
    const particles = [];
    let mouseX = width / 2;
    let mouseY = height / 2;
    let lastX = mouseX;
    let lastY = mouseY;

    const colors = isLightMode
      ? ["#9333EA", "#7E22CE", "#A855F7", "#6B21A8"]
      : ["#C084FC", "#A855F7", "#9333EA", "#E9D5FF", "#FFFFFF"];

    const spawnParticles = (x, y, speed) => {
      const count = Math.min(Math.floor(speed / 7) + 1, 3);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 1.6 + 0.4;
        particles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 0.3,
          size: Math.random() * 2.8 + 1.1,
          alpha: 1,
          decay: Math.random() * 0.02 + 0.015,
          color: colors[Math.floor(Math.random() * colors.length)],
          isStar: Math.random() > 0.55,
        });
      }
    };

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const dx = clientX - lastX;
      const dy = clientY - lastY;
      const speed = Math.hypot(dx, dy);

      mouseX = clientX;
      mouseY = clientY;
      lastX = clientX;
      lastY = clientY;

      movePrimaryX(clientX);
      movePrimaryY(clientY);
      moveSecondaryX(clientX);
      moveSecondaryY(clientY);

      if (containerRef.current) {
        containerRef.current.style.setProperty("--cursor-x", `${clientX}px`);
        containerRef.current.style.setProperty("--cursor-y", `${clientY}px`);
      }

      // Efek scale dinamis pada aura saat kursor digerakkan cepat
      const scaleBoost = Math.min(1 + speed / 120, 1.45);
      gsap.to(primaryOrb, {
        scale: scaleBoost,
        duration: 0.35,
        overwrite: "auto",
      });

      if (speed > 3) {
        spawnParticles(clientX, clientY, speed);
      }
    };

    const handleClick = (e) => {
      // Burst partikel saat klik di mana saja
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12;
        const velocity = Math.random() * 3 + 1.4;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          size: Math.random() * 3.2 + 1.6,
          alpha: 1,
          decay: 0.022,
          color: colors[Math.floor(Math.random() * colors.length)],
          isStar: true,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleClick, { passive: true });

    // Render loop partikel di canvas
    let animationFrameId;
    const drawStar = (cx, cy, spikes, outerRadius, innerRadius) => {
      let rot = (Math.PI / 2) * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.size *= 0.985;

        if (p.alpha <= 0 || p.size <= 0.3) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        if (p.isStar) {
          drawStar(p.x, p.y, 4, p.size * 1.7, p.size * 0.65);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLightMode]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ "--cursor-x": "50vw", "--cursor-y": "50vh" }}
    >
      {/* Interactive Grid Pattern yang menyala di sekitar posisi kursor */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage: isLightMode
            ? `linear-gradient(to right, rgba(147, 51, 234, 0.14) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(147, 51, 234, 0.14) 1px, transparent 1px)`
            : `linear-gradient(to right, rgba(192, 132, 252, 0.15) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(192, 132, 252, 0.15) 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(320px circle at var(--cursor-x) var(--cursor-y), black 0%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(320px circle at var(--cursor-x) var(--cursor-y), black 0%, transparent 100%)",
        }}
      />

      {/* Primary Glow Orb (mengikuti kursor dengan responsif di background) */}
      <div
        ref={primaryOrbRef}
        className={`absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full blur-[100px] will-change-transform ${
          isLightMode
            ? "bg-gradient-to-tr from-[#A855F7]/25 via-[#9333EA]/20 to-[#C084FC]/15"
            : "bg-gradient-to-tr from-[#9333EA]/25 via-[#A855F7]/20 to-[#C084FC]/15"
        }`}
      />

      {/* Secondary Trailing Aura (mengikuti di belakang dengan efek delay lembut) */}
      <div
        ref={secondaryOrbRef}
        className={`absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[130px] will-change-transform ${
          isLightMode
            ? "bg-[#C084FC]/20"
            : "bg-gradient-to-br from-[#7E22CE]/20 via-[#A855F7]/15 to-transparent"
        }`}
      />

      {/* Canvas untuk Partikel Sparkle & Jejak Kursor */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
