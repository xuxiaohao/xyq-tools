import Konva from 'konva';
import { onMounted, ref, toValue, unref } from 'vue';

export interface MapItem {
  label: string;
  url: string;
  coords: [number, number]; //坐标
  beginning: [number, number];
}

interface Changjing {
  bgLayer: Konva.Layer;
  textLayer: Konva.Layer;
  textList: Konva.Group[];
  width: number;
  height: number;
  scale: [number, number];
  pathLineLayer: Konva.Layer;
}

export function useCanvas(mapList: MapItem[]) {
  const canvasRef = ref();
  let stage: Konva.Stage;
  let changjingMap = new Map<string, Changjing>();

  onMounted(() => {
    initStage();

    window.stage = stage;
    window.Konva = Konva;
  });

  async function addChangjing({ label, url, coords }: MapItem) {
    const layer = new Konva.Layer();
    const changjing: Changjing = {
      bgLayer: layer,
      textLayer: new Konva.Layer(),
      pathLineLayer: new Konva.Layer(),
      textList: [],
      width: 0,
      height: 0,
      scale: [1, 1],
    };
    changjingMap.set(label, changjing);
    await new Promise((resolve) => {
      Konva.Image.fromURL(url, (image) => {
        image.x(0);
        image.y(0);

        const paneWidth = canvasRef.value.offsetWidth;
        const imageWidth = image.width();
        const imageHeight = image.height();

        if (imageWidth > paneWidth) {
          const scale = paneWidth / imageWidth;
          image.width(paneWidth);
          image.height(imageHeight * scale);
        }

        changjing.width = image.width();
        changjing.height = image.height();
        stage.width(changjing.width);
        stage.height(changjing.height);

        changjing.scale = [changjing.width / coords[0], changjing.height / coords[1]];

        layer.add(image);
        layer.draw();
        resolve(true);
      });
      stage.add(layer as Konva.Layer);
    });

    return changjing;
  }

  function initStage() {
    const el: HTMLDivElement = canvasRef.value;

    stage = new Konva.Stage({
      container: el,
    });
    mapList.forEach((map) => {
      addChangjing(map);
    });
  }

  async function showLayer(mapItem: MapItem) {
    let changjing = changjingMap.get(mapItem.label);
    if (!changjing) {
      changjing = await addChangjing(mapItem);
    }

    changjingMap.forEach(({ bgLayer, width, height, textLayer, pathLineLayer }, key) => {
      if (key === mapItem.label) {
        stage.width(width);
        stage.height(height);
        stage.add(bgLayer);
        stage.add(textLayer);
        stage.add(pathLineLayer);
      } else {
        bgLayer.remove();
        textLayer.remove();
        pathLineLayer.remove();
      }
    });
  }

  function addBaotu(name: string, x: number, y: number): Konva.Group | null {
    const changjing = changjingMap.get(name);
    if (!changjing) {
      return null;
    }
    let index = changjing.textList.length + 1;

    const x2 = x * changjing.scale[0];
    const y2 = y * changjing.scale[1];

    const group = new Konva.Group({
      x: x2,
      y: changjing.height - y2,
    });

    const textLayer = changjing.textLayer;
    textLayer.clear();

    const circle = new Konva.Circle({
      x: 0,
      y: 0,
      radius: 5,
      fill: 'red',
      stroke: 'black',
      strokeWidth: 1,
    });

    const text = new Konva.Text({
      // x: textPos.x, // 文字的x坐标
      // y: textPos.y, // 文字的y坐标
      // width: 24,
      text: '' + index, // 文字的文本内容
      fontSize: 16, // 字体大小
      align: 'right',
      // fontFamily: 'Calibri', // 字体类型
      fill: 'yellow', // 文字颜色
      stroke: '#000',
      strokeWidth: 0.5,
    });
    const text2 = new Konva.Text({
      // x: textPos.x + text.width(), // 文字的x坐标
      // y: textPos.y, // 文字的y坐标
      // width: textPos.width - text.width(),
      text: `(${x}.${y})`, // 文字的文本内容
      fontSize: 16, // 字体大小
      align: 'left',
      // fontFamily: 'Calibri', // 字体类型
      fill: 'yellow', // 文字颜色
      stroke: '#000',
      strokeWidth: 0.5,
    });
    const textPos = getTextPos(
      x2,
      y2,
      changjing.width,
      changjing.height,
      text.width() + text2.width()
    );
    text.x(textPos.x);
    text.y(textPos.y);
    text2.x(text.width() + textPos.x);
    text2.y(textPos.y);

    const rect = new Konva.Rect({
      x: textPos.x - 2, // 文字的x坐标
      y: textPos.y - 2, // 文字的y坐标
      width: textPos.width + 4,
      height: 20,
      fill: 'rgba(0,0,0,.4)',
      opacity: 1,
      cornerRadius: 4,
      stroke: 'rgba(255,255,255,.8)',
      strokeWidth: 1,
    });

    changjing.textList.push(group);

    group.add(circle, rect, text, text2);

    group.addEventListener('dblclick', (e) => {
      circle.fill('green');
      rect.remove();
      text.remove();
      text2.remove();
    });
    group.addEventListener('mouseover', (e) => {
      if (circle.fill() === 'green') {
        return;
      }
      circle.fill('yellow');
      group.scaleX(1.3);
      group.scaleY(1.3);

      rect.fill('#000');

      // 置顶
      group.moveToTop();
    });
    group.addEventListener('mouseout', (e) => {
      if (circle.fill() === 'green') {
        return;
      }
      rect.fill('rgba(0,0,0,.4)');
      circle.fill('red');
      group.scaleX(1);
      group.scaleY(1);
    });

    textLayer.add(group);

    stage.add(textLayer);

    textLayer.draw();

    return group;
  }

  function removePoint(name: string, group?: Konva.Group) {
    const changjing = changjingMap.get(name);
    if (!changjing) {
      return false;
    }

    if (group) {
      const index = changjing.textList.findIndex((v) => v === group);

      if (index > -1) {
        changjing.textList.splice(index, 1);
        group.remove();
        // 重新计算点位索引
        changjing.textList.forEach((v, i) => {
          v.children[2].text('' + (i + 1));
        });

        return true;
      }
    } else {
      changjing.textList.forEach((v, i) => {
        v.remove();
      });
      changjing.textList = [];
    }

    return false;
  }

  function clear() {
    stage.getLayers().forEach((layer) => {
      layer.remove();
    });

    changjingMap.clear();
  }

  function drawPathLine(name: string, points) {
    const changjing = changjingMap.get(name);
    if (!changjing) {
      return null;
    }

    const layer = changjing.pathLineLayer;
    // 遍历点数组，从第二个点开始，因为我们需要两个点来绘制一条线
    for (let i = 1; i < points.length; i++) {
      const start = points[i - 1];
      const end = points[i];

      // 创建线条
      var line = new Konva.Line({
        points: [
          start.x * changjing.scale[0],
          changjing.height - start.y * changjing.scale[1],
          end.x * changjing.scale[0],
          changjing.height - end.y * changjing.scale[1],
        ],
        stroke: 'red',
        strokeWidth: 2,
        dash: [8, 4],
        lineCap: 'round',
        lineJoin: 'round',
      });

      // 添加箭头
      // 这里我们创建一个简单的三角形来表示箭头
      // var arrow = new Konva.Arrow({
      //   points: [
      //     end.x * changjing.scale[0] - 10,
      //     changjing.height - end.y * changjing.scale[1] - 5, // 箭头左侧的点
      //     end.x * changjing.scale[0],
      //     changjing.height - end.y * changjing.scale[1], // 箭头的尖端
      //   ],
      //   x: end.x * changjing.scale[0],
      //   y: changjing.height - end.y * changjing.scale[1],

      //   fill: 'red',
      //   pointerLength: 10,
      //   pointerWidth: 10,
      //   strokeWidth: 4,
      // });

      // 将线条和箭头添加到层
      layer.add(line);
      // layer.add(arrow);
    }

    // 绘制到舞台上
    layer.draw();
  }

  return {
    canvasRef,
    addBaotu,
    removePoint,
    clear,
    showLayer,
    drawPathLine,
  };
}

function getTextPos(
  x2: number,
  y2: number,
  changjingWidth: number,
  changjingHeight: number,
  textWidth: number
) {
  const offsetX = textWidth / 2;
  const offsetY = 24;
  let pos = {
    width: textWidth,
    x: -offsetX,
    y: -offsetY,
  };

  if (x2 < offsetX) {
    pos.x = -offsetX - (x2 - offsetX);
  } else if (x2 > changjingWidth - offsetX) {
    pos.x = -offsetX - (x2 - (changjingWidth - offsetX));
  }

  if (changjingHeight - y2 < offsetY) {
    pos.y = 8;
  }

  return pos;
}
