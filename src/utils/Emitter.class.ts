export default class Emitter {
  // 使用Map来存储事件和它们的监听器
  private listeners: Map<string, Function[]> = new Map();

  // 订阅事件
  on(eventName: string, callback: Function): void {
    // 如果事件还不存在，则初始化一个空数组
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, []);
    }
    // 将回调添加到事件的监听器数组中
    this.listeners.get(eventName)!.push(callback);
  }

  // 取消订阅事件
  off(eventName: string, callback: Function): void {
    if (this.listeners.has(eventName)) {
      const callbacks = this.listeners.get(eventName)!;
      // 移除特定的回调
      const index = callbacks.indexOf(callback);
      if (index !== -1) {
        callbacks.splice(index, 1);
        // 如果监听器数组为空，则删除该事件
        if (callbacks.length === 0) {
          this.listeners.delete(eventName);
        }
      }
    }
  }

  // 触发事件，并传递数据给所有监听器
  emit(eventName: string, ...args: any[]): void {
    if (this.listeners.has(eventName)) {
      const callbacks = this.listeners.get(eventName)!;
      // 遍历所有监听器并调用它们，传递数据
      callbacks.forEach((callback) => callback(...args));
    }
  }

  // 检查是否有监听器订阅了特定事件
  hasListeners(eventName: string): boolean {
    return this.listeners.has(eventName) && this.listeners.get(eventName)!.length > 0;
  }
}
