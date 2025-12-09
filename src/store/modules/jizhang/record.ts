import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { uniqueId } from 'lodash';

export const useRecordStore = defineStore(
  'record',
  () => {
    const recordData = ref<IGameItemRow[]>([]);
    const selectedRowId = ref('');
    const money = ref(0); //现金

    function setMoney(val: number) {
      money.value = val;
    }

    function addRecord(item: IGameItem, tag?: IGameSubItem) {
      // 判断ID是否已存在
      let row: IGameItemRow | undefined = recordData.value.find((v) => v.itemId === item.id);
      if (item.type === 'fixed') {
        // 固定物品
        if (row) {
          row.count++;
          row.total = row.count * row.price;
          row.items.push({
            pid: row.id,
            id: uniqueId('tb_sub_' + Date.now()),
            source: '日常',
            price: row.price,
            name: row.name,
            createTime: new Date(),
          });
        } else {
          const pid = uniqueId('tb_' + Date.now());
          row = {
            id: pid,
            type: item.type,
            itemId: item.id,
            name: item.name,
            total: item.price || 0,
            price: item.price || 0,
            count: 1,
            items: [
              {
                pid,
                id: uniqueId('tb_sub_' + Date.now()),
                price: item.price,
                name: item.name,
                source: '日常',
                createTime: new Date(),
              },
            ],
          };
          recordData.value.push(row);
        }
      } else {
        // 浮动物品
        tag = tag || (item.children && item.children[0]) || { name: 'null', price: 0 };
        if (row) {
          row.count++;
          row.total = row.total + tag.price;
          row.items.push({
            ...tag,
            pid: row.id,
            id: uniqueId('tb_sub_' + Date.now()),
            source: '日常',
            createTime: new Date(),
          });
        } else {
          const pid = uniqueId('tb_' + Date.now());
          row = {
            id: pid,
            type: item.type,
            itemId: item.id,
            name: item.name,
            total: tag.price || 0,
            price: 0,
            count: 1,
            items: [
              {
                ...tag,
                pid,
                id: uniqueId('tb_sub_' + Date.now()),
                source: '日常',
                createTime: new Date(),
              },
            ],
          };
          recordData.value.push(row);
        }
      }
      updateSelectedRowId(row.id); // 激活选中项
    }

    function remove(item: IGameItem) {
      const row: IGameItemRow | undefined = recordData.value.find((v) => v.itemId === item.id);
      if (row) {
        if (row.count === 1) {
          // 删除
          deleteRecord(row.id);
        } else {
          row.count--;
          if (item.type === 'dynamic') {
            row.total = row.total - (row.items[row.count].price || 0);
          } else {
            row.total = row.total - row.price;
          }
          row.items.length = row.count;
          updateSelectedRowId(row.id); // 激活选中项
        }
      }
    }

    function deleteRecord(rowId: string, subId?: string): boolean {
      const index = recordData.value.findIndex((v) => v.id === rowId);
      if (index > -1) {
        if (subId) {
          const row = recordData.value[index];
          const subIndex = row.items.findIndex((v) => v.id === subId);
          if (subIndex > -1) {
            const subItem = row.items[subIndex];
            // 重新计算
            row.count--;
            if (row.type === 'dynamic') {
              row.total = row.total - (subItem.price || 0);
            } else {
              row.total = row.total - row.price;
            }

            row.items.splice(subIndex, 1);
            if (row.items.length === 0) {
              // 空了,删除父节点
              recordData.value.splice(index, 1);
            }
            return true;
          }
          return false;
        }
        recordData.value.splice(index, 1);
        return true;
      }
      return false;
    }

    function updateSelectedRowId(id: string) {
      selectedRowId.value = id;
    }

    function reset() {
      recordData.value = [];
      selectedRowId.value = '';
      money.value = 0;
    }

    return {
      recordData,
      money,
      setMoney,
      addRecord,
      remove,
      deleteRecord,
      selectedRowId,
      updateSelectedRowId,
      reset,
    };
  },
  {
    persist: true,
  }
);
