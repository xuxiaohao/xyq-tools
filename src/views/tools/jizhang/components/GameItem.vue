<template>
  <n-popover
    placement="bottom-end"
    :delay="value.children?.length ? 300 : 1500"
    :animated="false"
    :show-arrow="false"
  >
    <template #trigger>
      <div class="game-item" @click="onClick" @contextmenu="onContextmenu">
        <NImage
          style="width: 100%; height: 100%"
          :src="src"
          object-fit="fill"
          preview-disabled
          :on-error="onError"
        ></NImage>
        <div class="title" v-if="showTitle">{{ value.name }}</div>
      </div>
    </template>
    <NCard>
      <NFlex class="detail">
        <NImage
          style="width: 120px; height: 120px"
          :src="src"
          object-fit="fill"
          preview-disabled
          :on-error="onError"
        ></NImage>
        <div class="flex-1">
          <h3 class="detail-name">{{ value.name }}</h3>
          <div>
            <template v-if="!value.children?.length">
              <span>单价:</span>
              {{ value.price }}W
            </template>
            <NSpace v-else>
              <NTooltip v-for="(tag, $index) in value.children" :key="tag.name" :delay="1000">
                <template #trigger>
                  <NTag
                    :type="getTagType($index)"
                    :bordered="false"
                    @click="
                      () => {
                        onClickTag(tag);
                      }
                    "
                    >{{ tag.name }}</NTag
                  >
                </template>
                {{ tag.price }}W
              </NTooltip>
            </NSpace>
          </div>
        </div>
      </NFlex>
    </NCard>
  </n-popover>
</template>
<script setup lang="ts">
  import { useRecordStore } from '@/store/modules/jizhang/record';
  import { computed, ref } from 'vue';
  import srcHolder from '@/assets/images/holder.png';

  const props = defineProps({
    value: {
      type: Object as PropType<IGameItem>,
      required: true,
    },
  });

  const recordStore = useRecordStore();

  const src = ref(props.value?.src || srcHolder);
  const showTitle = computed(() => src.value === srcHolder);

  function onClick() {
    recordStore.addRecord(props.value);
  }

  // 右键减少物品数量
  function onContextmenu(e: MouseEvent) {
    e.preventDefault();
    recordStore.remove(props.value);
  }

  function onError() {
    src.value = srcHolder;
  }

  function onClickTag(tag: IGameSubItem) {
    recordStore.addRecord(props.value, tag);
  }

  function getTagType(index: number): any {
    return ['success', 'warning', 'error', 'info'][index % 5];
  }
</script>

<style lang="less" scoped>
  .game-item {
    position: relative;
    width: 80px;
    height: 80px;
    background: #b8b0d8;
    box-shadow: 0 0 0 2px #373673;
    user-select: none;
    cursor: pointer;
    &:hover {
      // border-color
      z-index: 1;
      // box-shadow: 0 0 0 4px #ffffff;

      animation: flash 0.2s infinite;
    }

    @keyframes flash {
      0% {
        box-shadow: 0 0 0 4px #fff;
      }
      50% {
        box-shadow: 0 0 0 4px #fff;
      }
      51% {
        box-shadow: 0 0 0 4px #ff0;
      }
      100% {
        box-shadow: 0 0 0 4px #ff0;
      }
    }

    :deep(.n-image) {
      width: 100%;
      height: 100%;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .title {
      position: absolute;
      top: 50%;
      width: 100%;
      color: red;
      text-align: center;
    }
  }
  .detail {
    width: 360px;
    .detail-name {
      color: #ff0;
      font-size: 20px;
      margin-bottom: 10px;
    }
    :deep(.n-tag) {
      cursor: pointer;
      user-select: none;
    }
  }
</style>
