<script setup lang="ts">
import AppClientSatisfaction from './AppClientSatisfaction.vue';
import AppQuote from './AppQuote.vue';
import AppButton from './AppButton.vue';
import AppBlurredCards from './AppBlurredCards.vue';
import AppHeroFloatingCards from './AppHeroFloatingCards.vue';
</script>
<template>
  <div class="hero-container">
    <div class="content-wrapper">
      <div class="hero-content-wrapper">
        <h1 class="title">Sorem ipsum dolor sit amet, consectetur</h1>
        <AppQuote>
          Porem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis. Class
          aptent taciti sociosqu ad litora torquent per conubia nostra, per
          inceptos himenaeos.
        </AppQuote>
        <div class="flex-box-default">
          <AppButton>Learn More</AppButton>
          <AppClientSatisfaction />
        </div>
        <AppBlurredCards />
      </div>
    </div>
    <AppHeroFloatingCards />
  </div>
</template>
<style scoped>
.hero-container {
  position: relative;
}

.hero-container .title {
  margin-bottom: 60px;
}

.hero-content-wrapper {
  max-width: 900px;
}
.hero-container .content-wrapper .flex-box-default {
  align-items: flex-start;
  gap: 75px;
}
.hero-container .app-client-satisfaction {
  margin-bottom: 63px;
}
.quote {
  margin-bottom: 45px;
}
@media (max-width: 768px) {
  .hero-container .title {
    margin-bottom: 40px;
  }
  .hero-container .content-wrapper .flex-box-default {
    flex-direction: column;
    gap: 30px;
  }
  .hero-container .app-client-satisfaction {
    margin-bottom: 40px;
  }
}
</style>
