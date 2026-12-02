<template>
  <div class="app-author flex-box-col">
    <span class="author-name">
      <slot name="name" />
    </span>
    <span class="description">
      <slot name="position" />
    </span>
  </div>
</template>
<style scoped>
.app-author {
  align-items: flex-start;
}
.author-name {
  font-size: 18px;
}
</style>
