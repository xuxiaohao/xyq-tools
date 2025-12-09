<template>
  <div class="jizhang">
    <n-card :bordered="false">
      <n-space class="pane" style="justify-content: space-between">
        <div>
          <n-flex>
            <n-button @click="onClickTimer">
              {{ timer.state === 'pause' ? '开始计时' : '暂停计时' }}</n-button
            >
            <n-button @click="onClickShowModalReport">查看搬砖报告</n-button>
            <n-tooltip>
              <template #trigger>
                <n-button @click="onClickSetting">
                  <template #icon>
                    <SettingOutlined></SettingOutlined>
                  </template>
                </n-button>
              </template>
              设置
            </n-tooltip>
          </n-flex>
          <!-- <n-flex class="mt-3">
            <n-dropdown>
              <n-button>任务选择</n-button>
            </n-dropdown>
          </n-flex> -->
        </div>
        <n-card>
          <n-space>
            <n-statistic label="在线时长"> {{ infoStore.onlineTime }}</n-statistic>
            <n-statistic label="点卡消耗"
              ><span style="color: red"
                ><XNumberAnimation :value="consume.prices" unit="W"></XNumberAnimation>
              </span>
              <template #suffix>
                <span style="color: red"
                  >/ <XNumberAnimation :value="consume.points" unit="点"></XNumberAnimation
                ></span> </template
            ></n-statistic>
            <n-statistic label="物品总价值"
              ><XNumberAnimation :value="itemsValue.ml" unit="W"></XNumberAnimation>
            </n-statistic>
            <n-statistic label="现金"
              ><XNumberAnimation :value="itemsValue.money" unit="W"></XNumberAnimation>
            </n-statistic>
            <n-statistic label="收益">
              <span
                :style="{
                  color: itemsValue.jl >= 0 ? 'green' : 'red',
                }"
                ><XNumberAnimation :value="itemsValue.jl" unit="W"></XNumberAnimation
              ></span>
              <template #suffix>
                <span
                  :style="{
                    color: itemsValue.jl >= 0 ? 'green' : 'red',
                  }"
                  >/<XNumberAnimation :value="itemsValue.jlRMB" unit="R"></XNumberAnimation
                ></span>
              </template>
            </n-statistic>
          </n-space>
        </n-card>
      </n-space>
    </n-card>
    <n-card class="mt-4">
      <div class="flex flex-row gap-4 items-stretch pane">
        <GameItemsPane />
        <GameRecord style="width: 500px"></GameRecord>
      </div>
    </n-card>
    <SettingDrawer v-model:show="showSettingDrawer"></SettingDrawer>
    <ModalReport v-model:show="showModalReport"></ModalReport>
  </div>
</template>
<script setup lang="ts">
  import { SettingOutlined } from '@vicons/antd';
  import GameItemsPane from './components/GameItemsPane.vue';
  import GameRecord from './components/GameRecord.vue';
  import { useInfoStore } from '@/store/modules/jizhang/info';
  import { computed, ref, watch } from 'vue';
  import XNumberAnimation from '@/components/XNumberAnimation.vue';
  import SettingDrawer from './components/SettingDrawer.vue';
  import ModalReport from './components/ModalReport.vue';

  const infoStore = useInfoStore();
  const timer = infoStore.timer;
  const consume = computed(() => infoStore.consume);
  const itemsValue = computed(() => infoStore.itemsValue);

  function onContextmenu(e: MouseEvent) {
    // e.preventDefault()
  }

  function onClickTimer() {
    if (timer.state === 'pause') {
      timer.play();
    } else {
      timer.pause();
    }
  }

  const showSettingDrawer = ref(false);
  function onClickSetting() {
    showSettingDrawer.value = true;
  }

  const showModalReport = ref(false);
  function onClickShowModalReport() {
    showModalReport.value = true;
  }
</script>
<style lang="less" scoped>
  .pane {
    max-width: 1050px;
    // min-width: 800px;
    margin: 0 auto;
  }
</style>
