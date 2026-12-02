<script setup lang="ts">
import AppMainHeader from './components/AppMainHeader.vue';
import AppAboutSection from './components/AppAboutSection.vue';
import AppServiceSlider from './components/AppServiceSlider.vue';
import AppBlogTabs from './components/AppBlogTabs.vue';
import AppTestimonials from './components/AppTestimonials.vue';
</script>
<template>
  <section id="main">
    <div class="main-container">
      <div class="content-wrapper">
        <section id="about-intro" class="flex-box-col">
          <h1 class="title">About Us</h1>
          <span class="uppercase-title">
            Strive empowers businesses to grow
          </span>
          <p class="description">
            Porem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos. Curabitur tempus urna at turpis condimentum
            lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis
            condimentum ac, vestibulum eu nisl. Sed dignissim, metus nec
            fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus
            elit sed risus. Maecenas eget condimentum velit, sit amet feugiat
            lectus.
          </p>
          <p class="description">
            Class aptent taciti sociosqu ad litora torquent per conubia nostra,
            per inceptos himenaeos. Praesent auctor purus luctus enim egestas,
            ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac
            rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi
            convallis convallis diam sit amet lacinia. Aliquam in elementum
            tellus.
          </p>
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
          <AppMainHeader
            title="Your Vision, Our Mission to Achieve"
            description="With a professional and client-focused design, this theme highlights collaboration, innovation, and a commitment to excellence."
          />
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
#about-intro {
  text-align: center;
}
#about-intro .title {
  margin-bottom: 60px;
}
#about-intro .uppercase-title {
  margin-bottom: 40px;
  font-size: 18px;
}
#about-intro .description {
  max-width: 1100px;
}
#about-intro .description:not(:last-child) {
  margin-bottom: 25px;
}
</style>
