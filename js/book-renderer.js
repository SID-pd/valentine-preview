/**
 * BookRenderer — builds Pixovo-style hardcover covers (.tg-book),
 * flat-lay rose/gift/truffle table props, and curved-flipbook leaves (.pv-leaf)
 * directly from SmartPlanner's deterministic algorithmic plan.
 */
(function (global) {
  const { ART_MAKERS, STICKERS, FLATLAY_PROPS, EDITORIAL_PROPS, SAMPLE_PHOTOS } = global.VALENTINE_DATA;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeImg(url, fb, cls = "", alt = "", extraStyle = "") {
    const safeFb = escapeHtml(fb || "");
    const src = escapeHtml(url || fb || "");
    return `<img class="${cls}" src="${src}" alt="${escapeHtml(alt)}" style="${extraStyle}" loading="eager" decoding="async" onerror="this.onerror=null;if('${safeFb}')this.src='${safeFb}'" />`;
  }

  function artUri(artKey, variant) {
    const maker = ART_MAKERS[artKey] || ART_MAKERS["better-together"];
    return maker(variant);
  }

  /** Renders editorial grounded props for the Linen Heirloom flat-lay stage (max 4 minimal elements) */
  function renderEditorialFlatlayHTML() {
    const pLeft = SAMPLE_PHOTOS[7] || SAMPLE_PHOTOS[0];
    const pMid = SAMPLE_PHOTOS[4] || SAMPLE_PHOTOS[1];
    const pRight = SAMPLE_PHOTOS[12] || SAMPLE_PHOTOS[2];
    return `
      <div class="editorial-table-grain" aria-hidden="true" style="background-image:url('${EDITORIAL_PROPS.grainNoise}')"></div>
      <div class="editorial-props" aria-hidden="true">
        <div class="ed-polaroid ed-pol-l">${safeImg(pLeft.url, pLeft.fb, "", "Travel photo")}</div>
        <div class="ed-polaroid ed-pol-c">${safeImg(pMid.url, pMid.fb, "", "Couple travel photo")}</div>
        <div class="ed-polaroid ed-pol-r">${safeImg(pRight.url, pRight.fb, "", "Scenic photo")}</div>
        <img class="ed-eucalyptus" src="${EDITORIAL_PROPS.eucalyptus}" alt="" />
        <img class="ed-clip ed-clip-1" src="${EDITORIAL_PROPS.paperClip}" alt="" />
        <img class="ed-clip ed-clip-2" src="${EDITORIAL_PROPS.paperClip}" alt="" />
      </div>
    `;
  }

  /** Renders twin-loop black spiral binding + matte-black grosgrain ribbon bow around the closed back cover */
  function renderBackCoverHardwareHTML() {
    return `
      <div class="back-hw-layer" aria-hidden="true">
        <div class="back-hw-shadow"></div>
        <div class="back-hw-spiral" style="background-image:url('${EDITORIAL_PROPS.spiralLoop}')"></div>
        <img class="back-hw-ribbon" src="${EDITORIAL_PROPS.ribbonBow}" alt="" />
      </div>
    `;
  }

  function renderFlatlayPropsHTML(isEditorial = false) {
    if (isEditorial) return renderEditorialFlatlayHTML();
    return `
      <div class="flatlay-props" aria-hidden="true">
        <img class="fl-prop fl-rose-tl" src="${FLATLAY_PROPS.roseTopLeft}" alt="" />
        <img class="fl-prop fl-rose-br" src="${FLATLAY_PROPS.roseBottomRight}" alt="" />
        <img class="fl-prop fl-gift-tr" src="${FLATLAY_PROPS.giftBox}" alt="" />
        <img class="fl-prop fl-heart-top" src="${FLATLAY_PROPS.feltHeart}" alt="" />
        <img class="fl-prop fl-truffle-top" src="${FLATLAY_PROPS.truffle}" alt="" />
        <img class="fl-prop fl-truffle-bl1" src="${FLATLAY_PROPS.truffle}" alt="" />
        <img class="fl-prop fl-truffle-bl2" src="${FLATLAY_PROPS.truffle}" alt="" />
        <img class="fl-prop fl-sugar-top" src="${FLATLAY_PROPS.sugarHearts}" alt="" />
        <img class="fl-prop fl-sugar-bot" src="${FLATLAY_PROPS.sugarHearts}" alt="" />
      </div>
    `;
  }

  function renderCoverMarkup({
    artKey,
    palette,
    titleFont,
    bodyFont,
    photoRadius = "10px",
    borderColor,
    title,
    subtitle,
    photo,
    fallbackPhoto,
    size = "card",
  }) {
    const art = artUri(artKey, "cover");
    const weight = Math.min(titleFont.weight || 700, 800);
    const frameBorder = borderColor || palette.panel;
    return `
      <div class="tg-book tg-book--${size}" style="--tc-page:${palette.page};--tc-panel:${palette.panel};--tc-ink:${palette.ink};--tc-accent:${palette.accent};--tc-art:url('${art}')">
        <div class="tg-book__cover">
          <div class="tg-book__art" aria-hidden="true"></div>
          <div class="tg-book__title">
            <span class="tg-book__name" style="font-family:${titleFont.family};font-weight:${weight}">${escapeHtml(title)}</span>
            ${
              subtitle
                ? `<span class="tg-book__sub" style="font-family:${bodyFont.family}">${escapeHtml(subtitle)}</span>`
                : ""
            }
          </div>
          <div class="tg-book__photo" style="border-radius:${photoRadius};border:3px solid ${frameBorder};box-shadow:0 8px 20px -8px rgba(0,0,0,0.28);overflow:hidden;">
            ${safeImg(photo, fallbackPhoto, "", title)}
          </div>
        </div>
      </div>
    `;
  }

  /** Renders a single page HTML based on its `kind` inside a computed SmartPlanner plan */
  function renderPageByKind(pageSpec, pageIndex, look, content, photos, layoutVariant = 0) {
    const p = look.palette;
    const tf = look.fonts.title;
    const cf = look.fonts.caps || look.fonts.title;
    const bf = look.fonts.body;
    const mf = look.fonts.mono || look.fonts.body;
    const nf = look.fonts.note;
    const art =
      pageSpec.kind === "cover" || pageSpec.kind === "back"
        ? artUri(look.artKey, "cover")
        : artUri(look.artKey, pageIndex % 2 === 0 ? "b" : "a");
    const sideCls = pageIndex % 2 === 0 ? "is-r" : "is-l";
    const noGutter = pageSpec.kind === "cover" || pageSpec.kind === "back";
    const borderCol = p.softBorder || (p.dark ? "rgba(232,184,125,0.45)" : "rgba(176,74,97,0.24)");
    const accentFrame = "#9E3245";
    const panelBg = p.dark ? "rgba(59,22,34,0.92)" : "rgba(255,255,255,0.94)";
    const heroRadius =
      look.photoFrame === "arch"
        ? "999px 999px 8px 8px"
        : look.photoFrame === "crimson-mat"
        ? "2px"
        : "8px";

    const getPhoto = (idx) => photos[idx % photos.length] || { url: "", fb: "" };
    const sticker = (key, style) =>
      `<img class="vp-sticker" src="${STICKERS[key]}" alt="" aria-hidden="true" style="${style}" />`;

    const badge = "";

    const wrap = (inner) =>
      `<div class="pv-page vp-page ${sideCls}${noGutter ? " no-gutter" : ""}" style="background:${p.page};color:${p.ink};--vp-art:url('${art}');--vp-accent:${p.accent};--vp-panel:${panelBg};--vp-border:${borderCol}">
        <div class="vp-art"></div>
        ${inner}
        ${badge}
      </div>`;

    switch (pageSpec.kind) {
      case "cover":
        return `
          <div class="pv-page vp-page vp-exact-front-img is-r no-gutter">
            <img src="./assets/main-cover-valentines-photobook.jpg" alt="Valentine's Photobook — Our Little World" class="vp-front-full-img" loading="eager" decoding="async" />
          </div>`;

      case "main-letter": {
        const letterHtml = escapeHtml(content.dedication).replace(/\n/g, "<br/>");
        return wrap(`
          <div class="vp-letter-card" style="background:${panelBg};border-color:${borderCol}">
            <span class="vp-eyebrow" style="color:${p.accent};font-family:${mf.family}">${
              pageSpec.pageNum === 2 ? "OPENING NOTE · PAGE 2" : "CLOSING NOTE · LAST PAGE"
            }</span>
            <div class="vp-letter-body" style="font-family:${nf.family};color:${p.ink}">${letterHtml}</div>
            ${sticker("envelope", "right:6%;bottom:4%;width:21%;transform:rotate(-6deg)")}
          </div>`);
      }

      case "better-together":
        return wrap(`
          <div class="vp-bt-layout${layoutVariant % 2 ? " is-flipped" : ""}">
            <div class="vp-bt-left-col">
              <div class="vp-bt-mini" style="border:3px solid ${p.softBorder || "#E3C5C6"}">${safeImg(getPhoto(2).url, getPhoto(2).fb)}</div>
              <div class="vp-bt-mini" style="border:3px solid ${p.softBorder || "#E3C5C6"}">${safeImg(getPhoto(3).url, getPhoto(3).fb)}</div>
              <div class="vp-bt-mini" style="border:3px solid ${p.softBorder || "#E3C5C6"}">${safeImg(getPhoto(4).url, getPhoto(4).fb)}</div>
            </div>
            <div class="vp-bt-right-col">
              <div class="vp-bt-portrait" style="border:4px solid ${accentFrame}">${safeImg(getPhoto(0).url, getPhoto(0).fb)}</div>
              <div class="vp-bt-lockup">
                <span class="vp-bt-script" style="font-family:${tf.family};color:${p.ink}">${escapeHtml(content.scriptWord)}</span>
                <span class="vp-bt-caps" style="font-family:${cf.family};color:${p.ink}">${escapeHtml(content.capsWord)}</span>
                <img class="vp-bt-doodle" src="${STICKERS.heartScroll}" alt="" aria-hidden="true" />
              </div>
            </div>
          </div>`);

      case "sunset-hero":
        return wrap(`
          <img class="vp-canva-blend" src="./assets/canva-happy-valentine-preview.png" alt="Happy Valentine" style="top:2%;left:50%;transform:translateX(-50%);width:45%;" />
          <div class="vp-hero-mat-wrap" style="padding-top:16%">
            <div class="vp-hero-mat" style="border:4px solid ${p.softBorder || "#E3C5C6"}">
              ${safeImg(getPhoto(1).url, getPhoto(1).fb)}
            </div>
            <span class="vp-micro-date" style="font-family:${mf.family};color:${p.accent}">GOLDEN HOUR TOGETHER</span>
            ${sticker("paperPlane", "right:4%;bottom:3.5%;width:24%;transform:rotate(6deg);opacity:0.92;")}
          </div>`);

      case "then-now":
        return wrap(`
          <div class="vp-pad vp-then-now">
            <span class="vp-eyebrow" style="color:${p.accent};font-family:${mf.family}">EVOLUTION OF US</span>
            <h3 class="vp-section-title" style="font-family:${tf.family};color:${p.ink}">First vs Now</h3>
            <div class="vp-tn-grid">
              <div class="vp-tn-card" style="background:${panelBg};border-color:${borderCol}">
                <div class="vp-slot" style="border-radius:4px">
                  ${safeImg(getPhoto(8).url, getPhoto(8).fb, "", "Then", "filter:sepia(0.32) contrast(0.95)")}
                </div>
                <span class="vp-tn-label" style="font-family:${mf.family};color:${p.accent}">${escapeHtml(content.thenYear)}</span>
              </div>
              <div class="vp-tn-card" style="background:${panelBg};border-color:${accentFrame}">
                <div class="vp-slot" style="border-radius:4px">
                  ${safeImg(getPhoto(19).url, getPhoto(19).fb, "", "Now")}
                </div>
                <span class="vp-tn-label" style="font-family:${mf.family};color:${p.ink}">${escapeHtml(content.nowYear)}</span>
              </div>
            </div>
            ${sticker("stamp", "right:6%;top:5%;width:15%;transform:rotate(12deg)")}
            ${sticker("waxSeal", "left:4.5%;bottom:5%;width:11.5%;transform:rotate(-10deg)")}
            ${sticker("pressedSprig", "right:4%;bottom:3%;width:8.5%;transform:rotate(18deg);opacity:0.85;")}
          </div>`);

      case "little-things":
      case "mosaic-calm":
        return wrap(`
          <div class="vp-pad vp-grid-4">
            ${[6, 7, 13, 14]
              .map(
                (idx, i) => `
              <div class="vp-washi-tile" style="transform:rotate(${pageSpec.kind === "mosaic-calm" ? 0 : i % 2 ? 1.8 : -1.8}deg)">
                ${pageSpec.kind === "little-things" && (i === 0 || i === 3) ? `<img class="vp-washi-strip" src="${STICKERS.washiTape}" alt="" aria-hidden="true" />` : ""}
                <div class="vp-slot" style="border:3px solid ${p.panel};border-radius:4px">
                  ${safeImg(getPhoto(idx + layoutVariant).url, getPhoto(idx + layoutVariant).fb)}
                </div>
              </div>`
              )
              .join("")}
            <span class="vp-center-badge" style="background:${panelBg};border:1px solid ${borderCol};color:${p.ink};font-family:${mf.family}">
              ${pageSpec.kind === "mosaic-calm" ? "QUIET MOMENTS" : "LITTLE THINGS"}
            </span>
            ${sticker("daintyBow", "left:3.5%;top:3%;width:11%;transform:rotate(-16deg);")}
            ${sticker("sparkles", "right:4.5%;top:3.5%;width:10%;")}
            <img class="vp-canva-sticker-card" src="./assets/canva-valentine-sticker-set-preview.png" alt="Valentine Day sticker" style="right:2.5%;bottom:2.2%;width:18%;transform:rotate(6deg);" />
          </div>`);

      case "wide-pair":
        return wrap(`
          <div class="vp-pad" style="gap:4%;padding:11% 12%">
            <div class="vp-slot" style="flex:1;min-height:0;border:3px solid ${p.panel};border-radius:3px">${safeImg(getPhoto(5 + layoutVariant).url, getPhoto(5 + layoutVariant).fb)}</div>
            <div class="vp-slot" style="flex:1;min-height:0;border:3px solid ${p.panel};border-radius:3px">${safeImg(getPhoto(11 + layoutVariant).url, getPhoto(11 + layoutVariant).fb)}</div>
            ${sticker("youMePatch", "left:3%;top:3.5%;width:16%;transform:rotate(-12deg);")}
            ${sticker("ticketStub", "right:3.5%;bottom:3%;width:27%;transform:rotate(-5deg);")}
            ${sticker("daintyBow", "right:5%;top:42%;width:11%;transform:rotate(12deg);")}
          </div>`);

      case "soundtrack-qa":
        return wrap(`
          <div class="vp-pad vp-sound-qa">
            <div class="vp-vinyl-card" style="background:${panelBg};border:1px solid ${borderCol}">
              <div class="vp-vinyl-disc" style="background:radial-gradient(circle,${p.accent} 0 18%,#1a1315 19% 68%,#332629 70% 100%)"></div>
              <div class="vp-vinyl-meta">
                <span class="vp-eyebrow" style="color:${p.accent};font-family:${mf.family};margin:0">OUR SOUNDTRACK</span>
                <strong style="font-family:${tf.family};color:${p.ink}">${escapeHtml(content.songTitle)}</strong>
                <small style="font-family:${mf.family};color:${p.ink};opacity:0.72">${escapeHtml(content.songArtist)}</small>
                <div class="vp-soundwave" aria-hidden="true">
                  ${[35, 65, 90, 50, 80, 40, 95, 60, 45, 85, 55, 70, 30, 62, 78]
                    .map((h) => `<span style="height:${h}%;background:${p.accent}"></span>`)
                    .join("")}
                </div>
              </div>
            </div>
            <div class="vp-qa-stack">
              ${content.qa
                .map(
                  (item) => `
                <div class="vp-qa-item" style="background:${panelBg};border-left:3px solid ${p.accent}">
                  <span style="font-family:${mf.family};color:${p.accent}">${escapeHtml(item.q)}</span>
                  <p style="font-family:${bf.family};color:${p.ink}">${escapeHtml(item.a)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>`);

      case "dictionary":
        return wrap(`
          <div class="vp-pad vp-dict-card" style="background:${panelBg};border-color:${borderCol}">
            <span class="vp-eyebrow" style="color:${p.accent};font-family:${mf.family}">GLOSSARY · VOL. 01</span>
            <h3 class="vp-section-title" style="font-family:${tf.family};color:${p.ink}">The Dictionary of Us</h3>
            <div class="vp-dict-list">
              ${content.dictionary
                .map(
                  (d) => `
                <div class="vp-dict-entry" style="border-bottom:1px solid ${borderCol}">
                  <strong style="font-family:${bf.family};color:${p.accent}">${escapeHtml(d.word)}</strong>
                  <p style="font-family:${bf.family};color:${p.ink}">${escapeHtml(d.def)}</p>
                </div>`
                )
                .join("")}
            </div>
            ${sticker("xo", "right:7%;bottom:6%;width:18%;transform:rotate(-8deg)")}
          </div>`);

      case "bw-portrait":
        return wrap(`
          <div class="vp-hero-mat-wrap">
            <div class="vp-hero-mat" style="border:1px solid ${borderCol};padding:4%;background:${panelBg}">
              ${safeImg(getPhoto(10).url, getPhoto(10).fb, "", "Portrait", look.bwFeature ? "filter:grayscale(1) contrast(1.08)" : "")}
            </div>
            <span class="vp-micro-date" style="font-family:${mf.family};color:${p.ink};opacity:0.75">
              ${look.bwFeature ? "TIMELESS MONOCHROME" : "MY FAVORITE VIEW IS YOU"}
            </span>
            ${sticker("loveStamp", "right:4%;top:4.5%;width:14%;transform:rotate(8deg);")}
            ${sticker("pressedSprig", "left:3.5%;bottom:5%;width:10.5%;transform:rotate(-22deg);opacity:0.88;")}
            ${sticker("sparkles", "left:7%;top:6%;width:9%;")}
          </div>`);

      case "quiet-quote":
        return wrap(`
          <div class="vp-centered-card" style="padding:18%">
            <span class="vp-eyebrow" style="color:${p.accent};font-family:${mf.family}">A QUIET THOUGHT</span>
            <p class="vp-script-sm" style="font-family:${nf.family};color:${p.ink};font-size:calc(var(--u) * 6.4);margin:6% 0">"In all the world, there is no heart for me like yours."</p>
            <img class="vp-bt-doodle" src="${STICKERS.heartScroll}" alt="" aria-hidden="true" style="width:52%" />
          </div>`);

      case "reasons":
        return wrap(`
          <div class="vp-pad vp-reasons-card" style="background:${panelBg};border-color:${borderCol}">
            <span class="vp-eyebrow" style="color:${p.accent};font-family:${mf.family}">ALWAYS &amp; FOREVER</span>
            <h3 class="vp-section-title" style="font-family:${tf.family};color:${p.ink}">Reasons I Love You</h3>
            <ol class="vp-reasons-list">
              ${content.reasons
                .map(
                  (r, i) => `
                <li style="border-bottom-color:${borderCol}">
                  <span class="vp-r-num" style="background:${p.accent};color:${p.dark ? "#260c15" : "#fff"}">${i + 1}</span>
                  <span style="font-family:${bf.family};color:${p.ink}">${escapeHtml(r)}</span>
                </li>`
                )
                .join("")}
            </ol>
          </div>`);

      case "heart-collage": {
        const tinyBow = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 64"><g fill="none" stroke="#9E3245" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M30 22 C18 8, 6 18, 16 28 C22 33, 28 28, 30 22 Z"/><path d="M30 22 C42 8, 54 18, 44 28 C38 33, 32 28, 30 22 Z"/><path d="M29 24 C24 38, 22 48, 26 56"/><path d="M31 24 C36 38, 38 48, 34 56"/><circle cx="30" cy="23" r="2.4" fill="#9E3245"/></g></svg>`)}`;
        const flourish = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 24"><g fill="none" stroke="#6E5457" stroke-width="1.4" stroke-linecap="round"><path d="M28 12 C42 4, 54 20, 68 12 M152 12 C138 4, 126 20, 112 12"/><circle cx="80" cy="12" r="1.4" fill="#9E3245" stroke="none"/><circle cx="100" cy="12" r="1.4" fill="#9E3245" stroke="none"/><path d="M90 17 C85 13, 83 10, 83 8 C83 5.8, 85 4.6, 87 6 C88.5 7, 89.5 8, 90 8.5 C90.5 8, 91.5 7, 93 6 C95 4.6, 97 5.8, 97 8 C97 10, 95 13, 90 17 Z" stroke="#9E3245" stroke-width="1.3"/></g></svg>`)}`;
        const cell = (idx, cls = "") =>
          `<div class="hm-tile ${cls}">${safeImg(getPhoto(idx).url, getPhoto(idx).fb)}</div>`;

        return `
          <div class="pv-page vp-page vp-heart-page ${sideCls}">
            <div class="hm-inner">
              <div class="hm-head">
                <h3 style="font-family:'Playfair Display',Georgia,serif;color:#3A2628">My only love</h3>
                <img src="${flourish}" class="hm-flourish" alt="" aria-hidden="true" />
              </div>

              <div class="hm-heart" role="img" aria-label="11-photo heart collage">
                <!-- Row 1: 2 upper lobes -->
                <div class="hm-row hm-r1">${cell(0)}${cell(1)}</div>
                <!-- Row 2: 3 wide hero row (larger center) -->
                <div class="hm-row hm-r2">${cell(2)}${cell(3, "is-hero")}${cell(4)}</div>
                <!-- Row 3: 3 mid horizontal -->
                <div class="hm-row hm-r3">${cell(5)}${cell(6)}${cell(7)}</div>
                <!-- Row 4: 2 lower centered -->
                <div class="hm-row hm-r4">${cell(8)}${cell(9)}</div>
                <!-- Row 5: 1 heart tip -->
                <div class="hm-row hm-r5">${cell(10)}</div>
              </div>

              <p class="hm-quote" style="font-family:'Lora',Georgia,serif;color:#6E5457">
                I love you, I love who you are<br/>and I love who you are becoming
              </p>

              <img src="${tinyBow}" class="hm-bow" alt="" aria-hidden="true" />
            </div>
          </div>`;
      }

      case "polaroids":
        return wrap(`
          <div class="vp-pad vp-polaroid-stage">
            <div class="vp-polaroid p-top" style="background:${p.panel}">
              <div class="vp-pol-img">${safeImg(getPhoto(12).url, getPhoto(12).fb)}</div>
              <p style="font-family:${nf.family};color:${p.ink}">Chasing sunsets</p>
            </div>
            <div class="vp-polaroid p-bot" style="background:${p.panel}">
              <div class="vp-pol-img">${safeImg(getPhoto(15).url, getPhoto(15).fb)}</div>
              <p style="font-family:${nf.family};color:${p.ink}">Date night magic</p>
            </div>
            ${sticker("rose", "right:6%;top:10%;width:16%;transform:rotate(14deg)")}
          </div>`);

      case "bucket-list":
        return wrap(`
          <div class="vp-pad vp-reasons-card" style="background:${panelBg};border-color:${borderCol}">
            <span class="vp-eyebrow" style="color:${p.accent};font-family:${mf.family}">NEXT CHAPTER</span>
            <h3 class="vp-section-title" style="font-family:${tf.family};color:${p.ink}">Our Bucket List</h3>
            <ul class="vp-bucket-list">
              ${content.bucketList
                .map(
                  (item) => `
                <li style="border-bottom:1px dashed ${borderCol}">
                  <span class="vp-checkbox" style="border-color:${p.accent}"></span>
                  <span style="font-family:${bf.family};color:${p.ink}">${escapeHtml(item)}</span>
                </li>`
                )
                .join("")}
            </ul>
            <p class="vp-micro-date" style="font-family:${mf.family};color:${p.accent};margin-top:6%">
              Add new prints in the back every Feb 14 ♥
            </p>
          </div>`);

      case "closing-memory":
        return wrap(`
          <div class="vp-centered-card">
            <div class="vp-mini-collage">
              <div class="vp-slot" style="border:3px solid ${p.panel}">${safeImg(getPhoto(16).url, getPhoto(16).fb)}</div>
              <div class="vp-slot" style="border:3px solid ${p.panel}">${safeImg(getPhoto(17).url, getPhoto(17).fb)}</div>
            </div>
            <p class="vp-script-sm" style="font-family:${tf.family};color:${p.ink};margin-top:7%">To many more Valentine's together</p>
            <img class="vp-bt-doodle" src="${STICKERS.heartScroll}" alt="" aria-hidden="true" style="width:48%;margin-top:3%" />
          </div>`);

      case "back":
      default: {
        return `
          <div class="pv-page vp-page vp-exact-back-img is-l no-gutter">
            <img src="./assets/back-cover-you-and-me.jpg" alt="You & Me" class="vp-back-full-img" loading="eager" decoding="async" />
          </div>`;
      }
    }
  }

  /** Builds the full ordered array of rendered pages directly from SmartPlanner output */
  function buildValentinePagesFromPlan(look, content, photos, plan, layoutVariant = 0) {
    return plan.pages.map((spec, idx) =>
      renderPageByKind(spec, idx, look, content, photos, layoutVariant)
    );
  }

  function buildFlipbookDOM(container, pages, boardColor) {
    const leafCount = Math.ceil(pages.length / 2);
    let leavesHtml = "";
    for (let k = 0; k < leafCount; k++) {
      const frontHtml = pages[k * 2] || `<div class="pv-page is-r"></div>`;
      const backHtml = pages[k * 2 + 1] || `<div class="pv-page is-l"></div>`;
      const stiff = k === 0 || k === leafCount - 1 ? "0.65" : "1";
      leavesHtml += `
        <div class="pv-leaf" data-leaf="${k}" data-stiff="${stiff}">
          <div class="pv-flat">
            <div class="pv-face front">${frontHtml}</div>
            <div class="pv-face back">${backHtml}</div>
          </div>
          <div class="pv-curl" style="display:none"></div>
          <div class="pv-cast r"></div>
          <div class="pv-cast l"></div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="pv-root" tabindex="0" style="--pv-board:${boardColor || "#7a2c38"}" aria-label="Interactive Valentine photo book">
        <div class="pv-shift">
          <div class="pv-book">
            <div class="pv-ground"></div>
            <div class="pv-board l"></div>
            <div class="pv-board r"></div>
            <div class="pv-stack l"></div>
            <div class="pv-stack r"></div>
            ${leavesHtml}
          </div>
        </div>
      </div>
    `;
    return container.querySelector(".pv-root");
  }

  global.BOOK_RENDERER = {
    renderCoverMarkup,
    renderFlatlayPropsHTML,
    renderBackCoverHardwareHTML,
    buildValentinePagesFromPlan,
    buildFlipbookDOM,
    artUri,
    safeImg,
  };
})(window);
