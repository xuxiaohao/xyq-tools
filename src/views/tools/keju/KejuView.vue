<template>
  <div class="keju">
    <div class="n-layout-page-header">
      <n-card :bordered="false">
        <NInputGroup>
          <n-select v-model:value="type" :options="selectOptions" style="width: 200px" />
          <NInput
            ref="inputRef"
            v-model:value="keyword"
            placeholder="请输入关键词或拼音/首字母"
            clearable
          >
            <template #prefix>
              <n-icon :component="SearchOutlined" />
            </template>
          </NInput>
          <div style="margin-left: 8px !important">
            <n-tooltip>
              <template #trigger>
                <n-button quaternary @click="onSSSB">
                  <template #icon>
                    <n-icon :component="DesktopOutlined" />
                  </template>
                </n-button>
              </template>
              实时识别
            </n-tooltip>
          </div>
        </NInputGroup>
      </n-card>
    </div>
    <n-card :bordered="false" class="mt-4 proCard">
      <KejuReslut :keyword="keyword" :type="type" />
      <!-- <XLoadingBar ref="loadingBar" /> -->
      <div ref="paneRef" v-show="running"></div>
    </n-card>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { SearchOutlined, DesktopOutlined } from '@vicons/antd';
  import KejuReslut from './components/KejuResult.vue';
  import { QuestionType, searchAnswer } from './resolve';
  import { useWindowFocus } from './useWindowFocus';
  import { useShareScreen } from './useShareScreen';
  import { debounce } from 'lodash';
  import { useLoadingBar } from 'naive-ui';

  const inputRef = ref();
  const type = ref(QuestionType.KEJU);
  const keyword = ref('');
  const selectOptions = [
    {
      label: '科举',
      value: QuestionType.KEJU,
    },
  ];
  const loadingBar = useLoadingBar();

  useWindowFocus(() => {
    // 页面激活时聚焦搜索框
    setTimeout(() => {
      inputRef.value?.focus();
      inputRef.value?.select();
    }, 100);
  });

  const CONFIG = {
    // BORDER: [411 * devicePixelRatio, 275 * devicePixelRatio],
    BORDER: [10 * devicePixelRatio, 60 * devicePixelRatio],
    X: 210 * devicePixelRatio, // 截图偏移
    Y: 210 * devicePixelRatio,
    CANVAS_WIDTH: 1024 * devicePixelRatio,
    CANVAS_HEIGHT: 768 * devicePixelRatio,
    WIDTH: 610 * devicePixelRatio,
    HEIGHT: 350 * devicePixelRatio,
    TM_Y: 180, // 题目分界值, 小于是题目,大于是答案
    TM_TEXT_1: '题目', // 判断是否题目1
    TM_TEXT_2: '请答另一题', // 判断是否题目2
  };
  const { shareScreen, paneRef, running } = useShareScreen(CONFIG);

  interface IQuestion {
    text: string;
    answers: any[];
    data: any;
  }

  interface WordsItem {
    words: string;
    location: {
      top: number;
      left: number;
      width: number;
      height: number;
    };
  }

  // 开启实时识别
  function onSSSB() {
    keyword.value = '';
    let controller: AbortController | null = null;
    shareScreen(
      debounce((image: string, canvas: HTMLCanvasElement) => {
        if (controller) {
          controller.abort();
        }
        controller = new AbortController();
        loadingBar.start();
        fetch('/api/ocr', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            img: image,
          }),
          signal: controller.signal,
        })
          .then((response) => {
            return response.json();
          })
          .then((data) => {
            if (!data) {
              return;
            }

            const words_result: WordsItem[] = data.words_result || [];
            // 数据处理
            const question: IQuestion = (() => {
              const question: IQuestion = {
                text: '',
                answers: [],
                data: words_result,
              };

              // 找出题目: 以"题目:/ 请答另一题:" 开头, y坐标小于180
              // 答案区 y坐标大于200
              let flag = false; // 标记是否已到题目
              words_result.forEach((v) => {
                let text = v.words;
                if (flag) {
                  if (v.location.top < CONFIG.TM_Y) {
                    question.text += text;
                  } else {
                    // 答案

                    const x = v.location.left - 20 * devicePixelRatio;
                    const y = v.location.top - 20 * devicePixelRatio;
                    // 是否图片题
                    const isImageQuestion =
                      (question.answers[0] ? question.answers[0].rect[0] : x) > 260;
                    const width = (isImageQuestion ? 130 : 190) * devicePixelRatio; // v[0][1][0] - x + 40
                    const height = 55 * devicePixelRatio; // v[0][2][1] - y + 40
                    question.answers.push({
                      text: text,
                      rect: [x, y, width, height],
                    });
                  }
                  return;
                } else {
                  let index = text.indexOf(CONFIG.TM_TEXT_1);
                  // 不是题目1
                  if (index < 0) {
                    index = text.indexOf(CONFIG.TM_TEXT_2);
                    if (index < 0) {
                      // 不是题目2
                      // 直接忽略
                      return;
                    } else {
                      question.text = text.substring(index + CONFIG.TM_TEXT_2.length);
                      flag = true;
                    }
                  } else {
                    question.text = text.substring(index + CONFIG.TM_TEXT_1.length);
                    flag = true;
                  }
                }
              });
              if (question.text[0] === '：') {
                question.text = question.text.substring(1);
              }

              // 排除掉答案中的ABCD
              question.answers = question.answers.filter(
                (v) => !(v.text === 'A' || v.text === 'B' || v.text === 'C' || v.text === 'D')
              );
              console.log(question);

              return question;
            })();

            question.text = question.text.replace('山西博物院与梦幻西游合作出题', '');
            question.text = question.text.replace('艺瓷葩苑', '');

            // 搜索题库
            const result = searchAnswer(question, type.value);

            const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
            ctx.strokeStyle = 'red'; // 设置边框颜色
            ctx.lineWidth = 4; // 设置边框宽度
            if (result) {
              if (typeof result === 'string') {
                ctx.fillStyle = 'red';
                ctx.font = '40px Arial';
                ctx.fillText(
                  '答案识别异常,请在搜索框查看',
                  400 * devicePixelRatio,
                  380 * devicePixelRatio
                );
                keyword.value = question.text;
              } else {
                const rect = result.rect;
                ctx.strokeRect(rect[0] + CONFIG.X, rect[1] + CONFIG.Y, rect[2], rect[3]);
                // keyword.value = result.keyword;
              }
            } else {
              ctx.fillStyle = 'red';
              ctx.font = '30px Arial';
              ctx.fillText(
                '未搜索到结果,请在搜索框查询',
                400 * devicePixelRatio,
                380 * devicePixelRatio
              );
              keyword.value = question.text;
            }
          })
          .catch((e) => {
            console.error(e);
          })
          .finally(() => {
            loadingBar.finish();
          });
      }, 300)
    );
  }
</script>
<style lang="less" scoped>
  .keju {
    .n-layout-page-header,
    .proCard {
      max-width: 980px;
      margin: 0 auto;
    }

    .proCard {
    }
  }
</style>
