<script setup lang="ts"></script>

<template>
  <h1>Composants & de composables</h1>

  <!-- DÉBUT DU BLOC SUR LEQUEL SE CONCENTRER -->

  <div class="block__container">
    Ici, le but du jeu c'est de remplacer le contenu de ce bloc par quelque chose de plus sympa.
  </div>

  <!-- FIN DU BLOC SUR LEQUEL SE CONCENTRER -->

  <p class="tips__content">
    <u>Remarque</u>: <b>LE</b> site de référence pour de la documentation et ressources pour du html
    / css / js, c'est celui ici :
    <a target="_blank" href="https://developer.mozilla.org/fr/">mdn</a>
  </p>
</template>

<style scoped>
body {
  padding: 0 2rem;
}

.block__container {
  padding: 2rem;
  border: dashed #ff2b2b 1px;
}

.tips__content {
  margin-top: 2rem;
  color: #a1a1a1;
  font-size: 12px;
}
</style>
