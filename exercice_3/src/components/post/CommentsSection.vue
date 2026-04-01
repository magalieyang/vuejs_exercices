<script setup lang="ts"></script>

<template>
  <section class="comments">
    <div class="comment__card">
      <div class="comment__header">
        <div class="comment__avatar">JL</div>
        <span class="comment__username">julia.lambert</span>
      </div>
      <p class="comment__caption">Super ça !</p>
      <span class="comment__date">Mar 31, 2026</span>
    </div>
    <div class="comment__card">
      <div class="comment__header">
        <div class="comment__avatar">LV</div>
        <span class="comment__username">Louis.Voila</span>
      </div>
      <p class="comment__caption">Mdrrrr c tro vré !</p>
      <span class="comment__date">Mar 31, 2026</span>
    </div>
    <div class="comment__card">
      <div class="comment__header">
        <div class="comment__avatar">KW</div>
        <span class="comment__username">Kim.Welington</span>
      </div>
      <p class="comment__caption">@sacha c`est trop nous ! ptdrrrr</p>
      <span class="comment__date">Mar 31, 2026</span>
    </div>
    <div class="comment__card">
      <div class="comment__header">
        <div class="comment__avatar">NN</div>
        <span class="comment__username">Nicolas.Norbert</span>
      </div>
      <p class="comment__caption">Bof.</p>
      <span class="comment__date">Mar 30, 2026</span>
    </div>
  </section>
</template>

<style scoped>
.comments {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 900px;
  margin: 0 auto;
  padding: 16px 0;
}

.comment__card {
  background: #fff;
  border: 1px solid #dbdbdb;
  border-radius: 8px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.comment__header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.comment__avatar {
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

.comment__username {
  font-size: 13px;
  font-weight: 600;
  color: #262626;
}

.comment__caption {
  font-size: 13px;
  color: #262626;
  line-height: 1.4;
  margin: 0;
}

.comment__date {
  font-size: 11px;
  color: #8e8e8e;
}
</style>
