<script setup lang="ts">
import { ref } from 'vue';
import AppHomeTab from './AppHomeTab.vue';
import AppHomeTabNav from './AppHomeTabNav.vue';

interface Item {
  title: string;
  description: string;
  number: string;
  numberLabel: string;
  cardTitle: string;
  cardDescription: string;
}
const props = withDefaults(
  defineProps<{
    items?: Item[];
  }>(),
  {
    items: () => [
      {
        title: 'Forem ipsum dolor sit',
        description: 'Executives believe innovation is critical to staying.',
        number: '68%',
        numberLabel: 'Leading Through Innovation',
        cardTitle: 'Business Strategy',
        cardDescription:
          'Implement advanced technologies, such as AI, IoT, and blockchain, to modernize business.',
      },
      {
        title: 'Lorem ipsum amet elit',
        description: 'Leaders rely on data to make faster, smarter decisions.',
        number: '74%',
        numberLabel: 'Driven By Analytics',
        cardTitle: 'Data Insights',
        cardDescription:
          'Turn raw data into clear insights that guide strategy and uncover new opportunities.',
      },
      {
        title: 'Dorem ipsum sit consectetur',
        description: 'Companies grow faster with optimized daily operations.',
        number: '52%',
        numberLabel: 'Operational Efficiency',
        cardTitle: 'Process Optimization',
        cardDescription:
          'Streamline workflows and automate routine tasks to reduce costs and save time.',
      },
    ],
  }
);

const activeIndex = ref(0);
</script>
<template>
  <ul class="app-home-tabs">
    <li
      v-for="(item, index) in props.items"
      :key="index"
      :class="activeIndex === index ? 'open' : 'closed'"
    >
      <AppHomeTab
        :description="item.description"
        :number="item.number"
        :number-label="item.numberLabel"
        :card-title="item.cardTitle"
        :card-description="item.cardDescription"
      >
        {{ item.title }}
        <template #nav>
          <ul class="tabs-nav flex-box-default">
            <li
              v-for="(_, navIndex) in props.items"
              :key="navIndex"
              :class="activeIndex === navIndex ? 'open' : 'closed'"
              @click="activeIndex = navIndex"
            >
              <AppHomeTabNav>
                {{ String(navIndex + 1).padStart(2, '0') }}
              </AppHomeTabNav>
            </li>
          </ul>
        </template>
      </AppHomeTab>
    </li>
  </ul>
</template>
<style scoped>
.app-home-tabs > .open {
  display: block;
}
.app-home-tabs > .closed {
  display: none;
}
.tabs-nav {
  gap: 20px;
}
.tabs-nav li {
  cursor: pointer;
}
.tabs-nav .open {
  color: #ffffff;
}
.tabs-nav .open .tab-item-nav {
  background: #ffffff33;
}
.tabs-nav .closed {
  color: #ffffffb2;
}
</style>
