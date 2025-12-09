// 实时识别

import { onMounted, ref } from 'vue';
import { grayScale, createSimilarityImages, isCanvasBlack, matchBlockColor } from './utils';

export function useShareScreen(CONFIG) {
  const paneRef = ref<HTMLElement>();
  const running = ref(false);
  const canvas: HTMLCanvasElement = ((canvas) => {
    canvas.width = CONFIG.CANVAS_WIDTH;
    canvas.height = CONFIG.CANVAS_HEIGHT;
    canvas.setAttribute('style', 'width: 100%; height: 100%;');

    return canvas;
  })(document.createElement('canvas'));
  const answerCanvas: HTMLCanvasElement = ((canvas) => {
    canvas.width = CONFIG.CANVAS_WIDTH;
    canvas.height = CONFIG.CANVAS_HEIGHT;
    canvas.setAttribute('style', 'width: 100%; height: 100%; position: absolute; top: 0; left: 0');
    return canvas;
  })(document.createElement('canvas'));
  const rectCanvas: HTMLCanvasElement = ((canvas) => {
    canvas.width = CONFIG.CANVAS_WIDTH;
    canvas.height = CONFIG.CANVAS_HEIGHT;
    canvas.setAttribute('style', 'width: 100%; height: 100%; position: absolute; top: 0; left: 0');
    return canvas;
  })(document.createElement('canvas'));
  const rectCtx = rectCanvas.getContext('2d') as CanvasRenderingContext2D;
  rectCtx.strokeStyle = 'red'; // 设置边框颜色
  rectCtx.lineWidth = 4; // 设置边框宽度

  // 创建video标签
  const video = document.createElement('video');

  // captureImage
  const outputCanvas = document.createElement('canvas') as HTMLCanvasElement;
  outputCanvas.width = CONFIG.WIDTH;
  outputCanvas.height = CONFIG.HEIGHT;
  outputCanvas.setAttribute('willReadFrequently', 'willReadFrequently');
  const outputCtx = outputCanvas.getContext('2d', {
    willReadFrequently: true,
  }) as CanvasRenderingContext2D;

  onMounted(() => {
    const pane = paneRef.value as HTMLElement;
    pane.style.transform = 'translate(0)';
    pane?.appendChild(canvas);
    pane?.appendChild(answerCanvas);
    pane?.appendChild(rectCanvas);
    // pane.appendChild(outputCanvas);
  });

  // 相似度比较方法
  const similarity = createSimilarityImages(CONFIG.WIDTH, CONFIG.HEIGHT);

  function shareScreen(callback: (image: string, canvas: HTMLCanvasElement) => void) {
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;

    async function start() {
      const userStream = await navigator.mediaDevices.getDisplayMedia({
        // 开启视频
        video: true,
        // 关闭音频，选择适合你的
        audio: false,
      });
      // video标签的源设置为获取到的流
      video.srcObject = userStream;
      // 播放视频
      video.play();
      running.value = true;

      rectCtx.strokeRect(CONFIG.X, CONFIG.Y, CONFIG.WIDTH, CONFIG.HEIGHT);
      // 请求动画帧
      window.requestAnimationFrame(frame);
    }

    // 这里是每帧进行的处理
    const frame = () => {
      let imageData;
      if (video.readyState == video.HAVE_ENOUGH_DATA) {
        const canvasWidth = video.videoWidth;
        const canvasHeight = video.videoHeight;
        ctx.drawImage(
          video,
          CONFIG.BORDER[0],
          CONFIG.BORDER[1],
          canvasWidth,
          canvasHeight,
          0,
          0,
          // (CONFIG.CANVAS_WIDTH - canvasWidth) / 2,
          // (CONFIG.CANVAS_HEIGHT - canvasHeight) / 2,
          canvasWidth,
          canvasHeight
        );
        imageData = ctx.getImageData(
          // (CONFIG.CANVAS_WIDTH - canvasWidth) / 2,
          // (CONFIG.CANVAS_HEIGHT - canvasHeight) / 2,
          0,
          0,
          canvasWidth,
          canvasHeight
        );
      }
      if (imageData) {
        setTimeout(() => {
          outputCtx.clearRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
          outputCtx.drawImage(
            canvas,
            CONFIG.X,
            CONFIG.Y,
            CONFIG.WIDTH,
            CONFIG.HEIGHT,
            0,
            0,
            CONFIG.WIDTH,
            CONFIG.HEIGHT
          );
          const _imageData = outputCtx.getImageData(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

          const answerCtx = answerCanvas.getContext('2d') as CanvasRenderingContext2D;
          // !判断是否黑屏(取消了共享)
          if (isCanvasBlack(_imageData.data)) {
            answerCtx.clearRect(0, 0, 1024 * devicePixelRatio, 768 * devicePixelRatio);
            rectCtx.clearRect(CONFIG.X, CONFIG.Y, CONFIG.WIDTH, CONFIG.HEIGHT);
            console.log('取消了共享');
            similarity.reset();
            running.value = false;

            return;
          }

          // !比较前后图片的相似度
          const sly = similarity(_imageData.data);

          if (sly < 0.9) {
            answerCtx.clearRect(0, 0, 1024 * devicePixelRatio, 768 * devicePixelRatio);
            // 判断是否处于答题状态
            if (
              matchBlockColor(outputCtx.getImageData(0, 200, 10, 1).data, [20, 30, 38]) &&
              matchBlockColor(outputCtx.getImageData(0, 240, 10, 1).data, [20, 30, 38])
            ) {
              console.log('图片相似度:', sly);
              // 灰度化
              grayScale(_imageData.data);
              // 将灰度值设置回像素数据
              outputCtx.putImageData(_imageData, 0, 0);

              callback(outputCanvas.toDataURL('image/png'), answerCanvas);
            }
          }

          window.requestAnimationFrame(frame);
        }, 100);
      } else {
        window.requestAnimationFrame(frame);
      }
    };
    start();
  }

  return {
    paneRef,
    running,
    shareScreen,
  };
}
