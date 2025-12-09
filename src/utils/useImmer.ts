import { shallowRef } from 'vue';
import { produce } from 'immer';

export function useImmer<T = any>(baseState: T) {
  const state = shallowRef<T>(baseState);
  const update = (updater: (value: T) => void) => {
    state.value = produce(state.value, updater);
  };

  return [state, update] as const;
}
