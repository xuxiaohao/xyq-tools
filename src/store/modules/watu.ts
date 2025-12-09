import { defineStore } from 'pinia';
import { ref } from 'vue';

export enum StateEnum {
  'ready' = 0,
  'running' = 1,
}

export const useWatuStore = defineStore(
  'watu_store',
  () => {
    const state = ref(StateEnum.ready);
    function setState(type: StateEnum) {
      state.value = type;
    }

    const points = ref();
    function setPoints() {}

    return {
      state,
      setState,
    };
  },
  {
    // persist: true,
  }
);
