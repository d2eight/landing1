<script setup lang="ts">
import AppLearnMore from './AppLearnMore.vue';
</script>
<template>
  <div class="tab-item flex-box-between">
    <img src="../assets/homeTabImage.png" />
    <div class="flex-box-col-between tab-item-center">
      <span class="uppercase-title">
        <slot />
      </span>
      <AppLearnMore>
        Executives believe innovation is critical to staying.
      </AppLearnMore>
    </div>
    <div class="tab-item-right flex-box-col-between">
      <div class="num-block">
        <span class="number-title">68%</span>
        <span class="description">Leading Through Innovation</span>
      </div>
      <div class="default-card flex-box-col">
        <span class="small-title">Business Strategy</span>
        <p class="description">
          Implement advanced technologies, such as AI, IoT, and blockchain, to
          modernize business.
        </p>
      </div>
    </div>
  </div>
</template>
<style scoped>
.tab-item-right {
  max-width: 380px;
  justify-content: space-between;
  align-items: flex-start;
}

.tab-item-center {
  padding: 72px 0 200px 0;
}

.tab-item-center .learn-more {
  padding-left: 90px;
}

.tab-item-right {
  padding: 60px 0 40px 0;
}

.tab-item-right .num-block {
  max-width: 140px;
}

.tab-item-right .default-card {
  align-items: flex-start;
  gap: 25px;
}

.tab-item img {
  border-radius: 30px;
}

.uppercase-title {
  max-width: 280px;
}
</style>
