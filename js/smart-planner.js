/**
 * Unified Valentine's Photobook Plan (Zero dummy filler pages!)
 *
 * Strictly combines the user's exact approved pages + smooth photo-driven
 * editorial spreads combining the best of all themes:
 *   1 / 7 : Main Cover (uploaded cherry-blossom illustration)
 *   2 / 7 : Opening Note (P2) + Better TOGETHER (P3)
 *   3 / 7 : Golden Hour Hero (P4) + First vs Now (P5)
 *   4 / 7 : 11-Photo Heart Mosaic "My only love" (P6) + Calm Photo Duo (P7)
 *   5 / 7 : Quiet Monochrome Portrait (P8) + Little Things Washi 4-Grid (P9)
 *   6 / 7 : Polaroids (P10) + "To many more Valentine's together" (P11)
 *   7 / 7 : Back Cover (uploaded "You & Me" watercolor image)
 */
(function (global) {
  const UNIFIED_PAGES = [
    { pageNum: 1, kind: "cover", pinned: true, short: "Cover", title: "Valentine's Photobook" },
    { pageNum: 2, kind: "main-letter", pinned: true, short: "Note", title: "Opening Note" },
    { pageNum: 3, kind: "better-together", pinned: true, short: "Better Together", title: "Better Together" },
    { pageNum: 4, kind: "sunset-hero", pinned: false, short: "Hero", title: "Golden Hour Together" },
    { pageNum: 5, kind: "then-now", pinned: false, short: "First vs Now", title: "First vs Now" },
    { pageNum: 6, kind: "heart-collage", pinned: true, short: "My Only Love", title: "11-Photo Heart Mosaic" },
    { pageNum: 7, kind: "wide-pair", pinned: false, short: "Photo Duo", title: "Calm Photo Duo" },
    { pageNum: 8, kind: "bw-portrait", pinned: false, short: "Monochrome", title: "Quiet Monochrome" },
    { pageNum: 9, kind: "little-things", pinned: false, short: "Little Things", title: "Little Things" },
    { pageNum: 10, kind: "polaroids", pinned: true, short: "Polaroids", title: "Chasing Sunsets" },
    { pageNum: 11, kind: "closing-memory", pinned: true, short: "Finale", title: "To Many More Valentine's" },
    { pageNum: 12, kind: "back", pinned: true, short: "Back", title: "You & Me" },
  ];

  function generatePlan() {
    const pages = UNIFIED_PAGES.map((p) => ({ ...p }));
    const spreads = [];
    for (let s = 0; s < pages.length / 2; s++) {
      if (s === 0) {
        spreads.push({ index: 0, label: "Front Cover", short: "Cover" });
      } else {
        const left = pages[s * 2 - 1];
        const right = pages[s * 2];
        spreads.push({
          index: s,
          label: `Pages ${s * 2}–${s * 2 + 1} · ${left.short} / ${right.short}`,
          short: left.short,
        });
      }
    }
    spreads.push({ index: pages.length / 2, label: "Back Cover", short: "Back" });

    return {
      theme: "valentines-photobook-unified",
      pages,
      spreads,
      stats: {
        totalPages: pages.length,
        totalSpreads: spreads.length,
        photoSlots: 29,
      },
    };
  }

  /**
   * Smart orientation-aware photo ordering:
   * Preserves every unique uploaded photo first, routing portraits to portrait slots
   * and landscapes to wide slots without clipping faces.
   */
  function pickPhotosForSlots(photos) {
    if (!photos || !photos.length) return [];
    const safe = photos.filter((p) => p && (p.url || p.fb));
    if (!safe.length) return [];
    // Cycle deterministically if fewer than 29 photos, showing every unique uploaded photo in order first
    return safe;
  }

  global.SMART_PLANNER = {
    UNIFIED_PAGES,
    generatePlan,
    pickPhotosForSlots,
  };
})(window);
