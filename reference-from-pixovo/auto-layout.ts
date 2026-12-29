/**
 * Auto-layout maths used when photos are first placed into the album:
 * distributing photos across pages and sizing them to fit a page/slot.
 */

//==// Scale image proportionally to fit inside canvas //==//
export function fitToCanvas(img: any, canvasWidth: number, canvasHeight: number) {
  const aspectRatio = img.imageWidth / img.imageHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let newWidth = img.imageWidth;
  let newHeight = img.imageHeight;

  if (aspectRatio > canvasRatio) {
    //==// Wider than canvas -> fit width //==//
    newWidth = canvasWidth;
    newHeight = Math.round(canvasWidth / aspectRatio);
  } else {
    //==// Taller than canvas -> fit height //==//
    newHeight = canvasHeight;
    newWidth = Math.round(canvasHeight * aspectRatio);
  }

  return {
    ...img,
    fittedWidth: newWidth,
    fittedHeight: newHeight,
  };
}

//===// helper to fit image proportionally inside slot //===//
export function fitInside(imgW: number, imgH: number, slotW: number, slotH: number) {
  const scale = Math.min(slotW / imgW, slotH / imgH);
  const newW = imgW * scale;
  const newH = imgH * scale;
  return { width: newW, height: newH };
}

/**
 * Spread photos over `totalPages`: one on each cover, one on every inner page,
 * then the rest randomly onto inner pages (max 4 per page), each laid out on a
 * 1000×1000 grid.
 */
export function generateImagePages(images: any[], totalPages = 22) {

  const pages: any[][] = [];
  if (!images || images.length === 0) return pages;

  let remainingImages = [...images];

  const minRequired = Math.min(totalPages, remainingImages.length);
  const basePages: any[][] = Array.from({ length: minRequired }, () => []);

  const lastIdx = minRequired - 1;
  const hasBackCover = minRequired >= 2;

  if (minRequired >= 1 && remainingImages.length > 0) {
    basePages[0].push(remainingImages.shift());
  }

  if (hasBackCover && remainingImages.length > 0) {
    basePages[lastIdx].push(remainingImages.shift());
  }

  for (let i = 1; i < lastIdx; i++) {
    if (remainingImages.length === 0) break;
    basePages[i].push(remainingImages.shift());
  }

  const middleStart = 1;
  const middleEnd = hasBackCover ? lastIdx : minRequired;
  const middleCount = Math.max(0, middleEnd - middleStart);

  // The rest go round the inner pages in order (1, 2, 3 ... then 1 again), so the same photos always give the same
  // book and the photos stay in the order they were added.
  let turn = 0;
  while (remainingImages.length > 0 && middleCount > 0) {
    const pageIndex = middleStart + (turn++ % middleCount);

    if (basePages[pageIndex].length < 4) {
      basePages[pageIndex].push(remainingImages.shift());
    } else {
      const allFull = basePages
        .slice(middleStart, middleEnd)
        .every((p) => p.length >= 4);
      if (allFull) break;
    }
  }

  while (basePages.length < totalPages) {
    basePages.push([]);
  }


  //==// Step 4: Layout logic same as your code //==//
  return basePages.map((pageImagesRaw, i) => {
    const pageImages: any[] = [];
    const canvasWidth = 1000;
    const canvasHeight = 1000;
    const count = pageImagesRaw.length;
    if (count === 0) return [];

    if (i === 0 && count > 0) {
      const img = pageImagesRaw[0];
      pageImages.push({
        ...fitToCanvas(img, canvasWidth, canvasHeight),
        x: 0,
        y: 0,
        width: canvasWidth,
        height: canvasHeight,
      });
    } else if (count === 1) {
      const img = pageImagesRaw[0];
      const aspect = img.imageWidth / img.imageHeight;
      let width = canvasWidth / 2;
      let height = canvasHeight;
      if (aspect > 1.2) width = canvasWidth;
      pageImages.push({
        ...fitToCanvas(img, width, height),
        x: 0,
        y: 0,
        width,
        height,
      });
    } else if (count === 2) {
      pageImagesRaw.forEach((img, idx) => {
        const width = canvasWidth / 2;
        const height = canvasHeight / 2;
        const x = canvasWidth / 2;
        const y = idx * height;
        pageImages.push({
          ...fitToCanvas(img, width, height),
          x,
          y,
          width,
          height,
        });
      });
    } else if (count === 3) {
      const [img1, img2, img3] = pageImagesRaw;
      pageImages.push({
        ...fitToCanvas(img1, canvasWidth / 2, canvasHeight),
        x: 0,
        y: 0,
        width: canvasWidth / 2,
        height: canvasHeight,
      });
      [img2, img3].forEach((img, idx) => {
        pageImages.push({
          ...fitToCanvas(img, canvasWidth / 2, canvasHeight / 2),
          x: canvasWidth / 2,
          y: idx * (canvasHeight / 2),
          width: canvasWidth / 2,
          height: canvasHeight / 2,
        });
      });
    } else {
      pageImagesRaw.forEach((img, idx) => {
        const width = canvasWidth / 2;
        const height = canvasHeight / 2;
        const x = (idx % 2) * width;
        const y = Math.floor(idx / 2) * height;
        pageImages.push({
          ...fitToCanvas(img, width, height),
          x,
          y,
          width,
          height,
        });
      });
    }

    return pageImages;
  });
}

/** Single photo for one page, sized against the current editing canvas. */
export function generateImageSinglePages(img: any, index: any, canvasWidth: number, canvasHeight: number) {
  const aspect = img.imageWidth / img.imageHeight;
  let width = canvasWidth / 2;
  let height = canvasHeight;
  if (aspect > 1.2) width = canvasWidth;

  const pageImage = {
    id: img.id || `img-${index}-${Date.now()}`,
    image: {
      ...fitToCanvas(img, width, height),
      x: 0,
      y: 0,
      width,
      height,
    },
    pageNumber: index + 1,
  };

  return pageImage;
}
