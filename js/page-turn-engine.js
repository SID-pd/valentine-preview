/**
 * PageTurnEngine — vanilla JS port of Pixovo's curved CSS-3D strip page-turn engine
 * Source: src/app/element-editing/components/preview/book/PageTurnEngine.ts
 *
 * Features:
 * - Real curved sheet built from N nested vertical strips while moving
 * - Per-strip directional lighting (shade + specular gloss)
 * - Cast shadows thrown onto pages underneath
 * - Hardcover boards, dynamic page-stack thickness, table ground shadow
 * - Closed-book centering (front cover left-offset, back cover right-offset)
 * - Pointer drag/flick with momentum, tap sides, keyboard arrows, Home/End
 * - Toggleable `curl` strength (curved vs flat flip) & `mode` (spread vs single)
 */
(function (global) {
  const DEG = Math.PI / 180;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const div = (cls, parent) => {
    const d = document.createElement("div");
    d.className = cls;
    if (parent) parent.appendChild(d);
    return d;
  };
  const MAX_ANIMATED = 1;

  class PageTurnEngine {
    constructor(root, opts = {}) {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const narrow = typeof window !== "undefined" && window.innerWidth <= 768;

      this.o = {
        mode: opts.mode || (narrow ? "single" : "spread"),
        aspect: opts.aspect || 1,
        strips: opts.strips || (narrow ? 16 : 24),
        curl: opts.curl !== undefined ? opts.curl : 26,
        duration: opts.duration || 950,
        perspective: opts.perspective || 4.5,
        overhang: opts.overhang !== undefined ? opts.overhang : 0.022,
        edge: opts.edge !== undefined ? opts.edge : 0.9,
        start: opts.start || 0,
        keyboard: opts.keyboard !== false,
        onChange: opts.onChange || null,
        onLayout: opts.onLayout || null,
      };

      if (reduced) {
        this.o.duration = Math.min(this.o.duration, 380);
        this.o.curl = 0;
      }

      this.root = root;
      this.single = this.o.mode === "single";
      const q = (sel) => root.querySelector(sel);
      this.shift = q(".pv-shift");
      this.book = q(".pv-book");
      this.boardL = q(".pv-board.l");
      this.boardR = q(".pv-board.r");
      this.stackL = q(".pv-stack.l");
      this.stackR = q(".pv-stack.r");
      this.ground = q(".pv-ground");

      this.leaves = [];
      this.listeners = [];
      this.ro = null;
      this.raf = 0;
      this.drag = null;
      this.weights = [];
      this.W = 0;
      this.H = 0;
      this.ov = 3;

      const els = Array.from(this.book.querySelectorAll(":scope > .pv-leaf"));
      this.L = els.length;
      this.maxIndex = this.single ? Math.max(0, this.L - 1) : this.L;
      this.index = clamp(Math.round(this.o.start || 0), 0, this.maxIndex);

      if (this.single) this.root.classList.add("is-single");
      else this.root.classList.remove("is-single");

      els.forEach((el, k) => {
        const f = (sel) => el.querySelector(sel);
        this.leaves.push({
          k,
          el,
          flat: f(".pv-flat"),
          curl: f(".pv-curl"),
          castR: f(".pv-cast.r"),
          castL: f(".pv-cast.l"),
          fp: f(".pv-face.front > .pv-page"),
          bp: f(".pv-face.back > .pv-page"),
          stiff: Number(el.dataset.stiff) || 1,
          p: k < this.index ? 1 : 0,
          from: 0,
          to: k < this.index ? 1 : 0,
          t0: 0,
          dur: 0,
          anim: false,
          started: false,
          dragging: false,
          dir: 1,
          dirS: 1,
          mode: null,
          strips: null,
        });
      });

      this.on(root, "pointerdown", (e) => this.down(e));
      this.on(root, "pointermove", (e) => this.move(e));
      this.on(root, "pointerup", (e) => this.up(e));
      this.on(root, "pointercancel", (e) => this.up(e));
      this.on(root, "dragstart", (e) => e.preventDefault());

      if (this.o.keyboard) {
        this.on(document, "keydown", (e) => {
          const t = e.target;
          if (
            t &&
            (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)
          )
            return;
          if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
          if (e.key === "ArrowRight" || e.key === "PageDown") {
            e.preventDefault();
            this.next();
          } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
            e.preventDefault();
            this.prev();
          } else if (e.key === "Home") {
            this.goTo(0);
          } else if (e.key === "End") {
            this.goTo(this.maxIndex);
          }
        });
      }

      if (typeof ResizeObserver !== "undefined") {
        this.ro = new ResizeObserver(() => this.layout());
        this.ro.observe(root);
      } else {
        this.on(window, "resize", () => this.layout());
      }
      this.layout();
    }

    setCurl(curlDeg) {
      this.o.curl = curlDeg;
    }

    setMode(mode) {
      if (this.o.mode === mode) return;
      this.o.mode = mode;
      this.single = mode === "single";
      this.maxIndex = this.single ? Math.max(0, this.L - 1) : this.L;
      this.index = clamp(this.index, 0, this.maxIndex);
      if (this.single) this.root.classList.add("is-single");
      else this.root.classList.remove("is-single");
      this.W = 0; // force relayout
      this.layout();
      this.goTo(this.index, { instant: true });
      this.o.onChange?.(this.index);
    }

    next() {
      this.goTo(this.index + 1);
    }
    prev() {
      this.goTo(this.index - 1);
    }

    goTo(n, opts) {
      n = clamp(Math.round(n), 0, this.maxIndex);
      if (opts?.instant) {
        this.leaves.forEach((l) => {
          const to = l.k < n ? 1 : 0;
          l.p = l.from = l.to = to;
          l.anim = false;
          l.mode = null;
        });
        this.index = n;
        this.o.onChange?.(n);
        this.kick();
        return;
      }
      const changing = this.leaves.filter((l) => l.to !== (l.k < n ? 1 : 0));
      if (!changing.length) return;
      const forward = n > this.index;
      changing.sort((a, b) => (forward ? a.k - b.k : b.k - a.k));
      const snap = Math.max(0, changing.length - MAX_ANIMATED);
      const gap = Math.min(115, 680 / Math.max(1, changing.length - snap));
      changing.forEach((l, i) => {
        const to = l.k < n ? 1 : 0;
        if (i < snap) {
          l.p = l.from = l.to = to;
          l.anim = false;
          l.mode = null;
        } else {
          this.setTarget(l, to, (i - snap) * gap);
        }
      });
      this.recount();
      this.kick();
    }

    destroy() {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
      this.listeners.forEach(([t, n, f]) => t.removeEventListener(n, f));
      this.listeners = [];
      this.ro?.disconnect();
      this.leaves.forEach((l) => {
        if (l.curl) l.curl.textContent = "";
      });
    }

    on(t, n, f) {
      t.addEventListener(n, f);
      this.listeners.push([t, n, f]);
    }

    layout() {
      const r = this.root.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return;
      const ovr = this.o.overhang,
        N = this.o.strips;
      const m = this.single
        ? 18
        : Math.max(24, Math.min(46, Math.round(Math.min(r.width, r.height) * 0.06)));
      const byWidth = this.single
        ? (r.width - 2 * m) / (1 + ovr)
        : (r.width - 2 * m) / 2 / (1 + ovr);
      const byHeight = ((r.height - 2 * m) * this.o.aspect) / (1 + 2 * ovr);
      const W = Math.max(80, Math.floor(Math.min(byWidth, byHeight)));
      const H = Math.round(W / this.o.aspect);
      if (W === this.W && H === this.H) return;
      this.W = W;
      this.H = H;
      this.ov = Math.max(3, Math.round(W * ovr));
      const s = this.root.style;
      s.setProperty("--W", W + "px");
      s.setProperty("--H", H + "px");
      s.setProperty("--u", W / 100 + "px");
      s.setProperty("--ov", this.ov + "px");
      this.book.style.perspective = this.o.perspective * W + "px";
      this.book.style.perspectiveOrigin = "50% 50%";

      const w = [];
      let sum = 0;
      for (let i = 0; i < N; i++) {
        const v = 0.35 + i / Math.max(1, N - 1);
        w.push(v);
        sum += v;
      }
      this.weights = w.map((v) => v / sum);

      this.leaves.forEach((l) => {
        if (l.mode === "f") l.mode = null;
      });
      this.o.onLayout?.(W, H);
      this.kick();
    }

    setTarget(l, to, delay = 0) {
      if (l.p > 0 && l.p < 1) delay = 0;
      l.from = l.p;
      l.to = to;
      l.t0 = performance.now() + delay;
      l.dur = this.o.duration * (0.45 + 0.55 * Math.abs(to - l.p));
      l.anim = true;
      l.started = false;
      l.dir = to > l.p ? 1 : -1;
    }

    recount() {
      const idx = this.leaves.filter((l) => l.to === 1).length;
      if (idx !== this.index) {
        this.index = idx;
        this.o.onChange?.(idx);
      }
    }

    kick() {
      if (!this.raf) this.raf = requestAnimationFrame((t) => this.tick(t));
    }

    tick(now) {
      this.raf = 0;
      let active = false;
      for (const l of this.leaves) {
        if (l.dragging || !l.anim) continue;
        const t = (now - l.t0) / l.dur;
        if (t < 0) {
          active = true;
          continue;
        }
        if (!l.started) l.started = true;
        if (t >= 1) {
          l.p = l.to;
          l.anim = false;
        } else {
          l.p = l.from + (l.to - l.from) * ease(t);
          active = true;
        }
      }
      this.render();
      const busy = active || this.drag?.started === true;
      this.root.dataset.turning = busy ? "1" : "0";
      if (active) this.raf = requestAnimationFrame((t) => this.tick(t));
    }

    render() {
      if (!this.leaves.length) return;
      for (const l of this.leaves) this.renderLeaf(l);

      const lv = this.leaves,
        W = this.W,
        L = this.L;
      let sum = 0;
      for (const l of lv) sum += l.p;
      const edge = (this.ov * this.o.edge) / L;
      const lt = sum * edge,
        rt = (L - sum) * edge;

      if (this.single) {
        this.shift.style.transform = `translateX(${-W / 2}px)`;
        this.boardL.style.opacity = "0";
        this.stackL.style.opacity = "0";
        this.boardR.style.opacity = "1";
        this.stackR.style.width = rt + "px";
        this.stackR.style.opacity = "1";
        this.placeGround(0, 1);
        return;
      }

      const p0 = lv[0].p,
        pL = lv[L - 1].p;
      const visL = Math.min(1, p0 * 6),
        visR = Math.min(1, (1 - pL) * 6);
      this.shift.style.transform = `translateX(${(-W / 2) * (1 - p0) + (W / 2) * pL}px)`;
      this.boardL.style.opacity = String(visL);
      this.boardR.style.opacity = String(visR);
      this.stackL.style.left = -lt + "px";
      this.stackL.style.width = lt + "px";
      this.stackL.style.opacity = String(visL);
      this.stackR.style.width = rt + "px";
      this.stackR.style.opacity = String(visR);
      this.placeGround(visL, visR);
    }

    placeGround(visL, visR) {
      if (!this.ground) return;
      const W = this.W,
        ov = this.ov;
      const left = W * (1 - visL) - ov * 1.5;
      this.ground.style.left = left + "px";
      this.ground.style.width = W * (visL + visR) + ov * 3 + "px";
    }

    renderLeaf(l) {
      const moving = l.dragging || (l.anim && l.started);
      if (!moving && (l.p <= 0 || l.p >= 1)) {
        const side = l.p >= 1 ? 1 : 0;
        if (l.mode !== side) {
          l.mode = side;
          l.flat.style.display = "";
          l.flat.style.transform = side ? "rotateY(-180deg)" : "none";
          l.curl.style.display = "none";
          l.curl.textContent = "";
          l.strips = null;
          for (const c of [l.castR, l.castL]) {
            c.style.opacity = "0";
            c.style.width = "0px";
            c.style.removeProperty("--s");
            c.style.removeProperty("--a");
          }
        }
        l.el.style.zIndex = String(10 + (side ? l.k : this.L - l.k));
        const near = l.k >= this.index - 3 && l.k <= this.index + 2;
        l.el.style.display = near && !(this.single && side) ? "" : "none";
        return;
      }

      if (l.mode !== "f") {
        l.mode = "f";
        l.flat.style.display = "none";
        l.curl.style.display = "";
        l.el.style.display = "";
        this.build(l);
      }
      l.el.style.zIndex = String(100 + (l.p < 0.5 ? this.L - l.k : l.k));

      const N = this.o.strips,
        W = this.W,
        S = W / N;
      const th = l.p * 180;
      l.dirS += (l.dir - l.dirS) * 0.2;
      const total = this.o.curl * l.stiff * Math.sin(Math.PI * l.p) * l.dirS;
      const w = this.weights;
      const strips = l.strips;
      let A = th,
        x = 0,
        z = 0;

      for (let i = 0; i < N; i++) {
        const d = total * w[i];
        A += d;
        const st = strips[i];
        st.el.style.transform = `rotateY(${-(i === 0 ? A : d)}deg)`;

        const a = A * DEG,
          s = Math.sin(a),
          c = Math.cos(a);
        const df = 0.4 * s + 0.86 * c,
          db = -df;
        st.shF.style.opacity = (0.44 * (1 - clamp(df / 0.86, 0, 1))).toFixed(3);
        st.shB.style.opacity = (0.44 * (1 - clamp(db / 0.86, 0, 1))).toFixed(3);
        st.glF.style.opacity = String(
          Math.max(0, Math.pow(clamp(0.209 * s + 0.964 * c, 0, 1), 24) - 0.41) * 0.5
        );
        st.glB.style.opacity = String(
          Math.max(0, Math.pow(clamp(-0.209 * s - 0.964 * c, 0, 1), 24) - 0.41) * 0.5
        );
        x += S * c;
        z += S * s;
      }

      const spill = 0.38 * z;
      const alpha = (0.55 * (1 - (0.5 * z) / W)).toFixed(3);
      const wr = Math.max(0, x + spill),
        wl = Math.max(0, -x + spill);
      l.castR.style.width = wr + "px";
      l.castR.style.setProperty("--s", (wr ? clamp(x / wr, 0, 1) * 100 : 0) + "%");
      l.castR.style.setProperty("--a", alpha);
      l.castR.style.opacity = spill > 0.5 ? "1" : "0";
      l.castL.style.width = wl + "px";
      l.castL.style.setProperty("--s", (wl ? clamp(-x / wl, 0, 1) * 100 : 0) + "%");
      l.castL.style.setProperty("--a", alpha);
      l.castL.style.opacity = spill > 0.5 ? "1" : "0";
    }

    build(l) {
      const N = this.o.strips,
        W = this.W,
        H = this.H,
        S = W / N,
        OVL = 1.25;
      l.curl.textContent = "";
      l.strips = [];
      let parent = l.curl;
      for (let i = 0; i < N; i++) {
        const fw = i === N - 1 ? S : S + OVL;
        const el = div("pv-strip");
        el.style.width = fw + "px";
        el.style.height = H + "px";
        if (i) el.style.left = S + "px";

        const f = div("pv-sf", el);
        const cf = this.clonePage(l.fp);
        cf.style.left = -i * S + "px";
        f.appendChild(cf);
        const shF = div("pv-sh", f),
          glF = div("pv-gl", f);

        const b = div("pv-sf b", el);
        const cb = this.clonePage(l.bp);
        cb.style.left = -(W - i * S - fw) + "px";
        b.appendChild(cb);
        const shB = div("pv-sh", b),
          glB = div("pv-gl", b);

        parent.appendChild(el);
        parent = el;
        l.strips.push({ el, shF, glF, shB, glB });
      }
    }

    clonePage(src) {
      const c = src.cloneNode(true);
      c.removeAttribute("data-page");
      return c;
    }

    spine() {
      const r = this.book.getBoundingClientRect();
      return {
        x: r.left + this.W,
        top: r.top,
        bottom: r.bottom,
        left: r.left,
        right: r.right,
      };
    }

    canTurn(dir) {
      return dir > 0 ? this.index < this.maxIndex : this.index > 0;
    }

    down(e) {
      if (e.button != null && e.button !== 0) return;
      if (e.target.closest?.("button, a, input, textarea, [data-no-flip]")) return;
      const sp = this.spine(),
        ov = this.ov;
      const left = this.single ? sp.x : sp.left,
        right = this.single ? sp.x + this.W : sp.right;
      if (
        e.clientY < sp.top - ov ||
        e.clientY > sp.bottom + ov ||
        e.clientX < left - ov ||
        e.clientX > right + ov
      )
        return;
      const side = e.clientX > sp.x ? 1 : -1;
      this.drag = {
        leaf: null,
        side,
        x0: e.clientX,
        tip0: 0,
        started: false,
        hist: [],
        id: e.pointerId,
      };
      try {
        this.root.setPointerCapture(e.pointerId);
      } catch {}
      this.root.focus({ preventScroll: true });
    }

    move(e) {
      const d = this.drag;
      if (!d) {
        if (e.pointerType === "touch") return;
        const sp = this.spine();
        const dir = this.single
          ? e.clientX > sp.x + this.W / 2
            ? 1
            : -1
          : e.clientX > sp.x
          ? 1
          : -1;
        this.root.style.cursor = this.canTurn(dir) ? "grab" : "default";
        return;
      }
      const sp = this.spine(),
        W = this.W;
      if (!d.started) {
        const dx = e.clientX - d.x0;
        if (Math.abs(dx) < 6) return;
        const dir = this.single ? (dx < 0 ? 1 : -1) : d.side;
        if (!this.canTurn(dir)) {
          this.drag = null;
          return;
        }
        const l = dir > 0 ? this.leaves[this.index] : this.leaves[this.index - 1];
        d.leaf = l;
        d.started = true;
        l.dragging = true;
        l.anim = false;
        d.tip0 = sp.x + W * Math.cos(l.p * Math.PI);
        this.root.classList.add("is-dragging");
      }
      const l = d.leaf;
      const scale = this.single ? 2 : 1;
      const edge = d.tip0 + scale * (e.clientX - d.x0);
      const p = Math.acos(clamp((edge - sp.x) / W, -1, 1)) / Math.PI;
      const now = performance.now();
      d.hist.push({ t: now, p });
      while (d.hist.length > 2 && now - d.hist[0].t > 120) d.hist.shift();
      const prev = l.p;
      l.p = p;
      if (Math.abs(p - prev) > 0.0005) l.dir = p > prev ? 1 : -1;
      this.kick();
    }

    up(e) {
      const d = this.drag;
      if (!d) return;
      this.drag = null;
      this.root.classList.remove("is-dragging");
      try {
        this.root.releasePointerCapture(d.id);
      } catch {}
      if (!d.started) {
        const sp = this.spine();
        const forward = this.single
          ? e.clientX > sp.x + this.W / 2
          : d.side > 0;
        if (forward) this.next();
        else this.prev();
        return;
      }
      const l = d.leaf;
      l.dragging = false;
      const h = d.hist;
      let v = 0;
      if (h.length > 1) {
        const a = h[0],
          b = h[h.length - 1];
        if (b.t - a.t > 8) v = (b.p - a.p) / (b.t - a.t);
      }
      const to = l.p + v * 220 > 0.5 ? 1 : 0;
      this.setTarget(l, to, 0);
      this.recount();
      this.kick();
    }
  }

  global.PageTurnEngine = PageTurnEngine;
})(window);
