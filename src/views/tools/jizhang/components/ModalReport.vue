<script setup lang="ts">
  import { NModal, NCard, NForm, NFormItem, NButton } from 'naive-ui';
  import { computed, unref } from 'vue';
  import * as api from '@/api/jizhang';
  import { useInfoStore } from '@/store/modules/jizhang/info';
  import { useSettingStore } from '@/store/modules/jizhang/setting';
  import { useRecordStore } from '@/store/modules/jizhang/record';

  const infoStore = useInfoStore();
  const settingStore = useSettingStore();
  const recordStore = useRecordStore();

  const setting = computed(() => settingStore.setting);
  const itemsValue = computed(() => infoStore.itemsValue);
  const consume = computed(() => infoStore.consume);

  const show = defineModel<boolean>('show');

  // 结束搬砖
  function onClickEnd() {
    // 保存搬砖记录
    api
      .addRecord({
        setting: unref(setting),
        itemsValue: unref(itemsValue),
        consume: unref(consume),
        time: infoStore.timer.toString(),
      })
      .then(() => {
        // 重置信息
        infoStore.reset();
        recordStore.reset();

        show.value = false;
      });
  }
</script>

<template>
  <NModal
    v-model:show="show"
    preset="card"
    style="width: 600px; height: 60vh"
    title="搬砖报告"
    :bordered="false"
    size="huge"
    role="dialog"
    aria-modal="true"
    :mask-closable="false"
  >
    <NForm label-placement="left" label-width="120">
      <NFormItem label="搬砖时长">
        {{ infoStore.timer }}
      </NFormItem>
      <NFormItem label="在线号数"> {{ setting.zxhs }}个 </NFormItem>
      <NFormItem label="物品收益"> {{ itemsValue.ml }}W </NFormItem>
      <NFormItem label="现金收益">{{ itemsValue.money }}W</NFormItem>
      <NFormItem label="消耗点卡价值">
        {{ `${consume.prices}W / ${consume.points}点` }}

        <template #feedback> 按照点卡比例 {{ setting.dkbl }} 计算 </template>
      </NFormItem>
      <NFormItem label="最终收益">
        {{ `${itemsValue.jl}W / ${itemsValue.jlRMB}R` }}
        <template #feedback>
          扣除点卡消耗后, 按照藏宝阁比例 3000W = {{ setting.cbgjj }}R 计算
        </template>
      </NFormItem>
    </NForm>
    <template #footer>
      <div class="flex justify-end">
        <n-space>
          <NButton type="info">查看历史</NButton>
          <NButton type="error" @click="onClickEnd">结束本次搬砖</NButton>
        </n-space>
      </div>
    </template>
  </NModal>
</template>
