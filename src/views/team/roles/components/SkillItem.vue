<template>
  <div class="skill-item">
    <n-popover
      :animated="false"
      :show-arrow="false"
      placement="right"
      class="popover-item"
      :duration="0"
    >
      <template #trigger>
        <img :src="src" alt="" />
      </template>
      <div class="flex skill-detail">
        <img :src="src" alt="" />
        <div class="skill-text flex-1">
          <p class="name">{{ $props.value?.name }}</p>
          <p v-html="parse_style_info($props.value?.desc)"> </p>
        </div>
      </div>
    </n-popover>
    <p>{{ $props.value?.grade }}</p>
    <h5 v-if="$props.showTitle">{{ $props.value?.name }}</h5>
  </div>
</template>
<script setup lang="ts">
  import { computed } from 'vue';
  import { SKILL_TYPE_ENUM, SkillItem, getSkillImage } from '../useSkillConfig';
  import { parse_style_info } from '@/utils/template';

  const props = defineProps({
    type: {
      type: Number as PropType<SKILL_TYPE_ENUM>,
      default: SKILL_TYPE_ENUM.school,
    },
    showTitle: {
      type: Boolean,
      default: true,
    },
    value: {
      type: Object as PropType<SkillItem>,
    },
  });

  // console.log(
  //   compile_skill({
  //     name: '混元神功',
  //     desc: '黑白混成，阴阳轮转，乃为混元，大道之始也；混元神功正是由此意境演化而来，非同凡响。#r学习效果：提高角色的伤害#r（临时符技能）',
  //     type_desc: '',
  //     cifu: '',
  //     icon: 'https://cbg-xyq.res.netease.com/images/role_skills/0110.gif',
  //     isSkill: true,
  //   })
  // );

  const src = computed(() => {
    const icon = props.value?.icon;
    if (!icon) {
      return getSkillImage(props.type, props.value?.id as string);
    }
    return icon;
  });
</script>
<style lang="less" scoped>
  .skill-item {
    width: 65px;
    vertical-align: top;
    padding-bottom: 9px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: url(@/assets/images/skills/icobg.png) no-repeat top center;
    img {
      cursor: pointer;
      width: 40px;
      height: 40px;
      aspect-ratio: auto 40/40;
    }
    p {
      margin-top: 3px;
    }
    h5 {
      color: #fc0;
    }
  }
  .skill-detail {
    width: 360px;
    background: rgba(0, 0, 0, 0.7);
    padding: 12px;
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
