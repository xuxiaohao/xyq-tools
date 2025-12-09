<template>
  <n-card class="pane flex-1">
    <n-flex class="money-pane">
      <span class="flex-1"></span>
      <span>现金</span>
      <NInputNumber class="money-input" v-model:value="recordStore.money"></NInputNumber>
      <n-tooltip v-if="false">
        <template #trigger>
          <n-button quaternary class="setting-btn">
            <template #icon> <SettingOutlined></SettingOutlined> </template
          ></n-button>
        </template>
        编辑物品
      </n-tooltip>
    </n-flex>
    <GameItems></GameItems>
    <template #footer>
      <NAlert type="info" bordered> 鼠标左键数量 +1 , 右键数量 -1 </NAlert>
    </template>
  </n-card>
</template>
<script setup lang="ts">
  import { SettingOutlined } from '@vicons/antd';
  import GameItems from './GameItems.vue';
  import { useRecordStore } from '@/store/modules/jizhang/record';

  const recordStore = useRecordStore();
</script>
<style lang="less" scoped>
  .pane {
    position: relative;
    :deep(.n-tab-pane) {
      padding: 8px;
    }
    .money-pane {
      // position: absolute;
      margin-bottom: 20px;
      right: 80px;
      z-index: 999;
      align-items: center;
    }
    .money-input {
      width: 160px;
    }
  }
</style>
