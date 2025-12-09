<template>
  <n-card class="pane" ref="paneRef">
    <NDataTable
      ref="tableRef"
      :columns="columns"
      :scroll-x="1000"
      flex-height
      children-key="items"
      style="height: 800px"
      :single-line="false"
      :data="recordData"
      :row-props="rowProps"
      :row-key="(row: IGameItemRow) => row.id"
      :row-class-name="rowClassName"
    ></NDataTable>
  </n-card>
</template>
<script setup lang="ts">
  import { isEqual } from 'lodash';
  import { DeleteOutlined } from '@vicons/antd';
  import { useRecordStore } from '@/store/modules/jizhang/record';
  import { NTime, NInputNumber, NPopconfirm, NButton } from 'naive-ui';
  import { computed, h, ref, watch, nextTick } from 'vue';

  const recordStore = useRecordStore();

  const columns = [
    {
      tree: true,
      fixed: 'left',
      width: 40,
    },
    { title: '物品名', fixed: 'left', width: 140, key: 'name' },
    {
      title: '数量',
      key: 'count',
      width: 60,
      render(row: any) {
        if (row.pid) {
          return '1';
        }
        return h(NInputNumber, {
          value: row.count,
          min: 1,
          step: 1,
          disabled: row.type === 'dynamic',
          showButton: false,
          onUpdateValue(val: any) {
            const oldCount = row.count;

            row.count = val;
            row.total = row.count * row.price;
            if (oldCount < val) {
              // 增加
              row.items.push(
                ...new Array(val - oldCount).fill(0).map(() => ({
                  ...row.items[0],
                  createTime: new Date(),
                }))
              );
            } else if (oldCount > val) {
              // 删除
              row.items.length = val;
            }
          },
        });
      },
    },
    {
      title: '单价',
      key: 'price',
      width: 80,
      render(row: IGameItemRow) {
        return row.price || (row.type === 'dynamic' && '-');
      },
    },
    { title: '总价', key: 'total', width: 80 },
    { title: '出处', key: 'source' },
    {
      title: '录入时间',
      key: 'createTime',
      width: 150,
      render(row: any) {
        if (row.createTime) {
          return h(NTime, { time: new Date(row.createTime), format: 'MM/dd HH:mm:ss' });
        }
        return '';
      },
    },
    {
      title: '操作',
      key: 'cz',
      fixed: 'right',
      width: 64,
      render(row) {
        return h(
          NPopconfirm,
          {
            negativeText: '取消',
            positiveText: '确定',
            onPositiveClick() {
              if (row.pid) {
                //删除子项
                recordStore.deleteRecord(row.pid, row.id);
              } else {
                recordStore.deleteRecord(row.id);
              }
            },
          },
          {
            trigger() {
              return h(
                NButton,
                {
                  quaternary: true,
                  style: {
                    color: 'red',
                  },
                },
                {
                  icon() {
                    return h(DeleteOutlined);
                  },
                }
              );
            },
            default() {
              return '确认删除?';
            },
          }
        );
      },
    },
  ];

  const recordData = computed(() => recordStore.recordData);
  const selectedRowId = computed(() => recordStore.selectedRowId);
  const paneRef = ref<any>();
  const tableRef = ref<any>();

  // 让选择的物品始终在视口内
  watch(
    () => ({
      id: selectedRowId.value,
      total: recordData.value.find((v) => v.id === selectedRowId.value)?.total,
    }),
    (val, oldVal) => {
      if (isEqual(val, oldVal)) {
        return;
      }
      nextTick(() => {
        // 只有不在视图内时才需要执行
        const activeRow: HTMLElement = paneRef.value.$el.querySelector('.active');
        const scrollPane: HTMLElement = paneRef.value.$el.querySelector('.n-scrollbar-container');
        if (!activeRow) {
          return;
        }
        const rowRect = activeRow.getBoundingClientRect();
        const paneRect = scrollPane.getBoundingClientRect();
        if (rowRect.top < paneRect.top || rowRect.bottom > paneRect.bottom) {
          activeRow.scrollIntoView();
        }
      });
    }
  );

  const rowProps = (row: IGameItemRow) => ({
    onContextmenu(e: MouseEvent) {
      e.preventDefault();
    },
    onClick() {
      recordStore.updateSelectedRowId(row.id);
    },
  });
  function rowClassName(row: IGameItemRow) {
    return selectedRowId.value === row.id ? 'active' : '';
  }
</script>
<style lang="less" scoped>
  .pane {
    :deep(.n-tab-pane) {
      padding: 8px;
    }
    :deep(tr.active) {
      --n-merged-td-color: #18222c;
    }
  }
</style>
