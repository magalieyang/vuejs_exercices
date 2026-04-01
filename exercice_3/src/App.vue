<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <header>
    <div class="wrapper">
      <h1>Partage de données</h1>

      <nav>
        <RouterLink to="/">Accueil</RouterLink>
      </nav>

      <div class="block__container">
        Ici, le but du jeu c'est de remplir cette nouvelle page avec des données partagées
        dynamiquement.

        <ul>
          <li>Il faut donner la prop `post` au composant qui va gérer l'affichage du post</li>
          <li>Il faut que l'enfant reçoit correctement ces données</li>
          <li>Vu qu'on est en TYPEscript, il faut typer :D (regarde le fichier dans types/)</li>
          <li>
            Il faut remplacer les données brutes dans ThePost.vue par les données dynamiques
            récupérées.
          </li>
          <li>Tu es totalement libre de reécrire au dessus du code existant</li>
          <li>
            Bonus: faire la meme chose pour la section de commentaires avec la prop `postComments`
            avec une petite difficulté en plus : actuellement tout est affiché en brute, mais dans
            l'idéal il faudrait itérer sur les données via un "v-for" et nettoyer le surplus du
            fichir`
          </li>
        </ul>
      </div>
      <p class="tips__content">
        <u>Remarque</u>: Doc officiel de vuejs pour le systeme de prop :
        <a target="_blank" href="https://fr.vuejs.org/guide/components/props">vuejs</a>
      </p>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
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
