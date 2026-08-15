"use client";

import { useEffect, useRef } from "react";

type ParticleType = "ember" | "petals" | "wind" | "lightning";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  rotation: number;
  rotSpeed: number;
  life: number;
}

interface BreathingParticlesProps {
  type: ParticleType;
  color: string;
  className?: string;
}

export default function BreathingParticles({
  type,
  color,
  className = "",
}: BreathingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particleCount = isMobile
      ? { ember: 25, petals: 15, wind: 10, lightning: 5 }
      : { ember: 50, petals: 30, wind: 20, lightning: 10 };

    const count = particleCount[type];
    const particles: Particle[] = [];

    function createParticle(): Particle {
      const w = canvas!.width;
      const h = canvas!.height;
      switch (type) {
        case "ember":
          return {
            x: Math.random() * w,
            y: h + Math.random() * 20,
            size: 2 + Math.random() * 3,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: -(0.5 + Math.random() * 1),
            opacity: 0.3 + Math.random() * 0.7,
            rotation: 0,
            rotSpeed: 0,
            life: 1,
          };
        case "petals":
          return {
            x: Math.random() * w,
            y: -10,
            size: 3 + Math.random() * 5,
            speedX: (Math.random() - 0.5) * 0.8,
            speedY: 0.3 + Math.random() * 0.7,
            opacity: 0.3 + Math.random() * 0.6,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.02,
            life: 1,
          };
        case "wind":
          return {
            x: -10,
            y: Math.random() * h,
            size: 1 + Math.random() * 2,
            speedX: 2 + Math.random() * 2,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: 0.1 + Math.random() * 0.3,
            rotation: 0,
            rotSpeed: 0,
            life: 1,
          };
        case "lightning":
          return {
            x: Math.random() * w,
            y: Math.random() * h,
            size: 1 + Math.random(),
            speedX: 0,
            speedY: 0,
            opacity: 0,
            rotation: 0,
            rotSpeed: 0,
            life: Math.random(),
          };
      }
    }

    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }

    let animId: number;
    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        switch (type) {
          case "ember":
            p.x += p.speedX;
            p.y += p.speedY;
            p.opacity -= 0.003;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `${color}${Math.floor(p.opacity * 255)
              .toString(16)
              .padStart(2, "0")}`;
            ctx.fill();
            if (p.y < -10 || p.opacity <= 0) particles[i] = createParticle();
            break;

          case "petals":
            p.x += p.speedX + Math.sin(p.y * 0.01) * 0.3;
            p.y += p.speedY;
            p.rotation += p.rotSpeed;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
            ctx.fillStyle = `${color}${Math.floor(p.opacity * 255)
              .toString(16)
              .padStart(2, "0")}`;
            ctx.fill();
            ctx.restore();
            if (p.y > canvas.height + 10) particles[i] = createParticle();
            break;

          case "wind":
            p.x += p.speedX;
            p.y += p.speedY;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - 15 - Math.random() * 10, p.y);
            ctx.strokeStyle = `${color}${Math.floor(p.opacity * 255)
              .toString(16)
              .padStart(2, "0")}`;
            ctx.lineWidth = p.size;
            ctx.stroke();
            if (p.x > canvas.width + 30) particles[i] = createParticle();
            break;

          case "lightning":
            p.life -= 0.02;
            if (p.life <= 0) {
              particles[i] = createParticle();
              if (Math.random() > 0.95) {
                particles[i].opacity = 1;
              }
            }
            if (p.opacity > 0) {
              p.opacity -= 0.05;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size + Math.random() * 3, 0, Math.PI * 2);
              ctx.fillStyle = `${color}${Math.floor(
                Math.max(0, p.opacity) * 255
              )
                .toString(16)
                .padStart(2, "0")}`;
              ctx.shadowColor = color;
              ctx.shadowBlur = 10;
              ctx.fill();
              ctx.shadowBlur = 0;
            }
            break;
        }
      });

      animId = requestAnimationFrame(animate);
    }

    animate();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [type, color]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
