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

      <div class="block__container">
        Ici, le but du jeu c'est de créer une nouvelle page avec sa redirection.

        <ul>
          <li>
            Il faut créer une nouvelle page (on va dire qu'elle s'appelle `card`). tip : regarde le
            fichier dans router/
          </li>
          <li>
            Sur la nouvelle page, on va juste afficher un "Coucou, je suis une nouvelle page" dans
            le template. tip: avant de faire la redirection, tu peux directement écrire l'url sur
            ton navigateur pour accéder à ta nouvelle page. (ex: http://localhost:xxxx/card)
          </li>
          <li>Il faut qu'au clic sur un post dans TheFeed.vue, on puisse y être redirigé(e)</li>
          <li>Tu es totalement libre de reécrire au dessus du code existant</li>
        </ul>
      </div>
    </div>
    <p class="tips__content">
      <u>Remarque</u>: Doc officiel de vuejs pour le systeme de route :
      <a target="_blank" href="https://router.vuejs.org/guide/">vuejs</a>
    </p>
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
