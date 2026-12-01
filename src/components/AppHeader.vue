<script setup lang="ts"></script>
<template>
  <header class="app-header">
    <div class="app-header-container">
      <RouterLink to="/">
        <img src="../assets/Logo.svg" alt="logo" />
      </RouterLink>
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  padding: 20px 40px;
}
.app-header-container {
  display: flex;
  gap: 96px;
}
</style>
