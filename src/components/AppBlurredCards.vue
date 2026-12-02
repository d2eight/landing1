<script setup lang="ts">
interface Item {
  title: string;
  description: string;
}
const props = withDefaults(
  defineProps<{
    items?: Item[];
  }>(),
  {
    items: () => [
      {
        title: '85%',
        description: 'Driving Digital Success',
      },
      {
        title: '23%',
        description: 'Empowering Growth',
      },
    ],
  }
);
</script>

<template>
  <ul class="app-blurred-card blurred-default flex-box-default">
    <li v-for="(item, index) in props.items" :key="index" class="num-block">
      <span class="number-title">{{ item.title }}</span>
      <span class="description">{{ item.description }}</span>
    </li>
  </ul>
</template>

<style scoped>
.app-blurred-card {
  width: fit-content;
  padding: 50px 55px;
  border-radius: 30px;
}
@media (max-width: 576px) {
  .app-blurred-card {
    width: auto;
    gap: 30px;
    padding: 30px;
  }
}
</style>
