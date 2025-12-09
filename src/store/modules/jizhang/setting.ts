import { ref, computed, watch } from 'vue';
import { defineStore } from 'pinia';
import { gameItemsList } from './items.data';

interface IConfig {
  dkbl: number; // 点卡比例
  cbgjj: number; // 藏宝阁金价
  zxhs: number; // 在线号数
  gameItemsList: IGameItem[];
}

const defaultConfig: IConfig = {
  dkbl: 13500,
  cbgjj: 240,
  zxhs: 5,
  gameItemsList,
};

export const useSettingStore = defineStore(
  'setting',
  () => {
    const setting = ref<IConfig>(defaultConfig);
    const gameItems = computed(() => setting.value.gameItemsList);

    // 编辑物品
    function updateGameItems(items: IGameItem[]) {
      updateSetting('gameItemsList', items);
    }

    // 更新设置
    function updateSetting(key: keyof IConfig, value: any) {
      setting.value[key] = value;
    }

    watch(
      () => JSON.stringify(setting.value),
      (v) => {
        // todo 缓存设置
      }
    );

    return {
      setting,
      updateSetting,
      gameItems,
      updateGameItems,
    };
  },
  {
    persist: true,
  }
);
