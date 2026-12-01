<script setup lang="ts">
import AppQuote from './components/AppQuote.vue';
import AppButton from './components/AppButton.vue';
import AppClientSatisfaction from './components/AppClientSatisfaction.vue';
import AppBlurredCards from './components/AppBlurredCards.vue';
import AppMainHeader from './components/AppMainHeader.vue';
import AppAboutSection from './components/AppAboutSection.vue';
</script>
<template>
  <section id="hero">
    <div class="hero-container">
      <div class="content-wrapper">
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
  </section>
  <section id="main">
    <div class="main-container">
      <div class="content-wrapper">
        <!--        <section id="home">-->
        <!--          <div class="home-container">-->
        <!--            <AppMainHeader />-->
        <!--            <AppHomeTab />-->
        <!--          </div>-->
        <!--        </section>-->
        <section id="about">
          <AppMainHeader
            title="Building Bridges to Business Success"
            description="theme focused on creating seamless connections between ideas, innovation, and impactful results. It highlights."
          />
          <AppAboutSection />
        </section>
        <section id="page">
          <AppMainHeader
            title="Your Partner in Corporate Excellence"
            description="theme focused on creating seamless connections between ideas, innovation, and impactful results. It highlights."
          />
        </section>
        <section id="service">
          <AppMainHeader
            title="Your Vision, Our Mission to Achieve"
            description="With a professional and client-focused design, this theme highlights collaboration, innovation, and a commitment to excellence."
          />
        </section>
        <section id="blog" />
        <section id="testimonials" />
      </div>
    </div>
  </section>
</template>
<style scoped>
.hero-container .content-wrapper {
  max-width: 900px;
  margin: unset;
}
.home-container {
  padding:;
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
