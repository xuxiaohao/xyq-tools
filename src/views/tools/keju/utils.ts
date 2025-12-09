/**
 * canvas 图片灰度化算法
 *
 * @export
 * @param {Uint8ClampedArray} pixels
 * @return {*}
 */
export function grayScale(pixels: Uint8ClampedArray) {
  for (var i = 0; i < pixels.length; i += 4) {
    var R = pixels[i];
    var G = pixels[i + 1];
    var B = pixels[i + 2];
    // 假设使用浮点算法
    var gray = R * 0.299 + G * 0.587 + B * 0.114;
    // 更新RGB值
    pixels[i] = gray;
    pixels[i + 1] = gray;
    pixels[i + 2] = gray;
    // Alpha通道保持不变
    // pixels[i + 3] = alpha;
  }

  return pixels;
}

/**
 * 创建图片相似度比较方法
 *
 * @export
 * @param {number} width
 * @param {number} height
 * @return {*}
 */
export function createSimilarityImages(width: number, height: number) {
  let _cache = new Uint8ClampedArray(width * height * 4);
  function similarity(pixels: Uint8ClampedArray) {
    let diffCount = 0,
      obj = {};
    for (let i = 0; i < pixels.length; i += 4) {
      if (
        Math.abs(pixels[i] - _cache[i]) > 3 ||
        Math.abs(pixels[i + 1] - _cache[i + 1]) > 3 ||
        Math.abs(pixels[i + 2] - _cache[i + 2]) > 3
      ) {
        diffCount++;
      }
      _cache[i] = pixels[i];
      _cache[i + 1] = pixels[i + 1];
      _cache[i + 2] = pixels[i + 2];
      _cache[i + 3] = pixels[i + 3];
    }

    return 1 - diffCount / (pixels.length / 4);
  }
  similarity.reset = () => {
    _cache = new Uint8ClampedArray(width * height * 4);
  };

  return similarity;
}

/**
 * 判断是否黑屏
 *
 * @export
 * @param {Uint8ClampedArray} pixels
 * @param {number} [threshold=10]
 * @param {number} [blackPixelThreshold=0.9]
 * @return {*}
 */
export function isCanvasBlack(
  pixels: Uint8ClampedArray,
  threshold = 10,
  blackPixelThreshold = 0.9
) {
  let blackPixels = 0;
  let totalPixels = pixels.length / 4; // 每个像素4个值（RGBA）

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    // 检查RGB值是否都小于给定的阈值
    if (r < threshold && g < threshold && b < threshold) {
      blackPixels++;
    }
  }

  // 计算黑色像素的比例
  const blackPixelRatio = blackPixels / totalPixels;

  // 如果黑色像素的比例高于给定的阈值，则认为Canvas是黑屏状态
  return blackPixelRatio >= blackPixelThreshold;
}

/**
 * 查看颜色匹配情况
 *
 * @export
 * @param {Uint8ClampedArray} pixels
 * @param {number[]} rgb
 * @param {number} [blackPixelThreshold=0.95]
 * @return {*}
 */
export function matchBlockColor(
  pixels: Uint8ClampedArray,
  rgb: number[],
  blackPixelThreshold = 0.9
) {
  let matchPixels = 0;
  let totalPixels = pixels.length / 4; // 每个像素4个值（RGBA）

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    // 检查RGB值是否都小于给定的阈值
    if (Math.abs(rgb[0] - r) < 20 && Math.abs(rgb[1] - g) < 20 && Math.abs(rgb[2] - b) < 20) {
      matchPixels++;
    }
  }

  // 计算黑色像素的比例
  const pixelRatio = matchPixels / totalPixels;

  // 如果黑色像素的比例高于给定的阈值，则认为Canvas是黑屏状态
  return pixelRatio >= blackPixelThreshold;
}
