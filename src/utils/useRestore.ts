import localforage from 'localforage';
import { isEqual, merge } from 'lodash';
import { onMounted, watch } from 'vue';

export interface IOptions {
  name: string;
  silent: boolean; // 是否静默还原
  onRestore: (data) => void;
  watch: () => void;
  content: string;
}

export function useRestore(_options: {
  [k in keyof IOptions]?: IOptions[k];
}) {
  const options: IOptions = merge(
    {
      name: '',
      silent: false,
      content: '是否恢复上次关闭后的数据？',
      watch() {},
      onRestore() {},
    },
    _options
  );

  watch(options.watch, (value) => {
    if (value) {
      setRestore(value);
    } else {
      clearRestore();
    }
  });

  onMounted(async () => {
    const cache = await localforage.getItem(options.name);
    if (cache) {
      if (!options.silent) {
        await new Promise((resolve, reject) => {
          window.$dialog.info({
            title: '还原',
            content: options.content,
            positiveText: '是',
            negativeText: '否',
            maskClosable: false,
            onPositiveClick: () => {
              resolve(true);
            },
            onNegativeClick: () => {
              reject(false);
              clearRestore();
            },
          });
        });
      }

      // 还原
      options.onRestore(cache);
    }
  });

  function setRestore<T = any>(data: T) {
    return localforage.setItem<T>(options.name, data);
  }

  function clearRestore() {
    return localforage.removeItem(options.name);
  }

  return {
    clearRestore,
  };
}
