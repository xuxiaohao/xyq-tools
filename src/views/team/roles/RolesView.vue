<template>
  <div class="roles">
    <n-card>
      <n-tabs v-model:value="role" type="card" :addable="addable" :closable="closable">
        <n-tab-pane name="id1">
          <EquipDetail :data="data"></EquipDetail>
        </n-tab-pane>
      </n-tabs>
    </n-card>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import EquipDetail from './EquipDetail.vue';

  const role = ref('id1');
  const addable = ref(true);
  const closable = ref(true);
  const data = {};
</script>
