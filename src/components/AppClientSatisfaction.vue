<script setup lang="ts">
const { circlesAmount = 4 } = defineProps<{
  circlesAmount?: number;
}>();
</script>
<template>
  <div class="app-client-satisfaction">
    <div class="app-client-satisfaction-top">
      <ul class="app-circle-list">
        <li
          v-for="(_, index) in new Array(circlesAmount).fill(null)"
          :key="index"
          class="app-circle-item"
        >
          <div class="app-circle" />
        </li>
      </ul>
      <span>12+</span>
    </div>
    <div class="app-client-satisfaction-bottom">
      <span class="description">Client Satisfaction</span>
    </div>
  </div>
</template>

<style scoped>
.app-client-satisfaction-top {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 20px;
}
.app-client-satisfaction-top span {
  font-size: 32px;
}
.app-circle-list {
  display: flex;
  align-items: center;
}
.app-circle-item:not(:first-child) {
  margin-left: -15px;
}
.app-circle {
  width: 48px;
  height: 48px;
  border-radius: 100px;
  background: #c4c4c4;
  border: 3px solid #6a7456;
}
</style>
