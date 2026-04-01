<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <header>
    <div class="wrapper">
      <h1>Liaisons entre les pages</h1>

      <nav>
        <RouterLink to="/">Accueil</RouterLink>
      </nav>
      <!-- DÉBUT DU BLOC SUR LEQUEL SE CONCENTRER -->

      <div class="block__container">
        Ici, le but du jeu c'est de créer une nouvelle page avec sa redirection
      </div>

      <!-- FIN DU BLOC SUR LEQUEL SE CONCENTRER -->
    </div>
  </header>

  <RouterView />
</template>

<style scoped></style>
