import { onUnmounted } from 'vue';

/**
 * 页面获取焦点时事件.
 * 不使用visibilityChange是因为只有隐藏显示时生效, 单纯的页面激活时不生效
 *
 * @export
 * @param {*} callback
 */
export function useWindowFocus(callback) {
  function handler(e) {
    callback(e);
  }
  window.addEventListener('focus', handler);

  onUnmounted(() => {
    window.removeEventListener('focus', handler);
  });
}
