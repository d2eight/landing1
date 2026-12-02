<script setup lang="ts">
import { computed, ref } from 'vue';
import { ChevronLeft, ChevronRight } from '@lucide/vue';
import marketIcon from '../assets/market.svg';
import codeIcon from '../assets/code.svg';
import branchIcon from '../assets/branch.svg';

interface Item {
  title: string;
  description: string;
  icon: string;
}
const props = withDefaults(
  defineProps<{
    title?: string;
    items?: Item[];
    visibleCount?: number;
  }>(),
  {
    title: 'Your Partner in Corporate Excellence',
    items: () => [
      {
        title: 'Market Research',
        description:
          'Provide in-depth insights into industry trends and customer behavior.',
        icon: marketIcon,
      },
      {
        title: 'Custom Software',
        description:
          'Design and develop innovative software solutions tailored to specific.',
        icon: codeIcon,
      },
      {
        title: 'Digital Marketing',
        description:
          'Create impactful branding strategies and marketing campaigns.',
        icon: branchIcon,
      },
      {
        title: 'Market Research 2',
        description:
          'Provide in-depth insights into industry trends and customer behavior.',
        icon: marketIcon,
      },
      {
        title: 'Custom Software 2',
        description:
          'Design and develop innovative software solutions tailored to specific.',
        icon: codeIcon,
      },
      {
        title: 'Digital Marketing 2',
        description:
          'Create impactful branding strategies and marketing campaigns.',
        icon: branchIcon,
      },
    ],
    visibleCount: 3,
  }
);

const currentIndex = ref(0);
const visibleItems = computed(() =>
  props.items.slice(currentIndex.value, currentIndex.value + props.visibleCount)
);
const maxIndex = computed(() => props.items.length - props.visibleCount);

const prev = () => {
  if (currentIndex.value > 0) currentIndex.value--;
};
const next = () => {
  if (currentIndex.value < maxIndex.value) currentIndex.value++;
};
</script>

<template>
  <div class="app-service-slider">
    <div class="slider-header flex-box-between">
      <h1 class="title">
        {{ props.title }}
      </h1>
      <div class="slider-nav flex-box-default">
        <button
          class="nav-button flex-box-col"
          aria-label="Previous"
          :disabled="currentIndex === 0"
          @click="prev()"
        >
          <ChevronLeft :size="20" />
        </button>
        <button
          class="nav-button flex-box-col"
          aria-label="Next"
          :disabled="currentIndex === maxIndex"
          @click="next()"
        >
          <ChevronRight :size="20" />
        </button>
      </div>
    </div>
    <div class="slider-viewport">
      <ul class="slider-track flex-box-default">
        <li
          v-for="(item, index) in visibleItems"
          :key="index"
          class="slider-card default-card flex-box-col"
        >
          <div class="card-icon flex-box-col">
            <img :src="item.icon" alt="Icon" />
          </div>
          <span class="small-title">{{ item.title }}</span>
          <p class="description">
            {{ item.description }}
          </p>
          <a href="#">Learn More</a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.slider-header {
  align-items: flex-end;
  margin-bottom: 135px;
}
.slider-header .title {
  max-width: 960px;
}
.slider-nav {
  gap: 20px;
}
.nav-button {
  justify-content: center;
  width: 50px;
  height: 50px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #ffffff33;
  color: #ffffff;
  cursor: pointer;
}
.nav-button:disabled {
  opacity: 0.4;
  cursor: default;
}
.slider-track {
  justify-content: center;
  gap: 60px;
}
.slider-card {
  box-sizing: border-box;
  padding: 45px 45px 55px;
  border: 1px solid #ffffff1a;
  background: #ffffff0d;
  text-align: center;
}
.card-icon {
  justify-content: center;
  width: 75px;
  height: 75px;
  margin-bottom: 45px;
  border-radius: 10px;
  background: #ffffff1a;
}
.slider-card .small-title {
  margin-bottom: 40px;
}
.slider-card .description {
  max-width: 320px;
  margin-bottom: 100px;
}
@media (max-width: 1200px) {
  .slider-track {
    gap: 30px;
  }
  .slider-card {
    padding: 30px;
  }
}
@media (max-width: 992px) {
  .slider-header {
    align-items: center;
    gap: 30px;
    margin-bottom: 60px;
  }
  .slider-track {
    flex-direction: column;
    align-items: stretch;
  }
  .slider-card .description {
    margin-bottom: 40px;
  }
}
</style>
