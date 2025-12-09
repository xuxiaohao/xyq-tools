<template>
  <div class="n-loading-bar-container" style="position: absolute"
    ><div
      class="n-loading-bar n-loading-bar--starting"
      :class="'n-loading-bar--' + state"
      style="--n-height: 4px; --n-color-loading: #63e2b7; --n-color-error: red"
      :style="{
        'max-width': width,
      }"
    ></div
  ></div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';

  const width = ref('0');
  const state = ref('starting');

  defineExpose({
    start() {
      state.value = 'starting';
      width.value = '0';
      setTimeout(() => {
        width.value = '80%';
      }, 100);
    },
    finish() {
      state.value = 'finishing';
      width.value = '100%';
    },
    error() {
      state.value = 'error';
      width.value = '100%';
    },
  });
</script>
