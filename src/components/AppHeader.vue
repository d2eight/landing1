<script setup lang="ts">
import { useRoute } from 'vue-router';
import { ChevronRight } from '@lucide/vue';

interface NavItem {
  label: string;
  to: string;
}
const props = withDefaults(
  defineProps<{
    items?: NavItem[];
  }>(),
  {
    items: () => [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Features', to: '/#page' },
      { label: 'Services', to: '/#service' },
    ],
  }
);

const route = useRoute();
</script>
<template>
  <header class="app-header">
    <div class="content-wrapper">
      <div class="app-header-container blurred-default flex-box-default">
        <RouterLink to="/" class="flex-box-default">
          <img src="../assets/Logo.svg" alt="logo" />
        </RouterLink>
        <nav>
          <ul class="flex-box-default">
            <li
              v-for="(item, index) in props.items"
              :key="index"
              class="flex-box-default"
            >
              <RouterLink
                :to="item.to"
                :class="route.fullPath === item.to ? 'active' : ''"
              >
                {{ item.label }}
              </RouterLink>
              <ChevronRight
                v-if="index < props.items.length - 1"
                class="nav-separator"
                :size="16"
              />
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: fixed;
  top: 30px;
  left: 0;
  right: 0;
  z-index: 100;
}
.app-header-container {
  gap: 70px;
  padding: 15px 30px;
  border-radius: 20px;
}
nav ul {
  gap: 35px;
}
nav li {
  gap: 35px;
}
nav a {
  color: #ffffffb2;
}
nav a.active {
  color: #ffffff;
}
.nav-separator {
  color: #ffffffb2;
}
@media (max-width: 768px) {
  .app-header {
    top: 15px;
  }
  .app-header-container {
    flex-wrap: wrap;
    gap: 15px 30px;
    padding: 15px 20px;
  }
  nav ul,
  nav li {
    gap: 20px;
  }
  .nav-separator {
    display: none;
  }
}
</style>
