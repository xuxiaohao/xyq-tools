import { ref, computed, watch, watchEffect, reactive } from 'vue';
import { defineStore } from 'pinia';
import { Timer } from './Timer.class';
import { useSettingStore } from './setting';
import { useRecordStore } from './record';
import { isEqual } from 'lodash';

export const useInfoStore = defineStore(
  'info',
  () => {
    const settingStore = useSettingStore();
    const recordStore = useRecordStore();
    const timer = reactive(new Timer(0)); // 计时器
    const onlineTime = ref('');

    // 消耗点卡/价值
    const consume = ref({
      points: 0,
      prices: 0,
    });

    // 价值
    const itemsValue = ref({
      ml: 0, // 物品价值
      money: 0, //现金
      jl: 0, // 扣除点卡后剩余价值
      jlRMB: 0, // 换算比例后价值
    });

    const _dkbl = computed(() => 3000 / settingStore.setting.dkbl);
    const _zxhs = computed(() => settingStore.setting.zxhs);

    timer.on('change', (time: number) => {
      const setting = settingStore.setting;
      const minutes = time / 1000 / 60;
      onlineTime.value = timer.toString();
      consume.value.points = Math.floor(minutes / 10) * _zxhs.value;
      consume.value.prices = Math.floor((consume.value.points * setting.dkbl) / 10000);
    });

    watch(
      () => [_dkbl.value, _zxhs.value],
      (val, oldVal) => {
        if (isEqual(val, oldVal)) {
          return;
        }
        // todo
        timer.emit('change', timer.time);
      },
      {
        immediate: true,
      }
    );

    const recordData = computed(() => recordStore.recordData);
    const _scale = computed(() => 3000 / settingStore.setting.cbgjj);

    watchEffect(() => {
      const ml = recordData.value.reduce((c, v) => {
        return c + v.total;
      }, 0);
      const jl = ml + recordStore.money - consume.value.prices;
      const jlRMB = Math.floor(jl / _scale.value);

      itemsValue.value = {
        ml, // 物品价值
        money: recordStore.money, //现金
        jl, // 扣除点卡后剩余价值
        jlRMB, // 换算比例后价值
      };
    });

    function reset() {
      // 消耗点卡/价值
      consume.value = {
        points: 0,
        prices: 0,
      };

      // 价值
      itemsValue.value = {
        ml: 0, // 物品价值
        money: 0, //现金
        jl: 0, // 扣除点卡后剩余价值
        jlRMB: 0, // 换算比例后价值
      };

      timer.reset();
    }

    return {
      timer, // !自动转成响应式对象了，里面数据的变化会直接反映到页面上
      onlineTime,
      consume,
      itemsValue,
      reset,
    };
  },
  {
    // persist: true
  }
);
