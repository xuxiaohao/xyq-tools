export default class Dict extends Map {
  private _items: any;
  private options: Item[] = [];
  constructor(items: any) {
    super();
    this._items = items;

    for (let key in items) {
      this.options.push({
        label: items[key],
        value: key,
      });
      this.set(key, items[key]);
    }
  }

  getItem(key?: any) {
    if (!key) {
      return this.getOptionItems();
    }
    return this.get(key);
  }

  getOptionItems() {
    return this.options;
  }
}
