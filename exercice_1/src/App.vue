<script setup lang="ts"></script>

<template>
  <h1>Composants & de composables</h1>

  <!-- DÉBUT DU BLOC SUR LEQUEL SE CONCENTRER -->

  <div class="block__container">
    Ici, le but du jeu c'est de remplacer le contenu de ce bloc par quelque chose de plus sympa.

    <ul>
      <li>
        Créer un fichier dans components/ , ce fichier (ou appelé aussi composant), sera importé ici
      </li>
      <li>
        Dans le component, juste rajouter un "Je suis l'enfant de App, App est mon parent :D" dans
        le template
      </li>
      <li>
        Créer un fichier dans composables/, ce fichier (ou appelé aussi composable), sera importé
        ici
      </li>
      <li>
        Dans ce composable, il faudra rajouter une fonction qui renvoit la date d'ajourd'hui
        précédée de "Aujourd'hui nous sommes le "
      </li>
      <li>on affichera la date sur ce fichier App.vue et sous l'appel du composant.</li>
    </ul>
  </div>

  <!-- FIN DU BLOC SUR LEQUEL SE CONCENTRER -->

  <p class="tips__content">
    <u>Note:</u> "composable" ne veut pas dire "le dossier où seront tous les fichiers .ts". suivant
    les besoins, on range ca dans des dossiers ayant des noms precis sur leur fonctionnalités
    (utils, helpers...) <br /><br />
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
