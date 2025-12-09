<script setup lang="ts">
  import { NNumberAnimation } from 'naive-ui';
  import { ref, watch, type PropType } from 'vue';
  const props = defineProps({
    value: {
      type: Number as PropType<number>,
      default: 0,
    },
    unit: {
      type: String as PropType<string>,
    },
  });

  const from = ref(0);
  const to = ref(props.value);

  watch(
    () => props.value,
    (val, oldVal) => {
      from.value = oldVal;
      to.value = val;
    }
  );
</script>
<template>
  <div class="x-number-animation">
    <NNumberAnimation :from="from" :to="to"></NNumberAnimation>{{ props.unit }}
  </div>
</template>
<style lang="less" scoped>
  .x-number-animation {
    display: inline-block;
  }
</style>
