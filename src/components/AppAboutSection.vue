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
@media (max-width: 1200px) {
  .about-section-main {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
  }
  .default-card {
    max-width: none;
  }
  .about-section-main > img {
    grid-column: 1 / -1;
    justify-self: center;
  }
}
@media (max-width: 992px) {
  .about-section-main {
    grid-template-columns: 1fr;
  }
  .default-card .card-top {
    margin-bottom: 40px;
  }
  .default-card .description {
    margin-bottom: 40px;
  }
  .about-section-center {
    padding-top: 0;
  }
  .uppercase-title {
    margin-bottom: 40px;
  }
}
</style>
