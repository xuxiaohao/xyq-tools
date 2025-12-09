<template>
  <div class="tab-content">
    <slot></slot>
  </div>
</template>
<style lang="less" scoped>
  .tab-content {
    max-width: 960px;
    background: url(@/assets/images/areabg.webp) repeat -100px;
    margin: 1px 15px 0 0;
    color: #fff;
    padding: 12px 24px;
    overflow: hidden;
  }
</style>
