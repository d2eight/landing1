<script setup lang="ts"></script>
<template>
  <div class="learn-more flex-box-col">
    <p class="description">
      <slot />
    </p>
    <a href="#">Learn more</a>
  </div>
</template>
<style scoped>
.learn-more {
  gap: 35px;
  align-items: flex-start;
  max-width: 260px;
}
</style>
