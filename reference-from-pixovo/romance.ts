import type { Particle } from "../types";
import { getSprite } from "../sprites";

let idSeq = 0;

export function spawnRomanceEntrance(
  particles: Particle[],
  w: number,
  h: number,
  colors: string[],
  max: number
): void {
  const count = Math.min(max, max >= 40 ? 28 : 12);
  for (let i = 0; i < count; i++) {
    const isPetal = i % 3 !== 0;
    particles.push({
      id: ++idSeq,
      x: Math.random() * w,
      y: -20 - Math.random() * 120,
      vx: (Math.random() - 0.5) * 0.8,
      vy: 0.6 + Math.random() * 1.2,
      size: isPetal ? 18 + Math.random() * 14 : 12 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.9,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      type: isPetal ? "petal" : "sparkle",
      sprite: isPetal ? "petal" : "sparkle",
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.02 + Math.random() * 0.02,
      tilt: Math.random() * Math.PI,
      vTilt: 0.03 + Math.random() * 0.03,
      life: 0,
      maxLife: 300 + Math.random() * 100,
    });
  }
}

export function spawnRomanceBurst(
  particles: Particle[],
  originX: number,
  originY: number,
  colors: string[],
  count: number
): void {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 4.5;
    const isPetal = i % 2 === 0;
    particles.push({
      id: ++idSeq,
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1,
      size: isPetal ? 16 + Math.random() * 12 : 10 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.04,
      type: isPetal ? "petal" : "sparkle",
      sprite: isPetal ? "petal" : "sparkle",
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.03,
      tilt: Math.random() * Math.PI,
      vTilt: 0.04,
      life: 0,
      maxLife: 160 + Math.random() * 60,
      drag: 0.97,
      gravity: 0.04,
    });
  }
}

export function spawnRomancePhotoPop(
  particles: Particle[],
  x: number,
  y: number,
  colors: string[]
): void {
  for (let i = 0; i < 4; i++) {
    const angle = (Math.random() - 0.5) * Math.PI;
    const speed = 1.5 + Math.random() * 2.5;
    particles.push({
      id: ++idSeq,
      x,
      y,
      vx: Math.sin(angle) * speed,
      vy: -Math.cos(angle) * speed,
      size: 14 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.04,
      type: "petal",
      sprite: "petal",
      tilt: Math.random() * Math.PI,
      vTilt: 0.05,
      life: 0,
      maxLife: 80,
      drag: 0.96,
      gravity: 0.04,
    });
  }
}

export function updateRomance(particles: Particle[], w: number, h: number): void {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life++;

    if (p.life >= p.maxLife || p.y > h + 40 || p.x < -40 || p.x > w + 40) {
      particles.splice(i, 1);
      continue;
    }

    if (p.type === "petal") {
      p.wobble = (p.wobble || 0) + (p.wobbleSpeed || 0.02);
      p.x += p.vx + Math.sin(p.wobble) * 1.2;
      p.y += p.vy;
      p.rotation += p.vRot;
      if (p.tilt !== undefined && p.vTilt !== undefined) {
        p.tilt += p.vTilt;
      }
    } else {
      // Sparkle physics (gentle twinkling drift)
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      // Twinkle alpha
      p.alpha = 0.5 + Math.sin(p.life * 0.15) * 0.45;
    }

    if (p.life > p.maxLife - 50) {
      p.alpha = Math.min(p.alpha, Math.max(0, (p.maxLife - p.life) / 50));
    }
  }
}

export function drawRomanceParticle(ctx: CanvasRenderingContext2D, p: Particle): void {
  ctx.save();
  ctx.globalAlpha = p.alpha;
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  if (p.type === "petal") {
    const tiltScale = p.tilt !== undefined ? Math.cos(p.tilt) : 1;
    ctx.scale(1, tiltScale);
    const bmp = getSprite("petal");
    if (bmp) {
      ctx.drawImage(bmp, -p.size / 2, -p.size / 2, p.size, p.size);
    } else {
      // Petal fallback
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.5, p.size * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Sparkle (4-point star)
    const bmp = getSprite("sparkle");
    if (bmp) {
      ctx.drawImage(bmp, -p.size / 2, -p.size / 2, p.size, p.size);
    } else {
      ctx.fillStyle = "#f6c453";
      ctx.beginPath();
      const s = p.size * 0.5;
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(0, 0, s, 0);
      ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s);
      ctx.fill();
    }
  }
  ctx.restore();
}
