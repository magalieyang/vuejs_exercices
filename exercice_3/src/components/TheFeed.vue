<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { posts } from '../mockedData/posts'
import { type Post } from '../types/Feed.type'

const sortedPosts: Post[] = [...posts].sort((a, b) => b.date.localeCompare(a.date))

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
</script>

<template>
  <div class="feed__wrapper">
    <RouterLink
      class="card__container"
      v-for="post in sortedPosts"
      :key="post.id"
      :to="`/card/${post.id}`"
    >
      <div class="card__header">
        <div class="card-avatar">{{ post.avatar }}</div>
        <div class="card-user-info">
          <span class="username">{{ post.username }}</span>
          <span class="date">{{ formatDate(post.date) }}</span>
        </div>
      </div>
      <div class="card__image">
        <img :src="post.picture" :alt="post.username" />
      </div>
      <div class="card__body">
        <p class="card__caption">{{ post.caption }}</p>
      </div>
    </RouterLink>
  </div>
</template>

<style scoped>
.feed__wrapper {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  padding: 32px 16px;
  min-height: 100vh;
  justify-content: center;
}

.card__container {
  width: 100%;
  max-width: 468px;
  max-height: 360px;
  overflow: hidden;
  background: #fff;
  border: 1px solid #dbdbdb;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.25s ease;
}

.card__container:hover {
  cursor: pointer;
  box-shadow:
    0 0 12px 3px rgba(208, 235, 255, 0.05),
    0 0 24px 6px rgba(174, 187, 235, 0.25);
  border-color: rgba(97, 150, 161, 0.5);
}

.card__header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  flex-shrink: 0;
}

.card-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-user-info {
  display: flex;
  flex-direction: column;
}

.card-username {
  font-size: 13px;
  font-weight: 600;
  color: #262626;
}

.card-date {
  font-size: 11px;
  color: #8e8e8e;
}

.card__image {
  flex: 1;
  overflow: hidden;
  min-height: 0;
}

.card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: scale ease-in-out 0.2s;
}

.card__container:hover .card__image img {
  scale: 107.5%;
}

.card__body {
  padding: 8px 14px 10px;
  flex-shrink: 0;
}

.card__caption {
  font-size: 13px;
  color: #262626;
  line-height: 1.4;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
