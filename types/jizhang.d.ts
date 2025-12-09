type gameItemType = 'fixed' | 'dynamic';

interface IGameSubItem {
  name: string;
  price: number;
  [key: string]: any;
}

interface IGameItem {
  id: number;
  name: string;
  price?: number;
  src?: string;
  type: gameItemType;
  children?: IGameSubItem[];
}

interface IGameItemRowItem {
  pid: string;
  id: string;
  createTime: Date; // 创建时间
  source: string;
  name?: string;
  price?: number;
}

interface IGameItemRow {
  id: string;
  itemId: number;
  name: string;
  total: number;
  price: number;
  count: number;
  type: gameItemType;
  items: IGameItemRowItem[];
}
