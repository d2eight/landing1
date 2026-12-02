<script setup lang="ts">
import { MessageSquare, Star } from '@lucide/vue';
import AppAuthor from './AppAuthor.vue';

const {
  text,
  name,
  position,
  rating = 5,
  comments = 0,
} = defineProps<{
  text: string;
  name: string;
  position: string;
  rating?: number;
  comments?: number;
}>();
</script>
<template>
  <div class="app-testimonial-card default-card flex-box-col-between">
    <ul class="rating flex-box-default">
      <li v-for="index in rating" :key="index">
        <Star :size="18" fill="#FFF500" color="#FFF500" />
      </li>
    </ul>
    <p class="description">
      {{ text }}
    </p>
    <div class="card-bottom flex-box-between">
      <div class="author flex-box-default">
        <img src="../assets/author.png" alt="Author" />
        <AppAuthor>
          <template #name>
            {{ name }}
          </template>
          <template #position>
            {{ position }}
          </template>
        </AppAuthor>
      </div>
      <div class="comments flex-box-default">
        <span class="description">{{ comments }}</span>
        <MessageSquare :size="18" />
      </div>
    </div>
  </div>
</template>
<style scoped>
.app-testimonial-card {
  align-items: flex-start;
  gap: 35px;
  padding: 45px 45px 40px;
  border: 1px solid #ffffff1a;
  background: #ffffff0d;
}
.rating {
  gap: 10px;
}
.rating li {
  display: flex;
}
.card-bottom {
  width: 100%;
  align-items: flex-end;
}
.author {
  gap: 20px;
}
.comments {
  gap: 10px;
}
@media (max-width: 576px) {
  .app-testimonial-card {
    padding: 30px;
  }
}
</style>
