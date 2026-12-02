<template>
  <button class="app-button">
    <slot />
  </button>
</template>

<style scoped>
.app-button {
  cursor: pointer;
  padding: 18px 27px;
  font-size: 16px;
  color: #ffffff;
  background: #142c37;
  border-radius: 10px;
  border: none;
}
</style>
