<script setup lang="ts">
// ICI, ON GERE LE PARTAGE DE DONNÉES
</script>

<template>
  <!-- DÉBUT DU BLOC SUR LEQUEL SE CONCENTRER -->

  <article class="post">
    <div class="post__picture">
      <img
        src="https://images.pexels.com/photos/35799119/pexels-photo-35799119.jpeg"
        alt="julia.lambert"
      />
    </div>
    <div class="post__content">
      <div class="post__header">
        <div class="post__avatar">JL</div>
        <span class="post__username">julia.lambert</span>
      </div>
      <h2 class="post__title">julia.lambert</h2>
      <p class="post__caption">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae
        vestibulum.
      </p>
    </div>
  </article>
  <!-- FIN DU BLOC SUR LEQUEL SE CONCENTRER -->
</template>

<style scoped>
.post {
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 900px;
  margin: 0 auto;
  background: #fff;
  border: 1px solid #dbdbdb;
  border-radius: 8px;
  overflow: hidden;
}

.post__picture {
  overflow: hidden;
}

.post__picture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.post__content {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.post__header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.post__avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.post__username {
  font-size: 14px;
  font-weight: 600;
  color: #262626;
}

.post__title {
  font-size: 18px;
  font-weight: 700;
  color: #262626;
  margin: 0;
}

.post__caption {
  font-size: 14px;
  color: #262626;
  line-height: 1.5;
  margin: 0;
}
</style>
