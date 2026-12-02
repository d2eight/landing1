<script setup lang="ts">
import AppMainHeader from './components/AppMainHeader.vue';
import AppAboutSection from './components/AppAboutSection.vue';
import AppServiceSlider from './components/AppServiceSlider.vue';
import AppBlogTabs from './components/AppBlogTabs.vue';
import AppTestimonials from './components/AppTestimonials.vue';
import AppHomeTab from './components/AppHomeTab.vue';
import AppHeroSection from './components/AppHeroSection.vue';
</script>
<template>
  <section id="hero">
    <AppHeroSection />
  </section>
  <section id="main">
    <div class="main-container">
      <div class="content-wrapper">
        <section id="home">
          <div class="home-container">
            <AppMainHeader />
            <!--            <AppHomeTab />-->
          </div>
        </section>
        <section id="about">
          <AppMainHeader
            title="Building Bridges to Business Success"
            description="theme focused on creating seamless connections between ideas, innovation, and impactful results. It highlights."
          />
          <AppAboutSection />
        </section>
        <section id="service">
          <AppServiceSlider />
        </section>
        <section id="blog">
          <AppBlogTabs />
        </section>
        <section id="testimonials">
          <AppTestimonials />
        </section>
      </div>
    </div>
  </section>
</template>
<style scoped>
.hero-container {
  position: relative;
}
.hero-container .content-wrapper {
  max-width: 900px;
  margin: unset;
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
</style>
