<template>
  <div class="equip-item">
    <n-popover
      :animated="false"
      :show-arrow="false"
      placement="right"
      class="popover-item"
      :duration="100"
    >
      <template #trigger>
        <img v-show="equipDetail" :src="equipDetail?.src" alt="" />
      </template>
      <div v-if="equipDetail" class="flex equip1-detail">
        <!-- <img :src="src" alt="" /> -->
        <div class="equip-text flex-1">
          <p class="name">{{ equipDetail.name }}</p>
          <p v-html="equipDetail.desc"></p>
        </div>
      </div>
    </n-popover>
    <slot></slot>
  </div>
</template>
<script setup lang="ts">
  import { toRef } from 'vue';
  import { EQUIP_TYPE_ENUM, useEquipItem } from '../useEquip';

  const props = defineProps({
    type: {
      type: Number,
      default: EQUIP_TYPE_ENUM.role,
    },
    value: {
      type: String as PropType<string>,
      default: '',
    },
  });
  const { equipDetail } = useEquipItem(toRef(props, 'value'));
</script>
<style lang="less" scoped>
  .equip-item {
    // border: 1px solid #9ea0bf;
    box-shadow: 0 0 0 1px #9ea0bf;
    width: 50px;
    height: 50px;
    font-size: 12px;
    background: url(@/assets/images/skills/icobg.png) no-repeat center center;
    background-color: #002420;
    img {
      cursor: pointer;
      width: 50px;
      height: 50px;
      aspect-ratio: auto 50/50;
    }
  }
  .equip1-detail {
    width: 300px;
    background: #184a5e;
    padding: 18px;
    font-size: 14px;
    line-height: 22px;

    color: #ff0;
    img {
      width: 40px;
      height: 40px;
      margin-right: 16px;
      aspect-ratio: auto 40/40;
    }
    .name {
      font-size: 18px;
      color: #ff0;
      margin-bottom: 8px;
    }
  }
</style>
