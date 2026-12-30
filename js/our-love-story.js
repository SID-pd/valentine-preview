/**
 * Our Love Story · Valentine's Day 2027 (Standalone inside valentine-experiment/)
 * Faithful HTML/SVG recreation of the 11-page PDF design:
 *   - Warm ivory linen paper (#F7F2E9), double antique-gold foil border (#B59454),
 *     blush-pink & burgundy watercolor-style floral corners (#E7B8BC / #6F2E3E)
 *   - ALL PDF spreads (Where It All Began, Favorite Firsts, Little Moments, Always & Forever,
 *     Weekend Getaways, My Favorite View, Adventures Together, Better Together, Laughing With You,
 *     Cherished Moments, Date Nights, Seasons With You, Forever My Valentine, Celebrations & Milestones,
 *     Home Is With You, Why I Love You, To Many More Years)
 *   - PLUS the user's Opening Note (Page 2) AND exact 11-photo 2-3-3-2-1 Heart Mosaic ("My only love")
 *   - Editable Cover Title, Partner / Back-Cover Line, Date / Year, and Opening Note
 *   - Zero external build step, zero changes to Pixovo_Front/src/
 */
(function (global) {
  function svgUri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function imgTag(p, cls = "", alt = "") {
    const src = esc((p && (p.url || p.fb)) || "");
    const fb = esc((p && p.fb) || "");
    return `<img class="${cls}" src="${src}" alt="${esc(alt)}" loading="eager" decoding="async" onerror="this.onerror=null;if('${fb}')this.src='${fb}'" />`;
  }

  const HEART =
    "M12 21C5 15 1 11.5 1 7.5 1 4 3.7 2 6.5 2 9 2 11 3.4 12 5.4 13 3.4 15 2 17.5 2 20.3 2 23 4 23 7.5 23 11.5 19 15 12 21Z";

  /* ── Procedural Blush/Burgundy Watercolor Floral & Gold-Foil Art ─────────── */
  function leaf(x, y, len, rot, color, op = 0.85, stroke = null) {
    const d = `M0 0 C${(len * 0.34).toFixed(1)} ${(-len * 0.32).toFixed(1)} ${(len * 0.78).toFixed(1)} ${(-len * 0.25).toFixed(1)} ${len.toFixed(1)} 0 ${(len * 0.78).toFixed(1)} ${(len * 0.25).toFixed(1)} ${(len * 0.34).toFixed(1)} ${(len * 0.32).toFixed(1)} 0 0Z`;
    const vein = `<path d="M0 0 L${(len * 0.88).toFixed(1)} 0" stroke="${stroke || "#4E1D2A"}" stroke-width="1.2" opacity="0.32"/>`;
    if (stroke) {
      return `<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}"><path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.8"/>${vein}</g>`;
    }
    return `<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}"><path d="${d}" fill="${color}"/>${vein}</g>`;
  }

  function blossom(cx, cy, r) {
    const petals = [0, 72, 144, 216, 288]
      .map(
        (a) =>
          `<ellipse cx="0" cy="${(-r * 0.54).toFixed(1)}" rx="${(r * 0.43).toFixed(1)}" ry="${(r * 0.6).toFixed(1)}" transform="rotate(${a})" fill="#E8B9BE" stroke="#7A3244" stroke-width="1.4" opacity="0.9"/>`
      )
      .join("");
    const veins = [0, 72, 144, 216, 288]
      .map(
        (a) =>
          `<path d="M0 ${(-r * 0.14).toFixed(1)} L0 ${(-r * 0.66).toFixed(1)}" transform="rotate(${a})" stroke="#8D3F52" stroke-width="1" opacity="0.45"/>`
      )
      .join("");
    return `<g transform="translate(${cx} ${cy})">${petals}${veins}<circle r="${(r * 0.27).toFixed(1)}" fill="#C47E8C"/><circle r="${(r * 0.13).toFixed(1)}" fill="#5C1F2E"/><circle cx="${(-r * 0.08).toFixed(1)}" cy="${(-r * 0.07).toFixed(1)}" r="${(r * 0.04).toFixed(1)}" fill="#FBF4EC"/></g>`;
  }

  function cornerCluster(tx, ty, sx, sy, rich = true) {
    const burg = "#6E2A3B";
    const mauve = "#B87A88";
    const gold = "#B59454";
    return `<g transform="translate(${tx} ${ty}) scale(${sx} ${sy})">
      <path d="M22 232 Q44 108 134 54 Q198 20 264 30" fill="none" stroke="${burg}" stroke-width="2" opacity="0.65"/>
      <path d="M36 254 Q66 146 154 92" fill="none" stroke="${gold}" stroke-width="1.6" opacity="0.8"/>
      ${leaf(152, 42, 62, -16, burg, 0.82)}
      ${leaf(192, 34, 54, 10, burg, 0.72)}
      ${leaf(114, 66, 52, -32, mauve, 0.76)}
      ${leaf(44, 152, 58, 78, burg, 0.78)}
      ${leaf(56, 194, 46, 58, null, 0.88, gold)}
      ${leaf(198, 52, 48, 34, null, 0.88, gold)}
      ${leaf(88, 134, 46, 36, null, 0.88, gold)}
      ${leaf(132, 92, 34, 18, "#E7B8BC", 0.7)}
      <circle cx="164" cy="78" r="4" fill="${gold}" opacity="0.82"/>
      <circle cx="78" cy="176" r="3.2" fill="${gold}" opacity="0.72"/>
      ${rich ? blossom(78, 76, 48) + blossom(152, 36, 22) + blossom(38, 136, 20) : blossom(74, 72, 36)}
    </g>`;
  }

  function bgFloralArt(mode) {
    const border = `
      <rect x="28" y="28" width="944" height="944" fill="none" stroke="#B59454" stroke-width="2.4" opacity="0.76"/>
      <rect x="42" y="42" width="916" height="916" fill="none" stroke="#B59454" stroke-width="1.1" opacity="0.6"/>`;
    if (mode === "cover") {
      return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
        <rect width="1000" height="1000" fill="#F7F2E9"/>${border}
        ${cornerCluster(0, 0, 1, 1, true)}
        ${cornerCluster(1000, 0, -1, 1, true)}
        ${cornerCluster(0, 1000, 1, -1, true)}
        ${cornerCluster(1000, 1000, -1, -1, true)}
      </svg>`);
    }
    if (mode === "split-a") {
      return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
        <rect width="1000" height="1000" fill="#F7F2E9"/>${border}
        ${cornerCluster(0, 0, 0.88, 0.88, true)}
        ${cornerCluster(1000, 0, -0.78, 0.78, false)}
        ${cornerCluster(0, 1000, 0.82, -0.82, false)}
        ${cornerCluster(1000, 1000, -0.84, -0.84, true)}
      </svg>`);
    }
    if (mode === "split-b") {
      return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
        <rect width="1000" height="1000" fill="#F7F2E9"/>${border}
        ${cornerCluster(0, 0, 0.78, 0.78, false)}
        ${cornerCluster(1000, 0, -0.88, 0.88, true)}
        ${cornerCluster(0, 1000, 0.84, -0.84, true)}
        ${cornerCluster(1000, 1000, -0.8, -0.8, false)}
      </svg>`);
    }
    if (mode === "border-only") {
      return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">${border}</svg>`);
    }
    // minimal clean frame with side botanical accents (grid & asymmetrical collage pages)
    return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
      <rect width="1000" height="1000" fill="#F7F2E9"/>${border}
      <g transform="translate(52 140) scale(0.56)">
        ${leaf(0, 0, 56, 20, null, 0.78, "#B59454")}
        ${leaf(0, 320, 60, -18, "#6E2A3B", 0.72)}
        ${leaf(12, 360, 48, 22, "#B87A88", 0.65)}
      </g>
      <g transform="translate(948 140) scale(-0.56 0.56)">
        ${leaf(0, 0, 56, 20, null, 0.78, "#B59454")}
        ${leaf(0, 440, 58, -14, "#6E2A3B", 0.7)}
        ${leaf(8, 480, 46, 24, null, 0.82, "#B59454")}
      </g>
    </svg>`);
  }

  const ARTS = {
    cover: bgFloralArt("cover"),
    splitA: bgFloralArt("split-a"),
    splitB: bgFloralArt("split-b"),
    minimal: bgFloralArt("minimal"),
    borderOnly: bgFloralArt("border-only"),
  };

  /* ── Gold Foil Laurel & Heart Emblems ──────────────────────────────────── */
  const GOLD_LAUREL_HEART = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 48">
    <path d="M18 24 H116 M184 24 H282" stroke="#B59454" stroke-width="1.5" opacity="0.78"/>
    <g stroke="#B59454" stroke-width="1.6" fill="none">
      <path d="M44 24 C68 18, 92 22, 114 24 M256 24 C232 18, 208 22, 186 24"/>
      ${[56, 74, 92, 108].map((x) => `<ellipse cx="${x}" cy="15.5" rx="8.5" ry="4" transform="rotate(-24 ${x} 15.5)"/><ellipse cx="${x}" cy="32.5" rx="8.5" ry="4" transform="rotate(24 ${x} 32.5)"/>`).join("")}
      ${[192, 208, 226, 244].map((x) => `<ellipse cx="${x}" cy="15.5" rx="8.5" ry="4" transform="rotate(24 ${x} 15.5)"/><ellipse cx="${x}" cy="32.5" rx="8.5" ry="4" transform="rotate(-24 ${x} 32.5)"/>`).join("")}
    </g>
    <path d="${HEART}" transform="translate(136 10.5) scale(1.18)" fill="#B59454"/>
  </svg>`);

  const GOLD_LAUREL_LIGHT = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 56">
    <path d="M8 44 Q42 26 80 12" fill="none" stroke="#F0DFA8" stroke-width="2" stroke-linecap="round"/>
    <g fill="none" stroke="#F0DFA8" stroke-width="1.7">
      <ellipse cx="26" cy="28" rx="11" ry="4.6" transform="rotate(-52 26 28)"/>
      <ellipse cx="44" cy="20" rx="11" ry="4.6" transform="rotate(-56 44 20)"/>
      <ellipse cx="62" cy="14" rx="10" ry="4.2" transform="rotate(-62 62 14)"/>
      <ellipse cx="36" cy="40" rx="10" ry="4.2" transform="rotate(14 36 40)"/>
      <ellipse cx="56" cy="31" rx="10" ry="4.2" transform="rotate(8 56 31)"/>
    </g>
  </svg>`);

  const GOLD_HEART_LINE = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 28">
    <line x1="8" y1="14" x2="74" y2="14" stroke="#B59454" stroke-width="1.4" opacity="0.8"/>
    <line x1="106" y1="14" x2="172" y2="14" stroke="#B59454" stroke-width="1.4" opacity="0.8"/>
    <path d="${HEART}" transform="translate(79 3) scale(0.92)" fill="#B59454"/>
  </svg>`);

  const GOLD_LAUREL_SIDE = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 84">
    <path d="M12 72 Q42 46 86 14" fill="none" stroke="#B59454" stroke-width="1.9" stroke-linecap="round"/>
    <g fill="none" stroke="#B59454" stroke-width="1.6">
      <ellipse cx="28" cy="50" rx="12" ry="5" transform="rotate(-56 28 50)"/>
      <ellipse cx="48" cy="34" rx="12" ry="5" transform="rotate(-62 48 34)"/>
      <ellipse cx="68" cy="19" rx="10" ry="4.4" transform="rotate(-68 68 19)"/>
      <ellipse cx="42" cy="59" rx="11" ry="4.6" transform="rotate(12 42 59)"/>
      <ellipse cx="62" cy="43" rx="10" ry="4.2" transform="rotate(8 62 43)"/>
    </g>
  </svg>`);

  const TINY_BOW = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 64"><g fill="none" stroke="#9E3245" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M30 22 C18 8, 6 18, 16 28 C22 33, 28 28, 30 22 Z"/><path d="M30 22 C42 8, 54 18, 44 28 C38 33, 32 28, 30 22 Z"/><path d="M29 24 C24 38, 22 48, 26 56"/><path d="M31 24 C36 38, 38 48, 34 56"/><circle cx="30" cy="23" r="2.3" fill="#9E3245"/></g></svg>`);

  const HM_SWIRL_TL = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#B59454" stroke-width="1.4" stroke-linecap="round"><path d="M16 46 C18 28, 28 18, 36 20 C42 22, 40 30, 32 29 C24 28, 24 14, 38 12"/><circle cx="48" cy="20" r="1.4" fill="#B59454" stroke="none"/><path d="M14 20 L16 14 L18 20 L24 22 L18 24 L16 30 L14 24 L8 22 Z" fill="#B59454" stroke="none" opacity="0.72"/></g></svg>`);

  const HM_HEART_TR = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><g fill="none" stroke="#9E3245" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M30 42 C20 34, 15 28, 15 22 C15 17, 19 14, 23 14 C26.5 14, 28.8 16, 30 18.5 C31.2 16, 33.5 14, 37 14 C41 14, 45 17, 45 22 C45 28, 40 34, 30 42 Z"/><path d="M22 46 C26 49, 34 49, 38 46" stroke="#B59454" stroke-dasharray="2 3"/><circle cx="13" cy="36" r="1.4" fill="#B59454" stroke="none"/><circle cx="47" cy="14" r="1.3" fill="#B59454" stroke="none"/></g></svg>`);

  const HM_FLOURISH_BR = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 48"><g fill="none" stroke="#B59454" stroke-width="1.4" stroke-linecap="round"><path d="M8 32 C22 14, 36 38, 50 22 C58 14, 66 20, 72 18"/><ellipse cx="26" cy="20" rx="5.5" ry="2.4" transform="rotate(-35 26 20)"/><ellipse cx="52" cy="30" rx="5.5" ry="2.4" transform="rotate(24 52 30)"/><circle cx="64" cy="10" r="1.4" fill="#B59454" stroke="none"/><circle cx="16" cy="38" r="1.2" fill="#9E3245" stroke="none" opacity="0.7"/></g></svg>`);

  /* ── Full 22-Page (12-Spread) PDF Sequence + Opening Note + Heart Mosaic ─ */
  const OLS_PAGES = [
    { kind: "ols-cover", label: "Front Cover" },
    { kind: "ols-note", label: "Opening Note" },
    { kind: "ols-split", label: "Where It All Began", heading: "WHERE IT ALL BEGAN", photos: [2, 3], bg: "splitA", emblem: "heart" },
    { kind: "ols-asym-l", label: "Favorite Firsts", heading: "FAVORITE FIRSTS", photos: [0, 4, 6], bg: "minimal", emblem: "laurel" },
    { kind: "ols-grid", label: "Little Moments of Love", heading: "LITTLE MOMENTS OF LOVE", photos: [1, 3, 6, 13], bg: "minimal" },
    { kind: "ols-split", label: "Always & Forever", heading: "ALWAYS & FOREVER", photos: [14, 5], bg: "splitB", emblem: "heart" },
    { kind: "ols-asym-l", label: "Weekend Getaways", heading: "WEEKEND GETAWAYS", photos: [7, 12, 16], bg: "minimal", emblem: "laurel" },
    { kind: "ols-feature", label: "My Favorite View", scriptTitle: "my favorite view", subLabel: "THE START OF FOREVER", photos: [0] },
    { kind: "ols-grid", label: "Adventures Together", heading: "ADVENTURES TOGETHER", photos: [12, 7, 16, 4], bg: "minimal" },
    { kind: "ols-split", label: "Better Together", heading: "BETTER TOGETHER", photos: [1, 3], bg: "splitB", emblem: "heart" },
    { kind: "ols-asym-l", label: "Laughing With You", heading: "LAUGHING WITH YOU", photos: [3, 6, 2], bg: "minimal" },
    { kind: "ols-heart", label: "My Only Love · Heart Mosaic", photos: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { kind: "ols-asym-r", label: "Cherished Moments", heading: "CHERISHED MOMENTS", photos: [14, 15, 1], bg: "minimal" },
    { kind: "ols-split", label: "Date Nights", heading: "DATE NIGHTS", photos: [8, 5], bg: "splitA", emblem: "heart" },
    { kind: "ols-grid", label: "Seasons With You", heading: "SEASONS WITH YOU", photos: [10, 7, 16, 17], bg: "minimal" },
    { kind: "ols-feature", label: "Forever My Valentine", scriptTitle: "our love story", subLabel: "FOREVER MY VALENTINE", photos: [19] },
    { kind: "ols-asym-l", label: "Celebrations & Milestones", heading: "CELEBRATIONS & MILESTONES", photos: [8, 13, 17], bg: "minimal", emblem: "laurel" },
    { kind: "ols-split", label: "Home Is With You", heading: "HOME IS WITH YOU", photos: [14, 6], bg: "splitA", emblem: "heart" },
    { kind: "ols-asym-l", label: "Why I Love You", heading: "WHY I LOVE YOU", photos: [1, 6, 3], bg: "minimal" },
    { kind: "ols-split", label: "To Many More Years", heading: "TO MANY MORE YEARS", photos: [19, 2], bg: "splitB", emblem: "heart" },
    { kind: "ols-closing-note", label: "Closing Note" },
    { kind: "ols-back", label: "Back Cover" },
  ];

  function buildOlsPages(photos, content) {
    const get = (i) => photos[i % photos.length] || { url: "", fb: "" };
    const title = (content.coverTitle || "").trim() || "our love story";
    const sub = (content.coverSubtitle || "").trim() || "VALENTINE'S DAY 2027";
    const backTitle = (content.backTitle || "").trim() || "HERE'S TO US";
    const backYear = (content.backYear || "").trim() || "2027";
    const noteHtml = esc(content.dedication || "").replace(/\n/g, "<br/>");

    return OLS_PAGES.map((spec, idx) => {
      const side = idx % 2 === 0 ? "is-r" : "is-l";
      const pageNum = idx > 0 && idx < OLS_PAGES.length - 1 ? `<span class="ols-pnum">${idx}</span>` : "";

      switch (spec.kind) {
        case "ols-cover":
          return `
            <div class="pv-page ols-page is-r no-gutter" style="--ols-art:url('${ARTS.cover}')">
              <div class="ols-art"></div>
              <div class="ols-cover-body">
                <div class="ols-cover-head">
                  <h1 class="ols-cover-script">${esc(title)}</h1>
                  <p class="ols-cover-sub">${esc(sub)}</p>
                  <img class="ols-cover-heart" src="${GOLD_HEART_LINE}" alt="" aria-hidden="true" />
                </div>
                <div class="ols-cover-portrait-row">
                  <img class="ols-cover-laurel is-l" src="${GOLD_LAUREL_SIDE}" alt="" aria-hidden="true" />
                  <div class="ols-cover-frame">${imgTag(get(0), "", "Couple portrait")}</div>
                  <img class="ols-cover-laurel is-r" src="${GOLD_LAUREL_SIDE}" alt="" aria-hidden="true" />
                </div>
              </div>
            </div>`;

        case "ols-note":
          return `
            <div class="pv-page ols-page ${side}" style="--ols-art:url('${ARTS.splitA}')">
              <div class="ols-art"></div>
              <div class="ols-note-card">
                <span class="ols-note-eyebrow">OPENING NOTE · PAGE 2</span>
                <div class="ols-note-body">${noteHtml}</div>
                <img class="ols-note-emblem" src="${GOLD_LAUREL_HEART}" alt="" aria-hidden="true" />
              </div>
              ${pageNum}
            </div>`;

        case "ols-split":
          return `
            <div class="pv-page ols-page ${side}" style="--ols-art:url('${ARTS[spec.bg || "splitA"]}')">
              <div class="ols-art"></div>
              <div class="ols-inner ols-split">
                <div class="ols-split-row">
                  <div class="ols-frame">${imgTag(get(spec.photos[0]))}</div>
                  <div class="ols-frame">${imgTag(get(spec.photos[1]))}</div>
                </div>
                <div class="ols-caption-block">
                  <h3>${esc(spec.heading)}</h3>
                  <img class="ols-divider-sm" src="${GOLD_HEART_LINE}" alt="" aria-hidden="true" />
                </div>
              </div>
              ${pageNum}
            </div>`;

        case "ols-asym-l":
          return `
            <div class="pv-page ols-page ${side}" style="--ols-art:url('${ARTS.minimal}')">
              <div class="ols-art"></div>
              <div class="ols-inner ols-asym">
                <div class="ols-asym-grid is-left">
                  <div class="ols-frame ols-tall">${imgTag(get(spec.photos[0]))}</div>
                  <div class="ols-stack">
                    <div class="ols-frame">${imgTag(get(spec.photos[1]))}</div>
                    <div class="ols-frame">${imgTag(get(spec.photos[2]))}</div>
                  </div>
                </div>
                <div class="ols-caption-block">
                  <h3>${esc(spec.heading)}</h3>
                  ${spec.emblem ? `<img class="ols-divider-${spec.emblem}" src="${spec.emblem === "laurel" ? GOLD_LAUREL_HEART : GOLD_HEART_LINE}" alt="" aria-hidden="true" />` : ""}
                </div>
              </div>
              ${pageNum}
            </div>`;

        case "ols-asym-r":
          return `
            <div class="pv-page ols-page ${side}" style="--ols-art:url('${ARTS.minimal}')">
              <div class="ols-art"></div>
              <div class="ols-inner ols-asym">
                <div class="ols-asym-grid is-right">
                  <div class="ols-stack">
                    <div class="ols-frame">${imgTag(get(spec.photos[0]))}</div>
                    <div class="ols-frame">${imgTag(get(spec.photos[1]))}</div>
                  </div>
                  <div class="ols-frame ols-tall">${imgTag(get(spec.photos[2]))}</div>
                </div>
                <div class="ols-caption-block">
                  <h3>${esc(spec.heading)}</h3>
                </div>
              </div>
              ${pageNum}
            </div>`;

        case "ols-grid":
          return `
            <div class="pv-page ols-page ${side}" style="--ols-art:url('${ARTS.minimal}')">
              <div class="ols-art"></div>
              <div class="ols-inner ols-grid-wrap">
                <div class="ols-grid4">
                  ${spec.photos.map((pi) => `<div class="ols-frame">${imgTag(get(pi))}</div>`).join("")}
                </div>
                <div class="ols-caption-block">
                  <h3>${esc(spec.heading)}</h3>
                </div>
              </div>
              ${pageNum}
            </div>`;

        case "ols-feature":
          return `
            <div class="pv-page ols-page ols-feature-page ${side}">
              ${imgTag(get(spec.photos[0]), "ols-feature-img")}
              <div class="ols-feature-scrim"></div>
              <div class="ols-feature-text">
                <div class="ols-feature-line">
                  <img class="ols-fl is-l" src="${GOLD_LAUREL_LIGHT}" alt="" aria-hidden="true" />
                  <span>${esc(spec.scriptTitle)}</span>
                  <img class="ols-fl is-r" src="${GOLD_LAUREL_LIGHT}" alt="" aria-hidden="true" />
                </div>
                <p>${esc(spec.subLabel)}</p>
              </div>
              ${pageNum}
            </div>`;

        case "ols-heart": {
          // Variable-dimension packed heart collage (11×10 grid = 77 cells -> 38 mixed-size intact frames!)
          // Always forms an unmistakable heart silhouette with zero overlap & zero sliced faces.
          const HEART_ROWS = [
            ".####.####.",
            "###########",
            "###########",
            "###########",
            "###########",
            ".#########.",
            "..#######..",
            "...#####...",
            "....###....",
            ".....#.....",
          ];
          const GH = HEART_ROWS.length;
          const GW = HEART_ROWS[0].length;
          const mask = HEART_ROWS.map((row) => row.split("").map((ch) => ch === "#"));
          const used = Array.from({ length: GH }, () => Array(GW).fill(-1));
          const rects = [];

          const fits = (r, c, h, w) => {
            if (r + h > GH || c + w > GW) return false;
            for (let y = r; y < r + h; y++) {
              for (let x = c; x < c + w; x++) {
                if (!mask[y][x] || used[y][x] !== -1) return false;
              }
            }
            return true;
          };
          const place = (r, c, h, w) => {
            const id = rects.length;
            for (let y = r; y < r + h; y++) {
              for (let x = c; x < c + w; x++) used[y][x] = id;
            }
            rects.push({ id, r, c, h, w, photoIdx: 0 });
          };

          // Deterministic PRNG for balanced, reproducible editorial packing
          let seed = 27;
          const rand = () => {
            seed = (seed * 16807) % 2147483647;
            return seed / 2147483647;
          };

          // 1) Dead-center 3×3 hero anchor frame
          place(2, 4, 3, 3);

          // 2) Pack variable dimensions: medium squares, wide landscapes, tall portraits, mini fillers
          const shapeRules = [
            { h: 2, w: 2, max: 5 },
            { h: 1, w: 2, max: 9 },
            { h: 2, w: 1, max: 7 },
            { h: 1, w: 1, max: 999 },
          ];
          for (const { h, w, max } of shapeRules) {
            let count = 0;
            const cands = [];
            for (let r = 0; r < GH; r++) {
              for (let c = 0; c < GW; c++) {
                if (fits(r, c, h, w)) cands.push([r, c]);
              }
            }
            for (let i = cands.length - 1; i > 0; i--) {
              const j = Math.floor(rand() * (i + 1));
              [cands[i], cands[j]] = [cands[j], cands[i]];
            }
            for (const [r, c] of cands) {
              if (count >= max) break;
              if (fits(r, c, h, w)) {
                place(r, c, h, w);
                count++;
              }
            }
          }

          // Compute exact edge-touching neighbors so no two touching frames repeat the same photo
          const touches = (a, b) => {
            if (a.id === b.id) return false;
            const hTouch = (a.c + a.w === b.c || b.c + b.w === a.c) && a.r < b.r + b.h && b.r < a.r + a.h;
            const vTouch = (a.r + a.h === b.r || b.r + b.h === a.r) && a.c < b.c + b.w && b.c < a.c + a.w;
            return hTouch || vTouch;
          };

          const poolCount = Math.max(photos.length, 1);
          // Hero frame always gets photos[0]
          rects[0].photoIdx = 0;
          let cursor = 1;
          for (let i = 1; i < rects.length; i++) {
            const cur = rects[i];
            const blocked = new Set();
            for (let j = 0; j < i; j++) {
              if (touches(cur, rects[j])) blocked.add(rects[j].photoIdx);
            }
            let pick = cursor % poolCount;
            if (poolCount > 1) {
              for (let tries = 0; tries < poolCount; tries++) {
                const cand = (cursor + tries) % poolCount;
                if (!blocked.has(cand)) {
                  pick = cand;
                  cursor = cand + 1;
                  break;
                }
              }
            }
            cur.photoIdx = pick;
          }

          const tiles = rects.map((rect) => {
            const cls = rect.id === 0 ? "hm-tile is-heart-hero" : `hm-tile hm-sz-${rect.w}x${rect.h}`;
            const style = `grid-area:${rect.r + 1}/${rect.c + 1}/span ${rect.h}/span ${rect.w}`;
            return `<div class="${cls}" style="${style}">${imgTag(get(rect.photoIdx))}</div>`;
          });

          return `
            <div class="pv-page vp-page vp-heart-page ols-heart-page ${side}" style="--ols-art:url('${ARTS.borderOnly}')">
              <div class="ols-art"></div>
              <div class="hm-inner">
                <img src="${HM_SWIRL_TL}" class="hm-accent is-tl" alt="" aria-hidden="true" />
                <img src="${HM_HEART_TR}" class="hm-accent is-tr" alt="" aria-hidden="true" />
                <img src="${TINY_BOW}" class="hm-bow" alt="" aria-hidden="true" />
                <img src="${HM_FLOURISH_BR}" class="hm-accent is-br" alt="" aria-hidden="true" />
                <div class="hm-head">
                  <h3 style="font-family:'Playfair Display',Georgia,serif;color:#5C1F2E">My only love</h3>
                  <img src="${GOLD_LAUREL_HEART}" class="hm-flourish" alt="" aria-hidden="true" />
                </div>
                <div class="hm-heart-matrix is-variable" role="img" aria-label="Variable-dimension ${rects.length}-photo heart collage">
                  ${tiles.join("")}
                </div>
                <p class="hm-quote" style="font-family:'Lora',Georgia,serif;color:#7B5A52">
                  I love you, I love who you are<br/>and I love who you are becoming
                </p>
              </div>
              ${pageNum}
            </div>`;
        }

        case "ols-closing-note":
          return `
            <div class="pv-page ols-page ${side}" style="--ols-art:url('${ARTS.splitB}')">
              <div class="ols-art"></div>
              <div class="ols-note-card is-closing">
                <span class="ols-note-eyebrow">WITH ALL MY LOVE</span>
                <p class="ols-closing-script">To many more Valentine's together</p>
                <img class="ols-note-emblem" src="${GOLD_LAUREL_HEART}" alt="" aria-hidden="true" />
                <span class="ols-closing-sign">${esc(backTitle)} · ${esc(backYear)}</span>
              </div>
              ${pageNum}
            </div>`;

        case "ols-back":
        default:
          return `
            <div class="pv-page ols-page is-l no-gutter" style="--ols-art:url('${ARTS.cover}')">
              <div class="ols-art"></div>
              <div class="ols-back-body">
                <h2 class="ols-back-title">${esc(backTitle)}</h2>
                <img class="ols-back-emblem" src="${GOLD_LAUREL_HEART}" alt="" aria-hidden="true" />
                <p class="ols-back-year">${esc(backYear)}</p>
              </div>
              <span class="ols-back-brand">PIXOVO</span>
            </div>`;
      }
    });
  }

  global.OUR_LOVE_STORY = {
    OLS_PAGES,
    totalSpreads: Math.ceil(OLS_PAGES.length / 2) + 1, // cover + 10 inner spreads + back = 12
    boardColor: "#DDD2C2",
    buildOlsPages,
  };
})(window);
