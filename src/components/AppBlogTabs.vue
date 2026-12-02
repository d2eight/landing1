<script setup lang="ts">
import { ref } from 'vue';
import AppLearnMore from './AppLearnMore.vue';
import AppAuthor from './AppAuthor.vue';

interface Item {
  label: string;
  title: string;
  description: string;
  authorName: string;
  authorRole: string;
  image?: string;
}
const props = withDefaults(
  defineProps<{
    items?: Item[];
  }>(),
  {
    items: () => [
      {
        label: 'Innovation',
        title: 'The Key to Future-Ready Businesses',
        description:
          'In today’s rapidly evolving world, businesses must constantly adapt to stay competitive. Innovation is no longer just an option.',
        authorName: 'Hiragana Katachi',
        authorRole: 'UI/UX Designer',
      },
      {
        label: 'Strategy',
        title: 'The Key to Future-Ready Businesses 2',
        description:
          'In today’s rapidly evolving world, businesses must constantly adapt to stay competitive. Innovation is no longer just an option.',
        authorName: 'Hiragana Katachi',
        authorRole: 'UI/UX Designer',
      },
      {
        label: 'Leadership',
        title: 'The Key to Future-Ready Businesses 3',
        description:
          'In today’s rapidly evolving world, businesses must constantly adapt to stay competitive. Innovation is no longer just an option.',
        authorName: 'Hiragana Katachi',
        authorRole: 'UI/UX Designer',
      },
    ],
  }
);

const activeIndex = ref(0);
</script>

<template>
  <div class="app-blog-tabs flex-box-between">
    <ul class="tabs-nav">
      <li
        v-for="(item, index) in props.items"
        :key="index"
        :class="activeIndex === index ? 'open' : 'closed'"
        @click="activeIndex = index"
      >
        {{ item.label }}
      </li>
    </ul>
    <ul class="tabs-content">
      <li
        v-for="(item, index) in props.items"
        :key="index"
        :class="activeIndex === index ? 'open' : 'closed'"
      >
        <div class="tab-item flex-box-between">
          <img src="../assets/BlogsImage.png" alt="Office" />
          <div class="tab-info flex-box-col-between">
            <div>
              <span class="small-title">{{ item.title }}</span>
              <AppLearnMore>{{ item.description }}</AppLearnMore>
            </div>
            <div class="author flex-box-default">
              <div class="author-avatar" />
              <AppAuthor>
                <template #name>{{ item.authorName }}</template>
                <template #position>{{ item.authorRole }}</template>
              </AppAuthor>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.app-blog-tabs {
  align-items: flex-start;
}
.tabs-nav li {
  font-size: 20px;
  margin-bottom: 40px;
  cursor: pointer;
}
.tabs-nav .open {
  color: #ffffff;
}
.tabs-nav .closed {
  color: #ffffffb2;
}
.tabs-content {
  flex: 1;
  min-width: 0;
  margin-left: 120px;
}
.tabs-content .open {
  display: block;
}
.tabs-content .closed {
  display: none;
}
.tab-item {
  align-items: stretch;
  gap: 75px;
}
.tab-item img {
  flex: 1;
  min-width: 0;
  object-fit: cover;
}
.tab-image img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.tab-info {
  flex: 0 1 380px;
  align-items: flex-start;
}
.tab-info .small-title {
  display: block;
  margin-bottom: 35px;
}
.author {
  gap: 30px;
}
.author-avatar {
  width: 70px;
  height: 70px;
  border-radius: 100px;
  background: #c4c4c4;
}
@media (max-width: 1200px) {
  .tabs-content {
    margin-left: 60px;
  }
  .tab-item {
    gap: 40px;
  }
}
@media (max-width: 992px) {
  .app-blog-tabs {
    flex-direction: column;
    gap: 40px;
  }
  .tabs-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
  }
  .tabs-nav li {
    margin-bottom: 0;
  }
  .tabs-content {
    width: 100%;
    margin-left: 0;
  }
  .tab-item {
    flex-direction: column;
    gap: 40px;
  }
  .tab-item img {
    border-radius: 30px;
  }
  .tab-info {
    flex-basis: auto;
    gap: 40px;
  }
}
</style>
