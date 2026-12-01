<script setup lang="ts">
import AppCardList from './AppCardList.vue';
</script>
<template>
  <div class="about-section-main flex-box-between">
    <div class="default-card flex-box-col">
      <div class="card-top flex-box-between">
        <span class="number-title">120k+</span>
        <span class="number-title">70%</span>
      </div>
      <p class="description">
        With a modern design and a focus on trust and excellence, this theme
        empowers organizations to overcome challenges.
      </p>
      <a href="#">Learn more</a>
    </div>
    <div class="about-section-center">
      <span class="uppercase-title">Digital Transformation Consulting</span>
      <AppCardList />
    </div>
    <img src="../assets/aboutSectionImg.png" />
  </div>
</template>
<style scoped>
.about-section-main {
  align-items: flex-start;
}
.default-card {
  max-width: 400px;
  align-items: flex-start;
}
.default-card .card-top {
  width: 80%;
  margin-bottom: 62px;
}
.default-card .description {
  margin-bottom: 107px;
}
.about-section-center {
  padding-top: 80px;
}
.uppercase-title {
  display: block;
  max-width: 400px;
  margin-bottom: 80px;
}
</style>
