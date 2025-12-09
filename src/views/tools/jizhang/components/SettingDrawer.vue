<script setup lang="ts">
  import {
    NDrawer,
    NDrawerContent,
    NCard,
    NForm,
    NFormItem,
    NSelect,
    NInputNumber,
  } from 'naive-ui';
  import { useSettingStore } from '@/store/modules/jizhang/setting';
  import { computed, ref } from 'vue';
  import XEditor from '@/components/Editor/XEditor.vue';

  const settingStore = useSettingStore();
  const model = defineModel<boolean>('show');

  const options = new Array(20).fill(1).map((_v, i) => {
    i = i + 1;
    return {
      label: i + '个号',
      value: i,
    };
  });
  const setting = computed(() => settingStore.setting);

  const gameItemsList = computed(() => {
    return JSON.stringify(settingStore.setting.gameItemsList, null, 2);
  });

  function onChange(data) {
    try {
      data = JSON.parse(data);
      settingStore.updateGameItems(data);
    } catch (e) {}
  }
</script>
<template>
  <NDrawer v-model:show="model" placement="right" width="40vw">
    <NDrawerContent closable>
      <template #header> 设置 </template>
      <NCard>
        <NForm class="form">
          <NFormItem label="在线号数">
            <NSelect style="width: 160px" v-model:value="setting.zxhs" :options="options"></NSelect>
          </NFormItem>
          <NFormItem label="点卡比例">
            <div class="description">输入点卡价格,秦府后院点卡交易员查看,如13500</div>
            <NInputNumber v-model:value="setting.dkbl"></NInputNumber>
          </NFormItem>
          <NFormItem label="藏宝阁金价">
            <div class="description">输入藏宝阁3000W比例, 如3000W=240R, 直接输入240</div>
            <NInputNumber v-model:value="setting.cbgjj"></NInputNumber>
          </NFormItem>

          <NFormItem label="物品">
            <XEditor v-model="gameItemsList" @onChange="onChange"></XEditor>
          </NFormItem>
        </NForm>
      </NCard>
    </NDrawerContent>
  </NDrawer>
</template>
<style lang="less" scoped>
  .description {
    padding: 0;
    margin-top: 0;
    margin-bottom: 2px;
    font-size: 12px;
    line-height: 20px;
    color: #999;
    text-align: left;
    width: 100%;
    -ms-flex-negative: 0;
    flex-shrink: 0;
  }
  .form {
    :deep(.n-form-item-blank) {
      flex-wrap: wrap;
    }
  }
</style>
