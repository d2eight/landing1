<script setup lang="ts">
import { ref } from 'vue';
import AppLearnMore from './AppLearnMore.vue';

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
              <div class="flex-box-col">
                <span class="author-name">{{ item.authorName }}</span>
                <span class="description">{{ item.authorRole }}</span>
              </div>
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
.tab-image img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.tab-info {
  max-width: 380px;
  align-items: flex-start;
}
.tab-info .small-title {
  display: block;
  margin-bottom: 35px;
}
.author {
  gap: 30px;
}
.author .flex-box-col {
  align-items: flex-start;
}
.author-avatar {
  width: 70px;
  height: 70px;
  border-radius: 100px;
  background: #c4c4c4;
}
.author-name {
  font-size: 18px;
}
</style>
