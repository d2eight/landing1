<script setup lang="ts"></script>
<template>
  <div class="tab-item-nav">
    <span class="tab-item-nav-label">
      <slot />
    </span>
  </div>
</template>
<style scoped>
.tab-item-nav {
  width: 60px;
  height: 60px;
  background: #ffffff1a;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
