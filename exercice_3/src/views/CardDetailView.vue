<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { posts } from '../mockedData/posts'
import { comments } from '../mockedData/comments'
import { type Post, type Comment } from '../types/Feed.type'
import ThePost from '../components/post/ThePost.vue'
import CommentsSection from '../components/post/CommentsSection.vue'

const route = useRoute()

// on recupere le post precis par rapport à l'url
const post = computed((): Post | undefined =>
  posts.find((post: Post): boolean => post.id === Number(route.params.id)),
)

// on recupere les commentaires precisement par rapport à l'identifiant du post
const postComments = computed((): Comment[] =>
  comments.filter(
    (comment: Comment): boolean => comment.related_post_id === Number(route.params.id),
  ),
)
</script>

<template>
  <main>
    <template v-if="post">
      <!-- DÉBUT DU BLOC SUR LEQUEL SE CONCENTRER -->

      <div class="block__container">
        Ici, le but du jeu c'est de remplir cette nouvelle page avec des données partagées
        dynamiquement
      </div>

      <div class="card-detail-view__wrapper">
        <ThePost class="card-detail-view-the-post__wrapper" />

        <CommentsSection class="card-detail-view-comments-section__wrapper" />
      </div>

      <!-- FIN DU BLOC SUR LEQUEL SE CONCENTRER -->
    </template>

    <template v-else>
      <div class="card-detail-view-empty__container">
        <p>Oupsi, il n'y rien à afficher ici</p>
      </div>
    </template>
  </main>
</template>

<style scoped>
.card-detail-view__wrapper {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  width: 100%;
}
.card-detail-view-empty__container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-detail-view-the-post__wrapper,
.card-detail-view-comments-section__wrapper {
  width: 100%;
}
</style>
