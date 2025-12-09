<template>
  <div class="game-items">
    <GameItem v-for="item in list" :key="item.name" :value="item" v-bind="$attrs"></GameItem>
  </div>
</template>
<script setup lang="ts">
  import { computed } from 'vue';
  import GameItem from './GameItem.vue';
  import { useSettingStore } from '@/store/modules/jizhang/setting';

  const settingStore = useSettingStore();
  const list = computed(() => settingStore.gameItems);
</script>

<style lang="less" scoped>
  .game-items {
    display: flex;
    position: relative;
    flex-wrap: wrap;
    // grid-template-columns: repeat(6, 1fr);
    // grid-gap: 2px;
  }
</style>
