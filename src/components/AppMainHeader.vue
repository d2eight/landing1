<script setup lang="ts">
const {
  title = 'Gorem ipsum dolor sit amet, consectetur',
  description = 'It focuses on delivering cutting-edge solutions that drive efficiency, foster growth, and enhance.',
} = defineProps<{
  title?: string;
  description?: string;
}>();
</script>
<template>
  <div class="app-main-header flex-box-between">
    <h1 class="title">
      {{ title }}
    </h1>
    <p class="description">
      {{ description }}
    </p>
  </div>
</template>
<style scoped>
.flex-box-between {
  align-items: flex-end;
}
.title {
  max-width: 960px;
}
.description {
  max-width: 370px;
}
</style>
