<script setup lang="ts">
import type { TabItem } from '../types.ts';
import { ref } from 'vue';

const props = defineProps<{
  items: TabItem[];
}>();

const activeItem = ref<TabItem>(props.items[0]);
</script>
<template>
  <ul>
    <li
      v-for="(item, index) in props.items"
      :key="index"
      :class="activeItem.id === item.id ? 'open' : 'closed'"
    >
      {{ item.component }}
    </li>
  </ul>
  <ul>
    <li
      v-for="(item, index) in props.items"
      :key="index"
      @click="activeItem = item"
    >
      {{ item.navItem }}
    </li>
  </ul>
</template>
<style scoped>
.open {
  display: block;
}
.closed {
  display: none;
}
</style>
