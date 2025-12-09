<template>
  <div class="watu">
    <n-card :bordered="false">
      <n-alert type="info" :show-icon="false" style="margin-bottom: 20px">
        <p> - 准备10仓库已开坐标的藏宝图。 </p>
        <p> - 先按顺序分好图，再录入宝图坐标。 </p>
        <p> - 分图技巧：预留16个空仓库，按2个场景2个场景的顺序进行挑图。 </p>
        <p> - 点击“开始挖图”按钮，将会给出路线推荐。 </p>
        <p> - 挖图前注意<span style="color: red">清空体活</span>，尸瘴会减少体活。 </p>
      </n-alert>
      <n-flex>
        <n-button v-if="state === StateEnum.ready" type="primary" @click="start">开始挖图</n-button>
        <n-popconfirm v-if="state === StateEnum.running" @positive-click="onFinish">
          <template #trigger>
            <n-button type="error">结束挖图</n-button>
          </template>
          结束挖图将会清除当前的坐标信息，是否继续？
        </n-popconfirm>
      </n-flex>
    </n-card>
    <n-card class="mt-4">
      <n-flex vertical>
        <n-radio-group v-model:value="changjingValue">
          <n-space>
            <n-radio-button
              v-for="item in maps"
              :value="item.label"
              type="success"
              :key="item.label"
              @click="() => onClickButton(item)"
              >{{ item.label + `[${coords[item.label].length}]` }}</n-radio-button
            >
          </n-space>
        </n-radio-group>
        <n-card v-if="state === StateEnum.ready">
          <n-form label-placement="left" label-width="100">
            <n-form-item label="单坐标">
              <n-space>
                <n-input-number
                  v-model:value="coord.x"
                  :show-button="false"
                  style="width: 100px"
                  placeholder="坐标X"
                  ref="xRef"
                  :min="0"
                  :max="xMax"
                >
                  <template #suffix> X </template>
                </n-input-number>
                <n-input-number
                  v-model:value="coord.y"
                  :show-button="false"
                  style="width: 100px"
                  placeholder="坐标Y"
                  :min="0"
                  :max="yMax"
                  @keydown="onKeydown"
                >
                  <template #suffix> Y </template></n-input-number
                >

                <n-button type="error" @click="onReEdit">回退</n-button>
                <span>按Tab/Enter键可快速录入。</span>
              </n-space>
            </n-form-item>
            <n-form-item ref="formItemTextareaRef" label="多坐标" :rule="rules.textarea">
              <n-input
                v-model:value="multiCoords"
                type="textarea"
                placeholder="多个坐标之间可以用任意字符(空格 。)分隔，如：100.20 88.67。88.27"
                ref="textareaRef"
                @keydown="enterAddCoords"
              ></n-input>
              <!-- <template #feedback>
                避免来回切换，可以先在游戏聊天框中输入坐标，再通过右键复制粘贴到输入框中。按回车键录入。
              </template> -->
            </n-form-item>
            <n-form-item label=" ">
              <n-space>
                <n-button type="primary" @click="addCoords">录入坐标</n-button>

                <n-popconfirm @positive-click="clearPoint">
                  <template #trigger>
                    <n-button type="error">清除坐标</n-button>
                  </template>
                  清除坐标会清除当前场景的坐标信息，是否继续？
                </n-popconfirm>
              </n-space>
            </n-form-item>
          </n-form>
        </n-card>
        <n-flex>
          <div ref="canvasRef" class="flex-1"></div>
          <n-card style="width: 380px" v-if="state === StateEnum.running">
            <n-timeline>
              <n-timeline-item type="success" title="路线推荐"> </n-timeline-item>
              <n-timeline-item
                v-for="(item, $index) in pathData"
                :key="`${item.x},${item.y}`"
                :type="item.state === 0 ? '' : 'success'"
                @click="() => onClickLineItem(item, $index)"
              >
                <n-space>
                  <n-tag :disabled="item.state" style="width: 80px" type="info"
                    >{{ `${item.pos[0]} 排 ${item.pos[1]} 个` }}
                  </n-tag>
                  <n-tag :disabled="item.state" style="width: 120px" type="error"
                    >坐标： {{ item.x + '.' + item.y }}
                  </n-tag>
                </n-space>
              </n-timeline-item>
            </n-timeline>
          </n-card>
        </n-flex>
      </n-flex>
    </n-card>
  </div>
