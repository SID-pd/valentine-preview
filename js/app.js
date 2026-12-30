/**
 * Pixovo Unified Valentine's Photobook — Minimal App Controller
 * ONLY 1 unified theme combining all approved pages & best elements.
 * Views: Preview (full interactive curved 3D flipbook) · Upload Photos
 */
(function () {
  const {
    VALENTINE_LOOKS,
    SAMPLE_PHOTOS,
    DEFAULT_BOOK_CONTENT,
    DEV_SPEC,
  } = window.VALENTINE_DATA;
  const { generatePlan, pickPhotosForSlots } = window.SMART_PLANNER;
  const {
    renderFlatlayPropsHTML,
    buildValentinePagesFromPlan,
    buildFlipbookDOM,
  } = window.BOOK_RENDERER;

  // Single unified Valentine palette anchored strictly to Front & Back covers:
  // Not too sweet/pastel, not too dark — warm cream paper, muted rosewood crimson & espresso-plum ink.
  const UNIFIED_LOOK = {
    ...(VALENTINE_LOOKS.find((l) => l.id === "better-together") || VALENTINE_LOOKS[0]),
    id: "valentines-photobook-unified",
    name: "Valentine's Photobook",
    editorialStage: true,
    bwFeature: true,
    washi: true,
    particles: ["#C78E93", "#9E3245", "#DFBEB5", "#C9A574"],
    flatlayBg: "radial-gradient(circle at 35% 30%, #E4C5BC 0%, #D8B5AA 60%, #C9A296 100%)",
    palette: {
      id: "unified-valentine",
      name: "Unified Rosewood & Cream",
      page: "#FBF4EE",
      panel: "#FFFFFF",
      ink: "#3A2628",
      accent: "#9E3245",
      softBorder: "#E3C5C6",
      dark: false,
    },
  };

  const state = {
    view: "preview", // "preview" | "upload"
    edition: "our-love-story", // "our-love-story" | "rosewood"
    petalsOn: false,
    plan: generatePlan(),
    content: {
      ...JSON.parse(JSON.stringify(DEFAULT_BOOK_CONTENT)),
      coverTitle: "our love story",
      coverSubtitle: "VALENTINE'S DAY 2027",
      backTitle: "HERE'S TO US",
      backYear: "2027",
    },
    photos: SAMPLE_PHOTOS.slice(0, 20).map((p) => ({ ...p })),
    engine: null,
    particles: null,
    spreadIndex: 0,
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
  }

  function initParticles() {
    const canvas = document.getElementById("particles-canvas");
    if (!canvas || !window.RomanceParticles) return;
    state.particles = new window.RomanceParticles(canvas, {
      colors: UNIFIED_LOOK.particles,
      enabled: false,
      max: 14,
    });
  }

  function syncParticles() {
    if (!state.particles) return;
    state.particles.setEnabled(state.petalsOn && state.view === "preview");
  }

  function setView(viewName, startSpread) {
    state.view = viewName;
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("is-active", v.dataset.view === viewName);
    });
    document.querySelectorAll(".nav-link").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.nav === viewName);
    });
    window.scrollTo({ top: 0, behavior: "instant" });
    syncParticles();

    if (viewName === "preview") {
      mountFlipbook(startSpread !== undefined ? startSpread : state.spreadIndex);
    } else if (viewName === "upload") {
      renderUploadView();
    }
  }

  /* ── 1. Unified Book Preview Stage ────────────────────────────────────── */
  function mountEditorialStage() {
    const layer = document.getElementById("editorial-layer");
    if (!layer || layer.dataset.ready) return;
    layer.innerHTML = renderFlatlayPropsHTML(true);
    layer.dataset.ready = "1";
  }

  function mountFlipbook(startAt = 0) {
    mountEditorialStage();
    const stage = document.getElementById("flipbook-stage");
    const slot = document.getElementById("flipbook-slot");
    const plan = state.plan;
    const isOls = state.edition === "our-love-story" && window.OUR_LOVE_STORY;

    if (state.engine) {
      state.engine.destroy();
      state.engine = null;
    }

    stage.classList.toggle("is-ols-linen", isOls);
    stage.classList.toggle("stage-clean", isOls);

    const activePhotos = pickPhotosForSlots(
      state.photos.length ? state.photos : SAMPLE_PHOTOS
    );
    const pages = isOls
      ? window.OUR_LOVE_STORY.buildOlsPages(activePhotos, state.content)
      : buildValentinePagesFromPlan(UNIFIED_LOOK, state.content, activePhotos, plan, 0);
    const boardColor = isOls ? window.OUR_LOVE_STORY.boardColor : "#7A2D3C";
    const totalSpreads = isOls ? window.OUR_LOVE_STORY.totalSpreads : plan.spreads.length;
    const root = buildFlipbookDOM(slot, pages, boardColor);

    const maxIdx = totalSpreads - 1;
    const clampedStart = Math.max(0, Math.min(startAt, maxIdx));

    const updateNav = (idx) => {
      state.spreadIndex = idx;
      document.getElementById("fb-count").textContent = `${idx + 1} / ${totalSpreads}`;
      document.getElementById("fb-prev").disabled = idx <= 0;
      document.getElementById("fb-next").disabled = idx >= maxIdx;
      stage.classList.toggle("is-back-cover", idx === maxIdx);
    };

    const syncDims = (W, H) => {
      stage.style.setProperty("--W", W + "px");
      stage.style.setProperty("--H", H + "px");
    };

    state.engine = new window.PageTurnEngine(root, {
      mode: window.innerWidth <= 768 ? "single" : "spread",
      aspect: 1,
      curl: 26,
      start: clampedStart,
      keyboard: true,
      onChange: updateNav,
      onLayout: syncDims,
    });
    updateNav(clampedStart);
  }

  /* ── 2. Upload Your Photos View ───────────────────────────────────────── */
  function renderUploadView() {
    const count = state.photos.length;
    document.getElementById("photo-count-label").textContent =
      count === 0
        ? "No photos yet — upload yours or click Use Samples"
        : `${count} ${count === 1 ? "photo" : "photos"} ready for your book`;

    const tray = document.getElementById("photo-tray");
    tray.innerHTML = state.photos
      .map(
        (p, idx) => `
      <div class="photo-tile">
        <img src="${p.url}" alt="" onerror="this.onerror=null;this.src='${p.fb || ""}'" />
        <button type="button" data-rm="${idx}" aria-label="Remove photo">×</button>
      </div>`
      )
      .join("");
    tray.querySelectorAll("[data-rm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.photos.splice(Number(btn.dataset.rm), 1);
        renderUploadView();
      });
    });

    document.getElementById("photos-dedication").value = state.content.dedication;
    document.getElementById("input-cover-title").value = state.content.coverTitle || "";
    document.getElementById("input-back-title").value = state.content.backTitle || "";
    document.getElementById("input-cover-sub").value = state.content.coverSubtitle || "";
    document.getElementById("input-back-year").value = state.content.backYear || "";
    document.querySelectorAll("[data-edition]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.edition === state.edition);
    });
    document.getElementById("btn-toggle-petals").textContent = state.petalsOn ? "On" : "Off";
  }

  function handleUpload(files) {
    const list = Array.from(files || []);
    if (!list.length) return;
    // If the user starts uploading their own photos while holding the default sample set,
    // replace samples automatically? Keep their uploads first so every new photo shows immediately!
    const added = list.map((file) => ({
      id: "u-" + Math.random().toString(36).slice(2),
      label: file.name,
      url: URL.createObjectURL(file),
      fb: "",
    }));
    const hasOnlySamples = state.photos.every((p) => String(p.id).startsWith("p"));
    state.photos = hasOnlySamples ? added : [...state.photos, ...added];
    renderUploadView();
    showToast(`Added ${list.length} of your ${list.length === 1 ? "photo" : "photos"}`);
  }

  /* ── Subtle Footer Developer Spec ─────────────────────────────────────── */
  function openDevSpec() {
    document.getElementById("dev-file-list").innerHTML = DEV_SPEC.filesToEdit
      .map(
        (f) => `
      <div class="dev-file-item">
        <code>${f.file}</code>
        <p>${f.change}</p>
      </div>`
      )
      .join("");
    document.getElementById("dev-json").textContent = JSON.stringify(
      {
        theme: UNIFIED_LOOK.id,
        total_pages: state.plan.pages.length,
        total_spreads: state.plan.spreads.length,
        photos_loaded: state.photos.length,
        front_cover: "./assets/main-cover-valentines-photobook.jpg",
        back_cover: "./assets/back-cover-you-and-me.jpg",
        pages: state.plan.pages.map((p) => ({ page: p.pageNum, kind: p.kind, pinned: p.pinned })),
      },
      null,
      2
    );
    document.getElementById("dev-drawer-backdrop").classList.add("is-open");
  }

  /* ── Events ───────────────────────────────────────────────────────────── */
  function bindEvents() {
    document.getElementById("brand-home").addEventListener("click", (e) => {
      e.preventDefault();
      setView("preview", 0);
    });

    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        setView(btn.dataset.nav, btn.dataset.nav === "preview" ? state.spreadIndex : undefined);
      });
    });

    document.getElementById("btn-go-upload").addEventListener("click", () => setView("upload"));
    document.getElementById("fb-prev").addEventListener("click", () => state.engine?.prev());
    document.getElementById("fb-next").addEventListener("click", () => state.engine?.next());

    document.getElementById("photo-file-input").addEventListener("change", (e) => {
      handleUpload(e.target.files);
      e.target.value = "";
    });
    document.getElementById("btn-clear-photos").addEventListener("click", () => {
      state.photos = [];
      renderUploadView();
    });
    document.getElementById("btn-sample-photos").addEventListener("click", () => {
      state.photos = SAMPLE_PHOTOS.slice(0, 20).map((p) => ({ ...p }));
      renderUploadView();
      showToast("Sample photos loaded");
    });
    document.getElementById("photos-dedication").addEventListener("input", (e) => {
      state.content.dedication = e.target.value;
    });
    document.getElementById("input-cover-title").addEventListener("input", (e) => {
      state.content.coverTitle = e.target.value;
    });
    document.getElementById("input-back-title").addEventListener("input", (e) => {
      state.content.backTitle = e.target.value;
    });
    document.getElementById("input-cover-sub").addEventListener("input", (e) => {
      state.content.coverSubtitle = e.target.value;
    });
    document.getElementById("input-back-year").addEventListener("input", (e) => {
      state.content.backYear = e.target.value;
    });
    document.querySelectorAll("[data-edition]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.edition = btn.dataset.edition;
        state.spreadIndex = 0;
        renderUploadView();
        showToast(state.edition === "our-love-story" ? "Switched to Our Love Story · 2027" : "Switched to Rosewood Edition");
      });
    });
    document.getElementById("btn-toggle-petals").addEventListener("click", () => {
      state.petalsOn = !state.petalsOn;
      renderUploadView();
    });
    document.getElementById("btn-see-book").addEventListener("click", () => {
      if (!state.photos.length) {
        showToast("Upload at least 1 photo or click Use Samples");
        return;
      }
      setView("preview", 0);
      showToast("Your complete Valentine's Photobook is ready!");
    });

    // Subtle footer spec
    document.getElementById("open-dev-spec").addEventListener("click", openDevSpec);
    const dBackdrop = document.getElementById("dev-drawer-backdrop");
    document.getElementById("close-dev-spec").addEventListener("click", () => {
      dBackdrop.classList.remove("is-open");
    });
    dBackdrop.addEventListener("click", (e) => {
      if (e.target === dBackdrop) dBackdrop.classList.remove("is-open");
    });
    document.getElementById("btn-copy-json").addEventListener("click", () => {
      navigator.clipboard?.writeText(document.getElementById("dev-json").textContent)
        .then(() => showToast("Copied JSON"));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") dBackdrop.classList.remove("is-open");
    });
  }

  initParticles();
  bindEvents();
  mountFlipbook(0);
})();
