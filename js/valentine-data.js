/**
 * Valentine Masterpiece Theme & Template Data
 * Combines:
 *   - User's uploaded flat-lay reference ("Better TOGETHER" editorial spread, blush table,
 *     crimson thin borders, roses, truffles, ribbon gift box, stitched heart)
 *   - Top-rated handmade/luxury Valentine book patterns researched from:
 *     MILK Books, Artifact Uprising, Papier, Mixbook, Printique
 *
 * Maps directly to Pixovo_Front template-kit architecture:
 *   catalog.ts, curated.ts, palettes.ts, fonts.ts, art.ts, sticker-library.ts
 */
(function (global) {
  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  function svgDataUri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
  }

  const HEART_PATH =
    "M12 21C5 15 1 11.5 1 7.5 1 4 3.7 2 6.5 2 9 2 11 3.4 12 5.4 13 3.4 15 2 17.5 2 20.3 2 23 4 23 7.5 23 11.5 19 15 12 21Z";

  /* ── Editorial Matte-Charcoal Flat-Lay Props (Pure Restraint, 4 Elements) ── */
  const EDITORIAL_PROPS = {
    eucalyptus: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 220">
        <!-- Main woody stems -->
        <path d="M-12 22 C44 54, 118 82, 224 102" stroke="#353f34" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M18 42 C66 86, 112 132, 166 178" stroke="#3c473b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <!-- Upper branch eucalyptus leaves (muted dark sage & dusty olive) -->
        <ellipse cx="42" cy="24" rx="22" ry="15" transform="rotate(-24 42 24)" fill="#3b4d3f"/>
        <ellipse cx="32" cy="60" rx="21" ry="14" transform="rotate(34 32 60)" fill="#4b5f4c"/>
        <ellipse cx="86" cy="40" rx="24" ry="16" transform="rotate(-18 86 40)" fill="#2f3f33"/>
        <ellipse cx="78" cy="82" rx="22" ry="15" transform="rotate(28 78 82)" fill="#425543"/>
        <ellipse cx="132" cy="54" rx="21" ry="15" transform="rotate(-14 132 54)" fill="#52654f"/>
        <ellipse cx="128" cy="94" rx="20" ry="14" transform="rotate(22 128 94)" fill="#38493c"/>
        <ellipse cx="174" cy="70" rx="19" ry="13" transform="rotate(-12 174 70)" fill="#60714d"/>
        <ellipse cx="172" cy="108" rx="18" ry="12" transform="rotate(18 172 108)" fill="#4d5e43"/>
        <ellipse cx="212" cy="96" rx="15" ry="10" transform="rotate(6 212 96)" fill="#6d7c4f"/>
        <!-- Lower branch leaves -->
        <ellipse cx="58" cy="104" rx="21" ry="14" transform="rotate(68 58 104)" fill="#314135"/>
        <ellipse cx="96" cy="116" rx="19" ry="13" transform="rotate(-18 96 116)" fill="#495b49"/>
        <ellipse cx="102" cy="152" rx="18" ry="13" transform="rotate(58 102 152)" fill="#3c4c3f"/>
        <ellipse cx="144" cy="146" rx="16" ry="11" transform="rotate(-16 144 146)" fill="#56684f"/>
        <ellipse cx="160" cy="176" rx="14" ry="9" transform="rotate(42 160 176)" fill="#465743"/>
        <!-- Subtle leaf veins -->
        <path d="M26 30 L58 18 M68 46 L104 34 M114 58 L150 50 M158 74 L190 66" stroke="#6f806d" stroke-width="0.9" opacity="0.45"/>
      </svg>
    `),
    paperClip: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 86">
        <defs>
          <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f7dfd0"/>
            <stop offset="42%" stop-color="#b9775f"/>
            <stop offset="76%" stop-color="#ecc6b2"/>
            <stop offset="100%" stop-color="#9e5d48"/>
          </linearGradient>
        </defs>
        <path d="M12 66 V18 A8 8 0 0 1 28 18 V68 A11 11 0 0 1 6 68 V24" fill="none" stroke="url(#rg)" stroke-width="3.2" stroke-linecap="round"/>
      </svg>
    `),
    spiralLoop: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 26">
        <!-- punched square holes on cover -->
        <rect x="27" y="4" width="6" height="5" rx="1.2" fill="#101012"/>
        <rect x="27" y="13" width="6" height="5" rx="1.2" fill="#101012"/>
        <!-- twin-loop black wire arcs extending ~14px past left edge -->
        <path d="M30 6.5 C16 0, 2 3, 2 8.5 C2 13, 16 14, 30 7.5" fill="none" stroke="#18181b" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M30 15.5 C16 9, 2 12, 2 17.5 C2 22, 16 23, 30 16.5" fill="none" stroke="#18181b" stroke-width="2.3" stroke-linecap="round"/>
        <!-- subtle specular sheen on dark metal wires -->
        <path d="M8 5 C12 2.8, 20 2.8, 24 4.8" fill="none" stroke="#52525a" stroke-width="0.9" stroke-linecap="round"/>
        <path d="M8 14 C12 11.8, 20 11.8, 24 13.8" fill="none" stroke="#52525a" stroke-width="0.9" stroke-linecap="round"/>
      </svg>
    `),
    ribbonBow: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 170">
        <defs>
          <linearGradient id="rbDark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#141416"/>
            <stop offset="50%" stop-color="#2c2c30"/>
            <stop offset="100%" stop-color="#171719"/>
          </linearGradient>
        </defs>
        <!-- tucked ribbon tails hanging down behind right cover edge -->
        <path d="M12 88 L40 162 L24 166 L4 94 Z" fill="url(#rbDark)"/>
        <path d="M18 82 L76 146 L58 158 L10 92 Z" fill="#1d1d20"/>
        <!-- upper loop -->
        <path d="M6 68 C22 22, 56 14, 52 46 C48 64, 26 70, 8 74 Z" fill="#242428" stroke="#141416" stroke-width="1"/>
        <!-- lower loop -->
        <path d="M10 82 C36 68, 72 86, 56 112 C42 128, 22 104, 8 88 Z" fill="#202024" stroke="#141416" stroke-width="1"/>
        <!-- subtle grosgrain rib lines -->
        <path d="M18 52 C28 38, 42 36, 46 44" fill="none" stroke="#3d3d43" stroke-width="1.2" opacity="0.6"/>
        <path d="M22 86 C36 80, 50 92, 48 102" fill="none" stroke="#3d3d43" stroke-width="1.2" opacity="0.55"/>
        <!-- center knot -->
        <rect x="0" y="66" width="18" height="22" rx="5" fill="#18181b" stroke="#333338" stroke-width="0.9"/>
      </svg>
    `),
    grainNoise: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">
        <g fill="#4a2e25" opacity="0.4">
          <circle cx="11" cy="18" r="0.8"/><circle cx="37" cy="9" r="0.7"/><circle cx="72" cy="21" r="0.8"/><circle cx="104" cy="14" r="0.6"/>
          <circle cx="24" cy="44" r="0.7"/><circle cx="58" cy="39" r="0.9"/><circle cx="91" cy="48" r="0.7"/><circle cx="113" cy="35" r="0.6"/>
          <circle cx="7" cy="76" r="0.8"/><circle cx="43" cy="67" r="0.6"/><circle cx="69" cy="81" r="0.8"/><circle cx="98" cy="72" r="0.7"/>
          <circle cx="19" cy="105" r="0.7"/><circle cx="51" cy="98" r="0.8"/><circle cx="83" cy="111" r="0.6"/><circle cx="109" cy="96" r="0.8"/>
        </g>
        <g fill="#ffffff" opacity="0.35">
          <circle cx="22" cy="12" r="0.6"/><circle cx="61" cy="15" r="0.7"/><circle cx="88" cy="29" r="0.6"/><circle cx="14" cy="58" r="0.7"/>
          <circle cx="47" cy="53" r="0.6"/><circle cx="79" cy="63" r="0.7"/><circle cx="32" cy="89" r="0.6"/><circle cx="66" cy="102" r="0.7"/>
          <circle cx="95" cy="88" r="0.6"/><circle cx="116" cy="62" r="0.7"/><circle cx="5" cy="34" r="0.6"/><circle cx="102" cy="115" r="0.6"/>
        </g>
      </svg>
    `),
  };

  /* ── Flat-Lay Table Prop SVG Assets (for non-Linen themes) ───────────── */
  const FLATLAY_PROPS = {
    roseTopLeft: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280">
        <path d="M22 -10 Q75 90 120 175" stroke="#5b7247" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M8 -20 Q120 30 190 95" stroke="#4f643e" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M62 65 C30 58 20 82 42 98 C56 84 62 76 62 65 Z" fill="#6f8959"/>
        <path d="M82 96 C112 88 128 112 108 126 C92 118 82 108 82 96 Z" fill="#60784d"/>
        <!-- Dusty rose bloom 1 -->
        <g transform="translate(186 92) rotate(32)">
          <ellipse cx="0" cy="0" rx="46" ry="38" fill="#c77a89"/>
          <path d="M-34 -6 C-28 -36 22 -40 34 -8 C16 -2 -14 14 -34 -6 Z" fill="#d994a2"/>
          <path d="M-24 14 C-12 -18 26 -16 28 16 C8 30 -16 28 -24 14 Z" fill="#b46373"/>
          <path d="M-12 2 C-4 -14 16 -12 14 4 C4 12 -8 10 -12 2 Z" fill="#e8b4bf"/>
          <path d="M-34 22 Q0 42 36 18 L18 44 Q0 52 -18 44 Z" fill="#5e784b"/>
        </g>
        <!-- Cream garden rose bud 2 -->
        <g transform="translate(120 182) rotate(148)">
          <ellipse cx="0" cy="0" rx="42" ry="34" fill="#f5e3dc"/>
          <path d="M-30 -6 C-20 -32 22 -30 30 -4 C12 2 -14 10 -30 -6 Z" fill="#fff3ee"/>
          <path d="M-20 10 C-6 -14 22 -12 22 14 C4 26 -14 22 -20 10 Z" fill="#e6c7bd"/>
          <path d="M-8 0 C-2 -10 10 -8 10 2 C2 8 -6 6 -8 0 Z" fill="#d8aea4"/>
          <path d="M-28 20 Q0 38 28 20 L14 42 Q0 48 -14 42 Z" fill="#6b8556"/>
        </g>
      </svg>
    `),
    roseBottomRight: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280">
        <path d="M295 290 Q200 220 112 192" stroke="#5b7247" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M290 250 Q225 145 190 78" stroke="#4f643e" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M214 222 C192 246 168 232 180 212 C196 212 206 216 214 222 Z" fill="#6c8757"/>
        <!-- Blush pink rose bloom -->
        <g transform="translate(172 110) rotate(-32)">
          <ellipse cx="0" cy="0" rx="48" ry="40" fill="#e98aa3"/>
          <path d="M-36 -8 C-26 -38 26 -36 36 -4 C16 4 -18 14 -36 -8 Z" fill="#f5abc0"/>
          <path d="M-24 12 C-8 -18 28 -14 28 16 C8 32 -16 28 -24 12 Z" fill="#d46885"/>
          <path d="M-12 0 C-2 -14 16 -10 14 4 C4 12 -8 10 -12 0 Z" fill="#f8c8d5"/>
          <!-- tiny yellow-green rosebud -->
          <path d="M-18 -56 C-12 -84 12 -86 18 -58 C10 -46 -10 -46 -18 -56 Z" fill="#c9c46e"/>
          <path d="M-12 -46 L0 -26 L12 -46 Z" fill="#5e784b"/>
        </g>
        <!-- Soft cream rose -->
        <g transform="translate(106 196) rotate(-145)">
          <ellipse cx="0" cy="0" rx="40" ry="33" fill="#f4e2db"/>
          <path d="M-28 -6 C-18 -30 20 -28 28 -4 C10 4 -14 10 -28 -6 Z" fill="#fff5f1"/>
          <path d="M-18 10 C-6 -12 20 -10 20 12 C4 24 -12 20 -18 10 Z" fill="#e4c2b8"/>
          <path d="M-26 18 Q0 36 26 18 L12 38 Q0 44 -12 38 Z" fill="#6b8556"/>
        </g>
      </svg>
    `),
    giftBox: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 180">
        <g transform="translate(18 16) rotate(-12)">
          <rect x="10" y="28" width="166" height="114" rx="8" fill="#e67f98" opacity="0.24" transform="translate(8 14)"/>
          <rect x="10" y="28" width="166" height="114" rx="6" fill="#f09cb1"/>
          <circle cx="38" cy="56" r="5" fill="#fbd7e0" opacity="0.7"/>
          <circle cx="72" cy="48" r="4" fill="#fbd7e0" opacity="0.7"/>
          <circle cx="140" cy="60" r="5" fill="#fbd7e0" opacity="0.7"/>
          <circle cx="48" cy="112" r="5" fill="#fbd7e0" opacity="0.7"/>
          <circle cx="136" cy="116" r="4.5" fill="#fbd7e0" opacity="0.7"/>
          <!-- satin ribbons -->
          <rect x="80" y="28" width="24" height="114" fill="#fdeef2" opacity="0.92"/>
          <rect x="10" y="72" width="166" height="24" fill="#fdeef2" opacity="0.92"/>
          <!-- bow -->
          <path d="M92 84 C60 44 26 58 46 86 C60 98 78 90 92 84 Z" fill="#fff6f8" stroke="#e3b6c1" stroke-width="1.5"/>
          <path d="M92 84 C124 44 158 58 138 86 C124 98 106 90 92 84 Z" fill="#fff6f8" stroke="#e3b6c1" stroke-width="1.5"/>
          <path d="M92 86 L62 128 L76 130 Z" fill="#f9e1e7"/>
          <path d="M92 86 L124 126 L108 130 Z" fill="#f9e1e7"/>
          <rect x="80" y="72" width="24" height="24" rx="6" fill="#ffffff" stroke="#e3b6c1" stroke-width="1.5"/>
        </g>
      </svg>
    `),
    feltHeart: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 100">
        <defs>
          <radialGradient id="fh" cx=".38" cy=".32" r=".72">
            <stop offset="0" stop-color="#f5789b"/>
            <stop offset="0.75" stop-color="#d84f77"/>
            <stop offset="1" stop-color="#b4395e"/>
          </radialGradient>
        </defs>
        <path d="${HEART_PATH}" transform="translate(8 6) scale(3.85)" fill="url(#fh)"/>
        <path d="${HEART_PATH}" transform="translate(13 11) scale(3.45)" fill="none" stroke="#85223e" stroke-width="0.65" stroke-dasharray="1.4 1.6" opacity="0.8"/>
      </svg>
    `),
    truffle: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90">
        <defs>
          <radialGradient id="tr" cx=".35" cy=".32" r=".68">
            <stop offset="0" stop-color="#9e6d4d"/>
            <stop offset="0.5" stop-color="#6b3e23"/>
            <stop offset="1" stop-color="#3c1f10"/>
          </radialGradient>
        </defs>
        <circle cx="45" cy="45" r="40" fill="#fff8f4" stroke="#b99787" stroke-width="1.8" stroke-dasharray="5 3.5"/>
        <circle cx="45" cy="45" r="34" fill="#ecd9d2"/>
        <circle cx="45" cy="45" r="28" fill="url(#tr)"/>
        <ellipse cx="36" cy="34" rx="8" ry="4.5" transform="rotate(-24 36 34)" fill="#c99b7b" opacity="0.35"/>
      </svg>
    `),
    sugarHearts: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 60">
        <path d="${HEART_PATH}" transform="translate(12 22) rotate(-18) scale(.75)" fill="#f05a7d"/>
        <path d="${HEART_PATH}" transform="translate(46 10) rotate(22) scale(.58)" fill="#f9d8df"/>
        <path d="${HEART_PATH}" transform="translate(76 28) rotate(-10) scale(.66)" fill="#ec4770"/>
        <path d="${HEART_PATH}" transform="translate(108 14) rotate(14) scale(.72)" fill="#f497ae"/>
        <path d="${HEART_PATH}" transform="translate(142 26) rotate(-25) scale(.6)" fill="#fff5f7"/>
      </svg>
    `),
  };

  /* ── Procedural SVG Page Art (mirrors art.ts) ─────────────────────────── */
  const ART_MAKERS = {
    "better-together": (v) => {
      if (v === "cover") {
        return svgDataUri(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
            <rect width="1000" height="1000" fill="#fffaf8"/>
            <rect x="30" y="30" width="940" height="940" fill="none" stroke="#d6323e" stroke-width="3" opacity="0.72"/>
            <rect x="44" y="44" width="912" height="912" fill="none" stroke="#f2b8c2" stroke-width="2" opacity="0.85"/>
            <path d="${HEART_PATH}" transform="translate(56 44) scale(1.1)" fill="#d6323e" opacity="0.75"/>
            <path d="${HEART_PATH}" transform="translate(918 44) scale(1.1)" fill="#d6323e" opacity="0.75"/>
          </svg>
        `);
      }
      // Subtle warm editorial cream paper with muted antique-rose hairline & berry heart tick
      return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
          <rect width="1000" height="1000" fill="#FBF4EE"/>
          <rect x="26" y="26" width="948" height="948" fill="none" stroke="#E3C5C6" stroke-width="2"/>
          <path d="${HEART_PATH}" transform="translate(${v === "a" ? 48 : 922} 934) scale(0.95)" fill="#9E3245" opacity="0.45"/>
        </svg>
      `);
    },

    "linen-heirloom": (v) =>
      svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
          <rect width="1000" height="1000" fill="#f7f2ea"/>
          <g stroke="#dfd5c7" stroke-width="1" opacity="0.32">
            <line x1="0" y1="120" x2="1000" y2="120"/>
            <line x1="0" y1="240" x2="1000" y2="240"/>
            <line x1="0" y1="360" x2="1000" y2="360"/>
            <line x1="0" y1="480" x2="1000" y2="480"/>
            <line x1="0" y1="600" x2="1000" y2="600"/>
            <line x1="0" y1="720" x2="1000" y2="720"/>
            <line x1="0" y1="840" x2="1000" y2="840"/>
          </g>
          <rect x="38" y="38" width="924" height="924" fill="none" stroke="#b99c7f" stroke-width="${v === "cover" ? 3 : 1.5}" opacity="0.58"/>
          ${v === "cover" ? `<rect x="52" y="52" width="896" height="896" fill="none" stroke="#b99c7f" stroke-width="1" opacity="0.35"/>` : ""}
        </svg>
      `),

    "valentine-velvet": (v) => {
      const rnd = seededRandom(v === "a" ? 307 : v === "b" ? 419 : 53);
      let stars = "";
      for (let i = 0; i < (v === "cover" ? 50 : 28); i++) {
        const x = Math.round(rnd() * 1000);
        const y = Math.round(rnd() * 1000);
        if (rnd() > 0.65) {
          const s = Math.round(6 + rnd() * 10);
          stars += `<path d="M0 -1L.22 -.22L1 0L.22 .22L0 1L-.22 .22L-1 0L-.22 -.22Z" transform="translate(${x} ${y}) scale(${s})" fill="#f0c987" opacity="${(0.35 + rnd() * 0.4).toFixed(2)}"/>`;
        } else {
          stars += `<circle cx="${x}" cy="${y}" r="${(1 + rnd() * 2).toFixed(1)}" fill="#f8d8df" opacity="${(0.2 + rnd() * 0.35).toFixed(2)}"/>`;
        }
      }
      return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
          <defs>
            <radialGradient id="vg" cx=".5" cy=".42" r=".75">
              <stop offset="0" stop-color="#3e1422"/>
              <stop offset="0.7" stop-color="#260c15"/>
              <stop offset="1" stop-color="#17060c"/>
            </radialGradient>
          </defs>
          <rect width="1000" height="1000" fill="url(#vg)"/>
          ${stars}
          <rect x="34" y="34" width="932" height="932" fill="none" stroke="#d8a96e" stroke-width="${v === "cover" ? 2.5 : 1.3}" opacity="0.44"/>
        </svg>
      `);
    },

    "pressed-botanical": (v) => {
      const c = "#a87e6d";
      const sprig = (x, y, rot, s = 1) =>
        `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="none" stroke="${c}" stroke-width="2" opacity="0.5">
          <path d="M0 0 Q42 -22 96 0"/>
          <path d="M24 -8 C18 -24 32 -32 40 -16 Z" fill="#d9b7af" stroke="none" opacity="0.62"/>
          <path d="M52 -9 C54 -28 72 -30 70 -10 Z" fill="#e6cbc2" stroke="none" opacity="0.68"/>
          <path d="M38 4 C34 22 52 26 56 6 Z" fill="#c7959a" stroke="none" opacity="0.45"/>
        </g>`;
      return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
          <rect width="1000" height="1000" fill="#fcf7f2"/>
          <rect x="28" y="28" width="944" height="944" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="10 6" opacity="0.45"/>
          ${sprig(74, 922, -26, 1.3)}${sprig(916, 92, 152, 1.25)}
          ${v === "cover" ? `<circle cx="500" cy="500" r="415" fill="none" stroke="#a63a50" stroke-width="1.4" stroke-dasharray="6 10" opacity="0.32"/>` : ""}
        </svg>
      `);
    },

    floral: () =>
      svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="#fbf5ea"/><rect x="34" y="34" width="932" height="932" fill="none" stroke="#b5835a" stroke-width="2.5" opacity="0.5"/><circle cx="100" cy="100" r="44" fill="#d9e4d2" opacity="0.7"/><circle cx="900" cy="900" r="56" fill="#f3d6da" opacity="0.65"/></svg>`),
    party: () =>
      svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="#fff8e6"/><circle cx="140" cy="160" r="32" fill="#ff9f6b" opacity="0.48"/><circle cx="880" cy="190" r="24" fill="#5cc8c0" opacity="0.55"/><circle cx="190" cy="870" r="28" fill="#ff8fb1" opacity="0.5"/><circle cx="840" cy="840" r="38" fill="#ffd24d" opacity="0.55"/></svg>`),
    snowflakes: () =>
      svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="#fbf4ec"/><rect x="28" y="28" width="944" height="944" fill="none" stroke="#a3242c" stroke-width="2" opacity="0.35"/><circle cx="120" cy="120" r="18" fill="#a3242c" opacity="0.16"/><circle cx="880" cy="150" r="22" fill="#2d5a43" opacity="0.18"/></svg>`),
    map: () =>
      svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="#f6f1e7"/><path d="M0 780 Q250 700 520 790 T1000 760 V1000 H0Z" fill="#e3a77a" opacity="0.4"/><path d="M120 200 Q450 80 860 220" fill="none" stroke="#b4531f" stroke-width="4" stroke-dasharray="10 10" opacity="0.38"/></svg>`),
  };

  /* ── Hand-Drawn Valentine Stickers & Doodles ──────────────────────────── */
  const STICKERS = {
    heartScroll: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 64">
        <path d="M22 36 C42 20, 62 46, 92 34 C96 32, 100 30, 104 28" fill="none" stroke="#9E3245" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M46 31 C42 20, 52 16, 56 26" fill="none" stroke="#9E3245" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M72 36 C68 48, 80 50, 82 38" fill="none" stroke="#9E3245" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M130 50 C116 38, 108 28, 108 19 C108 10, 117 6, 124 12 C128 15, 130 19, 130 20 C130 19, 132 15, 136 12 C143 6, 152 10, 152 19 C152 28, 144 38, 130 50 Z" fill="none" stroke="#9E3245" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M238 36 C218 20, 198 46, 168 34 C164 32, 160 30, 156 28" fill="none" stroke="#9E3245" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M214 31 C218 20, 208 16, 204 26" fill="none" stroke="#9E3245" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M188 36 C192 48, 180 50, 178 38" fill="none" stroke="#9E3245" stroke-width="1.9" stroke-linecap="round"/>
      </svg>
    `),
    waxSeal: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <path d="M60 8 C74 6,84 12,92 22 C102 30,112 42,110 58 C112 74,102 88,90 96 C80 108,66 112,52 108 C36 110,22 100,16 86 C8 74,8 56,14 42 C18 26,32 14,48 10 Z" fill="#a82c48"/>
        <circle cx="60" cy="59" r="37" fill="#8b2038" stroke="#d46f85" stroke-width="2"/>
        <path d="${HEART_PATH}" transform="translate(39 39) scale(1.75)" fill="#f8d6de"/>
      </svg>
    `),
    envelope: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 100">
        <rect x="6" y="14" width="128" height="76" rx="8" fill="#FBF4EE" stroke="#9E626A" stroke-width="3"/>
        <path d="M10 18 L70 58 L130 18" fill="none" stroke="#9E626A" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="70" cy="54" r="13" fill="#9E3245"/>
        <path d="${HEART_PATH}" transform="translate(61 45) scale(0.75)" fill="#FBF4EE"/>
      </svg>
    `),
    rose: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <path d="M58 108 C58 86 60 66 64 46" fill="none" stroke="#4f6b50" stroke-width="5" stroke-linecap="round"/>
        <path d="M60 80 C44 74 34 62 32 54 C46 56 58 64 60 80 Z" fill="#637f64"/>
        <path d="M62 72 C78 66 90 54 92 44 C78 46 66 56 62 72 Z" fill="#506a51"/>
        <circle cx="64" cy="36" r="21" fill="#9E3245"/>
        <path d="M50 32 C54 18 76 18 78 34 C72 48 52 46 50 32 Z" fill="#BA5464"/>
        <path d="M56 32 C58 24 70 24 70 33 C68 40 58 40 56 32 Z" fill="#7A2434"/>
      </svg>
    `),
    stamp: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="46" fill="none" stroke="#9E3245" stroke-width="3" stroke-dasharray="6 4" opacity="0.72"/>
        <circle cx="60" cy="60" r="36" fill="none" stroke="#9E3245" stroke-width="1.5" opacity="0.62"/>
        <text x="60" y="55" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#9E3245" letter-spacing="2">FEB 14</text>
        <text x="60" y="72" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#9E3245" letter-spacing="1.5">WITH LOVE</text>
      </svg>
    `),
    washiTape: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 40">
        <polygon points="4,4 156,2 152,36 0,38" fill="#E3C5C6" opacity="0.82"/>
        <path d="M0 10 L160 8 M0 22 L160 20 M0 32 L160 30" stroke="#FBF4EE" stroke-width="1.4" opacity="0.5"/>
      </svg>
    `),
    xo: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 70">
        <rect x="4" y="6" width="112" height="58" rx="29" fill="#FBF4EE" stroke="#9E3245" stroke-width="2.6"/>
        <text x="60" y="45" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-style="italic" font-weight="700" fill="#9E3245">xoxo</text>
      </svg>
    `),
    paperPlane: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 90">
        <path d="M8 66 C44 68, 72 52, 86 38 C98 26, 84 12, 74 24 C64 36, 92 52, 132 42" fill="none" stroke="#9E3245" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round" opacity="0.72"/>
        <g transform="translate(138 14) rotate(-14)">
          <polygon points="0,24 54,4 22,38" fill="#FBF4EE" stroke="#6E5457" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="22,38 54,4 30,44" fill="#E3C5C6" stroke="#6E5457" stroke-width="1.8" stroke-linejoin="round"/>
          <line x1="22" y1="38" x2="34" y2="22" stroke="#6E5457" stroke-width="1.4"/>
        </g>
      </svg>
    `),
    ticketStub: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 76">
        <path d="M12 6 H168 A6 6 0 0 1 174 12 V26 A10 10 0 0 0 174 46 V60 A6 6 0 0 1 168 66 H12 A6 6 0 0 1 6 60 V46 A10 10 0 0 0 6 26 V12 A6 6 0 0 1 12 6 Z" fill="#F7ECE4" stroke="#9E626A" stroke-width="2"/>
        <line x1="42" y1="10" x2="42" y2="62" stroke="#9E626A" stroke-width="1.4" stroke-dasharray="4 4"/>
        <text x="24" y="40" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#9E3245" font-weight="700" transform="rotate(-90 24 38)" letter-spacing="1.5">FEB 14</text>
        <text x="108" y="29" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#6E5457" letter-spacing="2.2">ADMIT TWO</text>
        <text x="108" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-style="italic" font-weight="700" fill="#3A2628">Always Us</text>
      </svg>
    `),
    loveStamp: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 110">
        <rect x="6" y="6" width="80" height="98" rx="4" fill="#FBF4EE" stroke="#9E626A" stroke-width="2" stroke-dasharray="4 4"/>
        <rect x="13" y="13" width="66" height="84" fill="none" stroke="#E3C5C6" stroke-width="1.4"/>
        <path d="${HEART_PATH}" transform="translate(27 28) scale(1.6)" fill="none" stroke="#9E3245" stroke-width="1.8"/>
        <text x="46" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" fill="#6E5457" letter-spacing="1.8">LOVE MAIL</text>
        <text x="46" y="90" text-anchor="middle" font-family="Georgia,serif" font-size="9.5" fill="#9E3245" font-weight="700">14¢</text>
      </svg>
    `),
    youMePatch: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 106">
        <path d="${HEART_PATH}" transform="translate(8 4) scale(4.15)" fill="#F3E4DB" stroke="#B7928A" stroke-width="0.45"/>
        <path d="${HEART_PATH}" transform="translate(13 9) scale(3.75)" fill="none" stroke="#9E626A" stroke-width="0.4" stroke-dasharray="1.3 1.2"/>
        <text x="58" y="45" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-style="italic" fill="#3A2628">You &amp;</text>
        <text x="58" y="65" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-style="italic" fill="#3A2628">Me ♡</text>
      </svg>
    `),
    daintyBow: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 76">
        <g fill="none" stroke="#9E3245" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M45 28 C28 10, 10 22, 24 34 C33 40, 41 34, 45 28 Z"/>
          <path d="M45 28 C62 10, 80 22, 66 34 C57 40, 49 34, 45 28 Z"/>
          <path d="M43 30 C36 48, 32 58, 36 68"/>
          <path d="M47 30 C54 48, 58 58, 54 68"/>
          <circle cx="45" cy="29" r="3.2" fill="#9E3245"/>
        </g>
      </svg>
    `),
    pressedSprig: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 150">
        <path d="M45 142 C44 102, 46 58, 52 14" fill="none" stroke="#6B7562" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="32" cy="112" rx="14" ry="7" transform="rotate(-32 32 112)" fill="#9AA38F" opacity="0.72"/>
        <ellipse cx="60" cy="96" rx="14" ry="7" transform="rotate(28 60 96)" fill="#85907A" opacity="0.72"/>
        <ellipse cx="34" cy="74" rx="13" ry="6.5" transform="rotate(-26 34 74)" fill="#85907A" opacity="0.72"/>
        <ellipse cx="62" cy="58" rx="12" ry="6" transform="rotate(24 62 58)" fill="#9AA38F" opacity="0.7"/>
        <ellipse cx="42" cy="36" rx="11" ry="5.5" transform="rotate(-20 42 36)" fill="#A5AE9B" opacity="0.72"/>
        <ellipse cx="52" cy="16" rx="6" ry="10" transform="rotate(14 52 16)" fill="#85907A" opacity="0.7"/>
      </svg>
    `),
    sparkles: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
        <path d="M22 6 L24.5 18 L36 20 L24.5 22.5 L22 34 L19.5 22.5 L8 20 L19.5 18 Z" fill="#9E3245" opacity="0.72"/>
        <path d="M48 28 L49.5 35 L56 36.5 L49.5 38 L48 45 L46.5 38 L40 36.5 L46.5 35 Z" fill="#C9A574" opacity="0.88"/>
        <circle cx="38" cy="16" r="2.2" fill="#9E3245" opacity="0.45"/>
      </svg>
    `),
  };

  /* ── Offline SVG Fallback Photo Generator ─────────────────────────────── */
  function makeFallbackPhoto(label, c1, c2) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${c1}"/>
            <stop offset="1" stop-color="${c2}"/>
          </linearGradient>
        </defs>
        <rect width="640" height="640" fill="url(#g)"/>
        <path d="${HEART_PATH}" transform="translate(260 215) scale(5)" fill="#ffffff" opacity="0.26"/>
        <text x="320" y="400" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="#ffffff" opacity="0.9">${label}</text>
      </svg>
    `);
  }

  const unsplash = (id, w = 800, h = 800) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=78`;

  const SAMPLE_PHOTOS = [
    { id: "p1", label: "Sunset Together", url: unsplash("1501901609772-df0848060b33"), fb: makeFallbackPhoto("Sunset Together", "#d98296", "#8c354c") },
    { id: "p2", label: "Blanket Embrace", url: unsplash("1516589178581-6cd7833ae3b2"), fb: makeFallbackPhoto("Blanket Embrace", "#e5a6b3", "#a44a62") },
    { id: "p3", label: "Walking Together", url: unsplash("1529333166437-7750a6dd5a70"), fb: makeFallbackPhoto("Walking Together", "#c88672", "#753742") },
    { id: "p4", label: "Laughing Close", url: unsplash("1523438885200-e635ba2c371e"), fb: makeFallbackPhoto("Laughing Close", "#deb5a3", "#9b5d69") },
    { id: "p5", label: "Follow Me", url: unsplash("1502602898657-3e91760cbb34"), fb: makeFallbackPhoto("Follow Me", "#e08498", "#8f2c44") },
    { id: "p6", label: "Candlelight", url: unsplash("1511795409834-ef04bbd61622"), fb: makeFallbackPhoto("Candlelight", "#a9606f", "#4e2130") },
    { id: "p7", label: "Sunday Coffee", url: unsplash("1495474472287-4d71bcdd2085"), fb: makeFallbackPhoto("Sunday Coffee", "#c79e88", "#7e5547") },
    { id: "p8", label: "Coastline", url: unsplash("1507525428034-b723cf961d3e"), fb: makeFallbackPhoto("Coastline", "#8eb8c9", "#5c758c") },
    { id: "p9", label: "First Date Night", url: unsplash("1519671482749-fd09be7ccebf"), fb: makeFallbackPhoto("First Date", "#93677d", "#452336") },
    { id: "p10", label: "Stargazing", url: unsplash("1522673607200-164d1b6ce486"), fb: makeFallbackPhoto("Stargazing", "#6c485e", "#2b1220") },
    { id: "p11", label: "Wildflowers", url: unsplash("1490750967868-88aa4486c946"), fb: makeFallbackPhoto("Wildflowers", "#e6b8b0", "#a6646c") },
    { id: "p12", label: "Rose Bouquet", url: unsplash("1518895949257-7621c3c786d7"), fb: makeFallbackPhoto("Roses", "#d68c9a", "#8d4354") },
    { id: "p13", label: "Road Trip", url: unsplash("1469854523086-cc02fe5d8800"), fb: makeFallbackPhoto("Road Trip", "#cfa078", "#88543d") },
    { id: "p14", label: "Sweet Treats", url: unsplash("1488477181946-6428a0291777"), fb: makeFallbackPhoto("Sweet Treats", "#e3a6b2", "#9e4d63") },
    { id: "p15", label: "Cozy Morning", url: unsplash("1516589091380-5d8e87df6999"), fb: makeFallbackPhoto("Cozy Morning", "#d7a5a1", "#8c5761") },
    { id: "p16", label: "Dinner Date", url: unsplash("1517248135467-4c7edcad34c4"), fb: makeFallbackPhoto("Dinner Date", "#c99a83", "#7d4f49") },
    { id: "p17", label: "Autumn Hug", url: unsplash("1453342664588-b702c83fc822"), fb: makeFallbackPhoto("Autumn Hug", "#c97a5b", "#773a2c") },
    { id: "p18", label: "Sparkler Night", url: unsplash("1513151233558-d860c5398176"), fb: makeFallbackPhoto("Sparklers", "#b9758d", "#5c2b43") },
    { id: "p19", label: "Love Letter", url: unsplash("1518199266791-5375a83190b7"), fb: makeFallbackPhoto("Love Letter", "#e6b4bf", "#a34c64") },
    { id: "p20", label: "Forever Us", url: unsplash("1529634597503-139d3726fed5"), fb: makeFallbackPhoto("Forever Us", "#d48c9d", "#7c3046") },
  ];

  /* ── 4 Masterpiece Valentine Looks (Ref Photo + Best-Rated Web Research) ─ */
  const VALENTINE_LOOKS = [
    {
      id: "better-together",
      curatedKey: "better-together",
      mixId: "mix:better-together:crimson-blush:editorial-asym:crimson-border:script-caps:flatlay:clean",
      name: "Better Together",
      inspiration: "Your Flat-Lay Ref + Mixbook Editorial",
      tagline: "Signature crimson-framed portraits, hand-lettered script + caps & rose flat-lay stage",
      feeling: "Best Rated",
      tagBg: "#fde2e7",
      tagColor: "#a81f31",
      artKey: "better-together",
      palette: { id: "crimson-blush", name: "Crimson & Blush", page: "#FFFDFC", panel: "#FFFFFF", ink: "#24191B", accent: "#D6323E", softBorder: "#F5CFD6", dark: false },
      boardColor: "#7a2c38",
      fonts: {
        title: { name: "Dancing Script", family: "'Dancing Script', cursive", weight: 700 },
        caps: { name: "Oswald / Tall Caps", family: "'Oswald', 'Poppins', sans-serif", weight: 400 },
        body: { name: "Lora", family: "'Lora', Georgia, serif", weight: 400 },
        mono: { name: "Courier Prime", family: "'Courier Prime', monospace", weight: 400 },
        note: { name: "Dancing Script", family: "'Dancing Script', cursive", weight: 600 },
      },
      photoFrame: "crimson-mat",
      particles: ["#f05a7d", "#f9b8c7", "#d6323e", "#fff0f3"],
      coverPhoto: SAMPLE_PHOTOS[1].url,
      coverFallback: SAMPLE_PHOTOS[1].fb,
      coverTitle: "Better Together",
      coverSubtitle: "FEB 14 · HANDCRAFTED EDITION",
      flatlayBg: "radial-gradient(ellipse at 50% 44%, #fbdce2 0%, #f7c7d1 65%, #f2b7c4 100%)",
      bwFeature: false,
      washi: false,
    },
    {
      id: "linen-heirloom",
      curatedKey: "linen-heirloom",
      mixId: "mix:classic-serif:oatmeal-linen:airy:debossed:tracked-serif:matte:clean",
      name: "Linen Heirloom",
      inspiration: "MILK Books + Artifact Uprising",
      tagline: "Museum-grade oatmeal linen paper, gold hairlines, wide negative space & timeless serifs",
      feeling: "Heirloom",
      tagBg: "#efe6da",
      tagColor: "#5e4332",
      artKey: "linen-heirloom",
      palette: { id: "oatmeal-linen", name: "Oatmeal Linen", page: "#F7F2EA", panel: "#FFFFFF", ink: "#2F2620", accent: "#9C6B4E", softBorder: "#DFD3C3", dark: false },
      boardColor: "#59483b",
      fonts: {
        title: { name: "Playfair Display", family: "'Playfair Display', Georgia, serif", weight: 600 },
        caps: { name: "Oswald", family: "'Oswald', sans-serif", weight: 300 },
        body: { name: "Lora", family: "'Lora', Georgia, serif", weight: 400 },
        mono: { name: "Courier Prime", family: "'Courier Prime', monospace", weight: 400 },
        note: { name: "Playfair Display", family: "'Playfair Display', Georgia, serif", weight: 500 },
      },
      photoFrame: "heirloom-mat",
      particles: ["#d4b396", "#e6d2c0", "#b98a6b", "#f8efe4"],
      coverPhoto: SAMPLE_PHOTOS[0].url,
      coverFallback: SAMPLE_PHOTOS[0].fb,
      coverTitle: "The Story of Us",
      coverSubtitle: "HEIRLOOM EDITION · 2026",
      flatlayBg: "radial-gradient(circle at 35% 30%, #EAC7BA 0%, #DFB5A7 60%, #D5A898 100%)",
      editorialStage: true,
      bwFeature: true,
      washi: false,
    },
    {
      id: "pressed-botanical",
      curatedKey: "pressed-botanical",
      mixId: "mix:editorial-scrapbook:parchment-rose:collage:washi-tape:typewriter:botanical:arch",
      name: "Pressed Botanical",
      inspiration: "Papier + Handmade Zine Scrapbook",
      tagline: "Washi-taped tilted prints, monospace coordinates, botanical sprigs & arched portraits",
      feeling: "Handmade",
      tagBg: "#f2e3dc",
      tagColor: "#632836",
      artKey: "pressed-botanical",
      palette: { id: "parchment-rose", name: "Parchment Rose", page: "#FCF7F2", panel: "#FFFFFF", ink: "#3E2429", accent: "#A63A50", softBorder: "#E8CEC5", dark: false },
      boardColor: "#6e3843",
      fonts: {
        title: { name: "Playfair Display", family: "'Playfair Display', Georgia, serif", weight: 700 },
        caps: { name: "Oswald", family: "'Oswald', sans-serif", weight: 400 },
        body: { name: "Lora", family: "'Lora', Georgia, serif", weight: 400 },
        mono: { name: "Courier Prime", family: "'Courier Prime', monospace", weight: 400 },
        note: { name: "Dancing Script", family: "'Dancing Script', cursive", weight: 600 },
      },
      photoFrame: "arch",
      particles: ["#d69a8f", "#c95b73", "#e6c39c", "#f4d9d0"],
      coverPhoto: SAMPLE_PHOTOS[18].url,
      coverFallback: SAMPLE_PHOTOS[18].fb,
      coverTitle: "To My Valentine",
      coverSubtitle: "LOC. 48.85°N · 2.35°E",
      flatlayBg: "radial-gradient(ellipse at 50% 42%, #f8eae4 0%, #ead2ca 82%)",
      bwFeature: false,
      washi: true,
    },
    {
      id: "valentine-velvet",
      curatedKey: "valentine-velvet",
      mixId: "mix:classic-serif:crimson-velvet:gallery-wall:gold-line:italic-heads:vignette:thin",
      name: "Velvet Noir",
      inspiration: "Printique Luxury + Cinema Edition",
      tagline: "Deep burgundy velvet, gold-foil hairlines, dramatic B&W portraits & candlelight sparkles",
      feeling: "Dark Luxe",
      tagBg: "#4a1b2b",
      tagColor: "#fce3e8",
      artKey: "valentine-velvet",
      palette: { id: "crimson-velvet", name: "Crimson Velvet", page: "#260C15", panel: "#3B1622", ink: "#FDF0F2", accent: "#E8B87D", softBorder: "rgba(232,184,125,0.45)", dark: true },
      boardColor: "#1b080e",
      fonts: {
        title: { name: "Great Vibes", family: "'Great Vibes', cursive", weight: 400 },
        caps: { name: "Oswald", family: "'Oswald', sans-serif", weight: 300 },
        body: { name: "Lora", family: "'Lora', Georgia, serif", weight: 400 },
        mono: { name: "Courier Prime", family: "'Courier Prime', monospace", weight: 400 },
        note: { name: "Great Vibes", family: "'Great Vibes', cursive", weight: 400 },
      },
      photoFrame: "gold-line",
      particles: ["#e896a8", "#f0c987", "#b83b5e", "#ffdce5"],
      coverPhoto: SAMPLE_PHOTOS[5].url,
      coverFallback: SAMPLE_PHOTOS[5].fb,
      coverTitle: "Always & Forever",
      coverSubtitle: "MIDNIGHT EDITION · 2026",
      flatlayBg: "radial-gradient(ellipse at 50% 42%, #4e1f2e 0%, #270e17 85%)",
      bwFeature: true,
      washi: false,
    },
  ];

  const FILTERS = [
    { id: "all", label: "All Themes" },
    { id: "valentine", label: "Valentine Masterpieces", highlight: true },
    { id: "love", label: "Love & Anniversary" },
    { id: "wedding", label: "Wedding" },
    { id: "birthday", label: "Birthday" },
    { id: "travel", label: "Travel" },
    { id: "holidays", label: "Holidays" },
  ];

  const GALLERY_ITEMS = [
    ...VALENTINE_LOOKS.map((l, idx) => ({
      slug: l.id,
      occasion: l.name,
      tags: ["valentine", "love"],
      feeling: l.feeling,
      tagBg: l.tagBg,
      tagColor: l.tagColor,
      badge: idx === 0 ? "★ TOP RATED · REF" : `MASTERPIECE`,
      isValentine: true,
      lookId: l.id,
      artKey: l.artKey,
      palette: l.palette,
      titleFont: l.fonts.title,
      bodyFont: l.fonts.body,
      photoRadius: l.photoFrame === "arch" ? "999px 999px 6px 6px" : l.photoFrame === "crimson-mat" ? "2px" : "8px",
      borderColor: l.photoFrame === "crimson-mat" ? "#D6323E" : l.palette.panel,
      coverTitle: l.coverTitle,
      coverSubtitle: l.coverSubtitle,
      samplePhoto: l.coverPhoto,
      fallbackPhoto: l.coverFallback,
      description: `${l.tagline} — inspired by ${l.inspiration}.`,
      sortOrder: idx + 1,
    })),
    {
      slug: "wedding",
      occasion: "Wedding",
      tags: ["wedding", "love"],
      feeling: "Celebration",
      tagBg: "#eef0e8",
      tagColor: "#465239",
      badge: "Popular",
      isValentine: false,
      lookId: "linen-heirloom",
      artKey: "floral",
      palette: { page: "#FBF5EA", panel: "#FFFFFF", ink: "#3A2E28", accent: "#B5835A" },
      titleFont: { name: "Playfair Display", family: "'Playfair Display', Georgia, serif", weight: 700 },
      bodyFont: { name: "Lora", family: "'Lora', Georgia, serif", weight: 400 },
      photoRadius: "8px",
      coverTitle: "Our Wedding Day",
      coverSubtitle: "JUNE 2026",
      samplePhoto: unsplash("1519741497674-611481863552"),
      fallbackPhoto: makeFallbackPhoto("Wedding Day", "#cbb79e", "#8e7356"),
      description: "Ivory pages, greenery and fine gold lines for the day you said yes.",
      sortOrder: 5,
    },
    {
      slug: "birthday",
      occasion: "Birthday Party",
      tags: ["birthday"],
      feeling: "Playful",
      tagBg: "#fff1cf",
      tagColor: "#7a4a00",
      badge: "",
      isValentine: false,
      lookId: "better-together",
      artKey: "party",
      palette: { page: "#FFF8E6", panel: "#FFFFFF", ink: "#3B2F2A", accent: "#B56A00" },
      titleFont: { name: "Poppins", family: "'Poppins', sans-serif", weight: 700 },
      bodyFont: { name: "Open Sans", family: "'Open Sans', sans-serif", weight: 400 },
      photoRadius: "16px",
      coverTitle: "Happy Birthday",
      coverSubtitle: "LET'S CELEBRATE",
      samplePhoto: unsplash("1608790672275-309c02d888ff"),
      fallbackPhoto: makeFallbackPhoto("Happy Birthday", "#f5bc69", "#c97a3a"),
      description: "Balloons, bunting and bright rounded photos for every candle.",
      sortOrder: 6,
    },
    {
      slug: "christmas",
      occasion: "Christmas",
      tags: ["holidays"],
      feeling: "Holiday",
      tagBg: "#f9e3e4",
      tagColor: "#7c1a20",
      badge: "",
      isValentine: false,
      lookId: "pressed-botanical",
      artKey: "snowflakes",
      palette: { page: "#FBF4EC", panel: "#FFFFFF", ink: "#2A1A16", accent: "#A3242C" },
      titleFont: { name: "Playfair Display", family: "'Playfair Display', Georgia, serif", weight: 700 },
      bodyFont: { name: "Open Sans", family: "'Open Sans', sans-serif", weight: 400 },
      photoRadius: "10px",
      coverTitle: "Christmas Memories",
      coverSubtitle: "WINTER 2026",
      samplePhoto: unsplash("1639178952543-1c0ea3cbacaa"),
      fallbackPhoto: makeFallbackPhoto("Christmas", "#a3242c", "#2d5a43"),
      description: "Snowflakes, pine and red baubles around the family's favourite moments.",
      sortOrder: 7,
    },
    {
      slug: "travel",
      occasion: "Travel & Adventure",
      tags: ["travel"],
      feeling: "Adventure",
      tagBg: "#f6e7dc",
      tagColor: "#7d3812",
      badge: "",
      isValentine: false,
      lookId: "linen-heirloom",
      artKey: "map",
      palette: { page: "#F6F1E7", panel: "#FFFFFF", ink: "#2B2A26", accent: "#B4531F" },
      titleFont: { name: "Dancing Script", family: "'Dancing Script', cursive", weight: 700 },
      bodyFont: { name: "Open Sans", family: "'Open Sans', sans-serif", weight: 400 },
      photoRadius: "6px",
      coverTitle: "Our Adventure",
      coverSubtitle: "EXPLORE TOGETHER",
      samplePhoto: unsplash("1469854523086-cc02fe5d8800"),
      fallbackPhoto: makeFallbackPhoto("Our Adventure", "#d08e60", "#7f4824"),
      description: "Maps, flight paths and postcard prints for the trip of a lifetime.",
      sortOrder: 8,
    },
  ];

  const DEFAULT_BOOK_CONTENT = {
    coverTitle: "Better Together",
    coverSubtitle: "FEB 14 · HANDCRAFTED EDITION",
    scriptWord: "Better",
    capsWord: "TOGETHER",
    dedication:
      "My dearest love,\n\nEvery ordinary day with you turns into my favorite memory. From quiet morning coffees to sunset coastlines, thank you for being my home, my adventure, and my safest place.\n\nHere's to every chapter we've written — and every promise still ahead.\n\nForever yours,\nMaya & Ethan",
    songTitle: "La Vie En Rose",
    songArtist: "Louis Armstrong · Our First Dance",
    qa: [
      { q: "The moment I knew", a: "When we laughed for four hours straight over cold coffee on our first rainy walk." },
      { q: "Small habit I secretly love", a: "How you always tuck my scarf tighter before we step outside." },
    ],
    dictionary: [
      { word: "Sundaying", def: "(v.) Staying in bed till noon with two coffees and zero alarms." },
      { word: "The Look", def: "(n.) Instant silent laugh across any crowded room." },
      { word: "One More Episode", def: "(phrase) Guaranteed to mean at least three." },
    ],
    thenYear: "2022 · First Trip",
    nowYear: "2026 · Still Us",
    bucketList: [
      "Watch sunrise from a cabin in the pines",
      "Take a spontaneous weekend train trip",
      "Cook a homemade pasta dinner by candlelight",
      "Add 4 new prints to the back of this book",
    ],
    reasons: [
      "The way you always laugh at my terrible jokes",
      "How you remember exactly how I take my coffee",
      "Your hand reaching for mine in every crowd",
      "Late-night kitchen dances to old records",
      "The calm I feel whenever I hear your voice",
    ],
    partner1: "Maya",
    partner2: "Ethan",
    specialDate: "14.02.26",
    backTagLeft: "MAKING",
    backTagRight: "MEMORIES",
    backBrand: "pixovo.com",
    backStyle: "signature-type", // "signature-type" (latest ref!) | "pinky-promise"
    backFinish: "matte-black", // "matte-black" | "burgundy" | "ivory"
    backCaption: "Until our next chapter together",
  };

  /* ── Developer Handoff Spec (includes research benchmark notes!) ───────── */
  const DEV_SPEC = {
    benchmarks: [
      { brand: "User Reference Flat-Lay", takeaway: "Signature 'Better TOGETHER' spread: 3 stacked candid moments + crimson-bordered portrait + brush-script/tall-caps lockup + hand-drawn red heart scroll + blush rose flat-lay table." },
      { brand: "MILK Books", takeaway: "Heirloom oatmeal linen cover, debossed typography, museum-grade negative space." },
      { brand: "Artifact Uprising", takeaway: "Generous white breathing-room margins & calm editorial hero spreads." },
      { brand: "Papier", takeaway: "Story-driven vows/letters, couple Q&A micro-interviews & romantic serif pairings." },
      { brand: "Mixbook", takeaway: "High-freedom warm layouts & instant look-swapping while preserving user photos." },
      { brand: "Printique / Editorial Zine", takeaway: "B&W contrast spread, 'Then & Now', washi tape, monospace coordinates & 'Dictionary of Us'." },
    ],
    filesToEdit: [
      { file: "src/app/element-editing/lib/template-kit/palettes.ts", change: "Add 'crimson-blush', 'oatmeal-linen', 'parchment-rose', and 'crimson-velvet' to OCCASION_PALETTES." },
      { file: "src/app/element-editing/lib/template-kit/art.ts", change: "Add procedural SVG art variants for 'better-together', 'linen-heirloom', 'pressed-botanical', 'valentine-velvet'." },
      { file: "src/app/element-editing/lib/template-kit/sticker-library.ts", change: "Add hand-drawn 'heart-scroll', 'washi-tape', 'wax-seal', 'envelope', 'rose-sprig', 'feb14-stamp', 'xoxo'." },
      { file: "src/app/element-editing/lib/template-kit/crafted-layouts.ts", change: "Add the signature asymmetrical 'better-together-split' (3 stacked left + portrait right + script/caps lockup) & 'then-and-now'." },
      { file: "src/Components/templates/SamplePreview.tsx", change: "Upgrade stage to PageTurnEngine + optional blush Flat-Lay Props overlay (roses, gift box, stitched heart, truffles)." },
      { file: "src/Components/templates/sample-book.ts", change: "Register special spreads: 'love-letter', 'soundtrack-qa', 'dictionary-of-us', 'future-bucket-list', 'reasons-list'." },
    ],
    samplePayload: {
      occasion: "valentine",
      look_variant: "better-together",
      flatlay_stage: true,
      flip_engine: "PageTurnEngine (24-strip curved CSS 3D)",
      special_spreads: [
        "better-together-asym",
        "breathing-room-hero",
        "then-and-now",
        "little-things-washi-grid",
        "love-letter-stationery",
        "soundtrack-and-qa",
        "dictionary-of-us",
        "bw-cinema-spread",
        "reasons-i-love-you",
        "future-bucket-list",
      ],
    },
  };

  global.VALENTINE_DATA = {
    EDITORIAL_PROPS,
    FLATLAY_PROPS,
    ART_MAKERS,
    STICKERS,
    SAMPLE_PHOTOS,
    VALENTINE_LOOKS,
    FILTERS,
    GALLERY_ITEMS,
    DEFAULT_BOOK_CONTENT,
    DEV_SPEC,
  };
})(window);