</template>
<script setup lang="ts">
  import { computed, onMounted, reactive, ref, shallowRef } from 'vue';
  import { MapItem, useCanvas } from './useCanvas';
  import { useWindowFocus } from '../keju/useWindowFocus';
  import { cloneDeep, isNumber, last, map, tail } from 'lodash';
  import { getShortestPath } from './shortestPath';
  import { useWatuStore, StateEnum } from '@/store/modules/watu';
  import { useRestore } from '@/utils/useRestore';

  const watuStore = useWatuStore();
  // 0:准备阶段；1:正在挖图
  const state = computed(() => watuStore.state);
  const basePath = '/images/changjing/';
  const maps: MapItem[] = [
    {
      label: '东海湾',
      url: basePath + 'dhw119x119.png',
      coords: [119, 119],
      beginning: [85, 23],
    },
    {
      label: '建邺城',
      url: basePath + 'jyc287x143.png',
      coords: [287, 143],
      beginning: [65, 30],
    },
    {
      label: '江南野外',
      url: basePath + 'jnyw159x119.png',
      coords: [159, 119],
      beginning: [20, 108],
    },
    {
      label: '大唐国境',
      url: basePath + 'dtgj350x333.png',
      coords: [350, 333],
      beginning: [337, 148],
    },
    {
      label: '普陀山',
      url: basePath + 'pts95x71.png',
      coords: [95, 71],
      beginning: [87, 4],
    },
    {
      label: '大唐境外',
      url: basePath + 'dtjw638x118.png',
      coords: [638, 118],
      beginning: [7, 62],
    },
    {
      label: '五庄观',
      url: basePath + 'wzg99x74.png',
      coords: [99, 74],
      beginning: [7, 4],
    },
    {
      label: '墨家村',
      url: basePath + 'mjc95x167.png',
      coords: [95, 167],
      beginning: [79, 2],
    },
    {
      label: '狮驼岭',
      url: basePath + 'stl131x98.png',
      coords: [131, 98],
      beginning: [118, 90],
    },
    {
      label: '朱紫国',
      url: basePath + 'zzg191x119.png',
      coords: [191, 119],
      beginning: [140, 93],
    },
    {
      label: '麒麟山',
      url: basePath + 'qls190x142.png',
      coords: [190, 142],
      beginning: [179, 3],
    },
    {
      label: '傲来国',
      url: basePath + 'alg223x150.png',
      coords: [223, 150],
      beginning: [8, 137],
    },
    {
      label: '女儿村',
      url: basePath + 'nec127x143.png',
      coords: [127, 143],
      beginning: [119, 12],
    },
    {
      label: '花果山',
      url: basePath + 'hgs159x119.png',
      coords: [159, 119],
      beginning: [10, 10],
    },
    {
      label: '北俱芦洲',
      url: basePath + 'bjlz227x169.png',
      coords: [227, 169],
      beginning: [195, 7],
    },
    {
      label: '长寿郊外',
      url: basePath + 'csjw191x167.png',
      coords: [191, 167],
      beginning: [156, 159],
    },
  ];
  const { canvasRef, showLayer, addBaotu, removePoint, drawPathLine, clear } = useCanvas(maps);

  const xMax = ref(100);
  const yMax = ref(100);
  const xRef = ref();
  const textareaRef = ref();
  const multiCoords = ref('');
  const formItemTextareaRef = ref();

  interface RestoreData {
    state: StateEnum;
    changjingValue: string;
    points: any;
  }

  function parseMultiCoords(text: string) {
    text = text.trim();
    if (!text) {
      return [];
    }
    let errors: string[] = [];
    let coords = text
      .replace(/[^0-9.]+/g, '|')
      .split('|')
      .map((s) => {
        let [x, y] = s.split('.').map((v) => +v);
        if (!isNumber(x) || !isNumber(y)) {
          errors.push(`${s}: 不是数字`);
          return null;
        }
        if (x < 0 || x > xMax.value || y < 0 || y > yMax.value) {
          errors.push(`${s}: 不是合理的坐标`);
        }

        return {
          x,
          y,
        };
      })
      .filter((v) => !!v);

    if (errors.length > 0) {
      throw new Error(errors.join(';'));
    }
    return coords;
  }

  const rules = {
    textarea: [
      {
        validator(rule, value, cb) {
          try {
            multiCoords.value && parseMultiCoords(multiCoords.value);
          } catch (e: any) {
            cb(e.message);
          }
        },
        trigger: ['input'],
      },
    ],
  };

  function enterAddCoords(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.keyCode === 13) {
      e.preventDefault();
      e.stopPropagation();
      addCoords();
    }
  }

  function addCoords() {
    formItemTextareaRef.value
      .validate()
      .then(() => {
        const list = parseMultiCoords(multiCoords.value);
        list.forEach((coord: { x: number; y: number }) => {
          const g = addBaotu(changjingValue.value, coord.x, coord.y);
          if (g) {
            coords.value[changjingValue.value].push({
              getPoint() {
                return g;
              },
              x: coord.x,
              y: coord.y,
            });
          }
        });
        // 清空
        multiCoords.value = '';
      })
      .catch((errors) => {
        window.$message.error(errors[0].message);
      });
  }

  function onReEdit() {
    const cj = changjingValue.value;
    const data: any = last(coords.value[cj]);
    if (!data) {
      return;
    }
    coord.x = data.x;
    coord.y = data.y;
    if (removePoint(cj, data.getPoint())) {
      coords.value[cj].pop();
    }
  }

  const coords = ref(
    maps.reduce((c, v) => {
      c[v.label] = [];
      c[v.label]._beginning = v.beginning;
      return c;
    }, {})
  );

  const changjingValue = ref(maps[0].label);
  const coord = reactive({
    x: 0,
    y: 0,
  });
  onMounted(() => {
    onClickButton(maps[0]);
  });

  function onClickButton(item: MapItem) {
    showLayer(item);
    changjingValue.value = item.label;
    xMax.value = item.coords[0];
    yMax.value = item.coords[1];
    coord.x = 0;
    coord.y = 0;
    try {
      xRef.value.focus();
    } catch (e) {}
  }

  function onKeydown(e: KeyboardEvent) {
    // 如果是Tab 或者 Enter 保存坐标
    if (e.key === 'Tab' || e.keyCode === 9 || e.key === 'Enter' || e.keyCode === 13) {
      e.preventDefault();
      e.stopPropagation();

      // 保存
      if (coord.x && coord.y) {
        const g = addBaotu(changjingValue.value, coord.x, coord.y);
        if (g) {
          coords.value[changjingValue.value].push({
            getPoint() {
              return g;
            },
            x: coord.x,
            y: coord.y,
          });
          // 还原
          coord.x = 0;
          coord.y = 0;
          xRef.value.focus();
        }
      }
    }
  }

  useWindowFocus((e) => {
    if (state.value === StateEnum.running) {
      return;
    }
    // 页面激活时聚焦搜索框
    setTimeout(() => {
      // 判断当前获取了焦点的是不是textarea
      if (
        document.activeElement === textareaRef.value?.$el.querySelector('.n-input__textarea-el')
      ) {
        textareaRef.value.select();
        return;
      }

      xRef.value?.focus();
      xRef.value?.select();
    }, 100);
  });

  const recommendedPaths = ref({});

  const pathData = computed<any[]>(() => {
    return tail(recommendedPaths.value[changjingValue.value] || []);
  });

  function start() {
    let paths = {};
    for (let key in coords.value) {
      const points = coords.value[key];
      paths[key] = {};

      if (points.length > 0) {
        paths[key] = getShortestPath(
          [
            {
              x: points._beginning[0],
              y: points._beginning[1],
            },
            ...points,
          ].map((v, index) => {
            return {
              index,
              pos: getPos(index),
              state: 0, // 0 未挖，1 挖了
              x: v.x,
              y: v.y,
            };
          })
        );
      }
      drawPathLine(key, paths[key]);
    }

    // 获取在背包中的位置
    function getPos(index: number) {
      if (index === 0) {
        return [];
      }
      let mod = index % 5;
      if (mod === 0) {
        mod = 5;
      }
      return [Math.ceil(index / 5), mod];
    }

    recommendedPaths.value = paths;

    watuStore.setState(StateEnum.running); // 变更状态
  }

  function onFinish() {
    watuStore.setState(StateEnum.ready);

    // 清除坐标记录
    clear();
    // 重置
    onClickButton(maps[0]);
    // 清除恢复
    clearRestore();
    // 清空路线
    recommendedPaths.value = {};
    coords.value = maps.reduce((c, v) => {
      c[v.label] = [];
      c[v.label]._beginning = v.beginning;
      return c;
    }, {});
  }

  function clearPoint() {
    const cj = changjingValue.value;

    coords.value[cj] = [];
    removePoint(cj);
  }

  function onClickLineItem(_item, index: number) {
    pathData.value.forEach((v, i) => {
      if (i <= index) {
        v.state = 1;
      } else {
        v.state = 0;
      }
    });
  }

  const { clearRestore } = useRestore({
    name: 'watu',
    silent: false,
    watch() {
      const coordsValue = coords.value;

      let data: RestoreData = {
        state: state.value,
        changjingValue: changjingValue.value,
        points: map(maps, (v, k) => {
          return {
            label: v.label,
            coordList: coordsValue[v.label].map((c) => {
              return {
                x: c.x,
                y: c.y,
              };
            }),
            paths: cloneDeep(recommendedPaths.value[v.label] || []),
          };
        }),
      };

      if (
        data.points.reduce((c, v) => {
          c = c + v.coordList.length;
          return c;
        }, 0)
      ) {
        return data;
      }
      return null;
    },
    onRestore(data: RestoreData) {
      watuStore.setState(data.state);

      const pathsValue = {};
      data.points.forEach(({ label, coordList, paths }) => {
        // 坐标
        coordList.forEach((coord: { x: number; y: number }) => {
          const g = addBaotu(label, coord.x, coord.y);
          if (g) {
            coords.value[label].push({
              getPoint() {
                return g;
              },
              x: coord.x,
              y: coord.y,
            });
          }
        });
        // 路径
        if (data.state === StateEnum.running) {
          drawPathLine(label, paths);
          pathsValue[label] = paths;
        }
      });
      recommendedPaths.value = pathsValue;

      onClickButton(maps.find((v) => v.label === data.changjingValue) || maps[0]);
    },
  });
</script>
<style lang="less" scoped>
  .watu {
    .n-space,
    .n-tag {
      cursor: pointer;
    }
    ::v-deep(.n-timeline-item--success-type) {
      .n-tag {
        text-decoration: line-through;
      }
    }
  }
</style>
