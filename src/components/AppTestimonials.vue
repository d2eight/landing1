<script setup lang="ts">
import AppTestimonialCard from './AppTestimonialCard.vue';

interface Item {
  text: string;
  name: string;
  position: string;
  rating?: number;
  comments?: number;
  avatar?: string;
}
const props = withDefaults(
  defineProps<{
    title?: string;
    items?: Item[];
  }>(),
  {
    title: 'What Our Client Says About Strive',
    items: () => [
      {
        text: 'Partnering with this team was the best decision we made. Their innovative approach transformed our business operations and boosted our efficiency by 40%.',
        name: 'Jessica L',
        position: 'CEO of Nexus Corp',
        comments: 12,
      },
      {
        text: 'Their commitment to understanding our vision and delivering tailored solutions was unmatched. We’ve seen remarkable growth since working with them',
        name: 'David M',
        position: 'Founder of BrightPath',
        comments: 15,
      },
      {
        text: 'From the initial consultation to the final implementation, this team has exceeded our expectations at every stage. Their expertise in crafting strategies and executing.',
        name: 'Sophia T',
        position: 'Director at Innovate',
        comments: 19,
      },
      {
        text: 'Working with this team has been an absolute game-changer for our company. Their ability to combine creativity with practicality resulted in solutions that perfectly met our unique needs.',
        name: 'Michael R',
        position: 'COO of FutureTech',
        comments: 5,
      },
    ],
  }
);
</script>
<template>
  <div class="app-testimonials">
    <h1 class="title">
      {{ props.title }}
    </h1>
    <ul class="testimonials-list">
      <li v-for="(item, index) in props.items" :key="index">
        <AppTestimonialCard v-bind="item" />
      </li>
    </ul>
  </div>
</template>
<style scoped>
.app-testimonials .title {
  max-width: 800px;
  margin: 0 auto 135px;
  text-align: center;
}
.testimonials-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 75px 90px;
}
.testimonials-list li {
  display: flex;
}
.testimonials-list .app-testimonial-card {
  flex: 1;
}
@media (max-width: 992px) {
  .app-testimonials .title {
    margin-bottom: 60px;
  }
  .testimonials-list {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
