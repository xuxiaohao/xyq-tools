<template>
  <div class="keju-result">
    <div v-for="item in resultLimit" :key="item.q" class="item">
      <span class="type">[{{ item.type }}]</span>
      <span v-html="item.q"></span>
      <em>{{ item.a }}</em>
    </div>
    <n-alert v-if="result.length > 20" type="info" :show-icon="false" style="margin-top: 20px">
      共有{{ result.length }} 条数据,显示前20条
    </n-alert>
    <n-alert v-if="result.length === 0">
      {{ keyword ? '没有找到相关的题目' : '请输入关键词或拼音/首字母' }}
    </n-alert>
  </div>
</template>
<script setup lang="ts">
  import { ref, watchEffect, PropType, computed } from 'vue';
  import { QuestionType, ResultItem, resolveQ } from '../resolve';
  import { debounce } from 'lodash';

  const props = defineProps({
    keyword: {
      type: String,
      default: '',
    },
    type: {
      type: String as any as PropType<QuestionType>,
      default: '',
    },
  });

  const result = ref<ResultItem[]>([]);
  const resultLimit = computed(() => {
    // 超过20条,取前20条
    if (result.value.length > 20) {
      return result.value.slice(0, 20);
    } else {
      return result.value;
    }
  });

  const db_resolveQ = debounce((k, t) => {
    result.value = resolveQ(props.keyword, props.type);
  }, 100);

  watchEffect(() => {
    if (props.keyword !== '' && props.keyword.length > 1) {
      db_resolveQ(props.keyword, props.type);
    } else {
      result.value = [];
    }
  });
</script>
<style lang="less" scoped>
  .keju-result {
    ::v-deep(b) {
      color: red;
    }
    ::v-deep(em) {
      color: #2d8cf0;
      padding-left: 10px;
      font-weight: 400;
      font-style: normal;
    }
    .type {
      font-weight: bold;
      margin-right: 8px;
    }
    .item {
      padding: 4px;
      cursor: pointer;
      &:hover {
        background: #2d8cf0;
        ::v-deep(em) {
          color: red;
        }
      }
    }
  }
</style>
