/**
 * RomanceParticles — vanilla JS port of Pixovo's occasion-motion romance family
 * Source: src/Components/occasion-motion/families/romance.ts
 *
 * Floating rose petals, tiny hearts & twinkling gold sparkles on a lightweight canvas.
 */
(function (global) {
  let idSeq = 0;

  class RomanceParticles {
    constructor(canvas, opts = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.colors = opts.colors || ["#e27a96", "#f4b6c6", "#c44569", "#f6c453"];
      this.enabled = opts.enabled !== false;
      this.particles = [];
      this.max = opts.max || 30;
      this.raf = 0;
      this.w = 0;
      this.h = 0;

      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduced) this.enabled = false;

      this.resize = () => {
        const r = canvas.parentElement?.getBoundingClientRect();
        this.w = Math.max(1, r ? r.width : window.innerWidth);
        this.h = Math.max(1, r ? r.height : window.innerHeight);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = this.w * dpr;
        canvas.height = this.h * dpr;
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      this.resize();
      window.addEventListener("resize", this.resize);
      if (this.enabled) this.seed();
      this.loop();
    }

    setColors(colors) {
      this.colors = colors;
    }

    setEnabled(flag) {
      this.enabled = flag;
      if (!flag) {
        this.particles = [];
        this.ctx.clearRect(0, 0, this.w, this.h);
      } else {
        this.seed();
      }
    }

    seed() {
      const target = Math.min(this.max, 18);
      for (let i = 0; i < target; i++) {
        this.spawnAmbient(Math.random() * this.h);
      }
    }

    spawnAmbient(yOverride) {
      const roll = Math.random();
      const type = roll < 0.55 ? "petal" : roll < 0.8 ? "sparkle" : "heart";
      this.particles.push({
        id: ++idSeq,
        x: Math.random() * this.w,
        y: yOverride !== undefined ? yOverride : -20 - Math.random() * 80,
        vx: (Math.random() - 0.5) * 0.65,
        vy: type === "sparkle" ? 0.35 + Math.random() * 0.55 : 0.6 + Math.random() * 0.95,
        size: type === "petal" ? 13 + Math.random() * 11 : type === "heart" ? 9 + Math.random() * 7 : 8 + Math.random() * 7,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        alpha: type === "sparkle" ? 0.75 : 0.72,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        type,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.018 + Math.random() * 0.018,
        tilt: Math.random() * Math.PI,
        vTilt: 0.025 + Math.random() * 0.025,
        life: 0,
        maxLife: 420 + Math.random() * 240,
      });
    }

    burst(originX, originY, count = 28) {
      const x = originX !== undefined ? originX : this.w / 2;
      const y = originY !== undefined ? originY : this.h / 2;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.2 + Math.random() * 5.2;
        const type = i % 3 === 0 ? "heart" : i % 3 === 1 ? "petal" : "sparkle";
        this.particles.push({
          id: ++idSeq,
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size: type === "petal" ? 14 + Math.random() * 10 : 10 + Math.random() * 8,
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          alpha: 1,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.06,
          type,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.03,
          tilt: Math.random() * Math.PI,
          vTilt: 0.04,
          life: 0,
          maxLife: 110 + Math.random() * 55,
          drag: 0.96,
          gravity: 0.06,
          burst: true,
        });
      }
    }

    loop() {
      this.raf = requestAnimationFrame(() => this.loop());
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      if (this.enabled && this.particles.filter((p) => !p.burst).length < Math.min(this.max, 18)) {
        if (Math.random() < 0.06) this.spawnAmbient();
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life++;
        if (p.life >= p.maxLife || p.y > this.h + 40 || p.x < -50 || p.x > this.w + 50) {
          this.particles.splice(i, 1);
          continue;
        }
        if (p.burst) {
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.x += p.vx;
          p.y += p.vy;
        } else if (p.type === "petal" || p.type === "heart") {
          p.wobble += p.wobbleSpeed;
          p.x += p.vx + Math.sin(p.wobble) * 0.9;
          p.y += p.vy;
          p.tilt += p.vTilt;
        } else {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha = 0.4 + Math.sin(p.life * 0.14) * 0.45;
        }
        p.rotation += p.vRot;

        let alpha = p.alpha;
        if (p.life > p.maxLife - 50) {
          alpha = Math.min(alpha, Math.max(0, (p.maxLife - p.life) / 50));
        }

        this.draw(ctx, p, alpha);
      }
    }

    draw(ctx, p, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.type === "petal") {
        ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(p.tilt))));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.55);
        ctx.bezierCurveTo(p.size * 0.65, -p.size * 0.35, p.size * 0.6, p.size * 0.45, 0, p.size * 0.6);
        ctx.bezierCurveTo(-p.size * 0.6, p.size * 0.45, -p.size * 0.65, -p.size * 0.35, 0, -p.size * 0.55);
        ctx.fill();
      } else if (p.type === "heart") {
        const s = p.size * 0.055;
        ctx.scale(s, s);
        ctx.translate(-12, -12);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(12, 21);
        ctx.bezierCurveTo(5, 15, 1, 11.5, 1, 7.5);
        ctx.bezierCurveTo(1, 4, 3.7, 2, 6.5, 2);
        ctx.bezierCurveTo(9, 2, 11, 3.4, 12, 5.4);
        ctx.bezierCurveTo(13, 3.4, 15, 2, 17.5, 2);
        ctx.bezierCurveTo(20.3, 2, 23, 4, 23, 7.5);
        ctx.bezierCurveTo(23, 11.5, 19, 15, 12, 21);
        ctx.fill();
      } else {
        const s = p.size * 0.5;
        ctx.fillStyle = "#f6c453";
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.quadraticCurveTo(0, 0, s, 0);
        ctx.quadraticCurveTo(0, 0, 0, s);
        ctx.quadraticCurveTo(0, 0, -s, 0);
        ctx.quadraticCurveTo(0, 0, 0, -s);
        ctx.fill();
      }
      ctx.restore();
    }

    destroy() {
      cancelAnimationFrame(this.raf);
      window.removeEventListener("resize", this.resize);
    }
  }

  global.RomanceParticles = RomanceParticles;
})(window);
