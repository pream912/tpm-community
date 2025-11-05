<template>
  <v-app>
    <default-bar />

    <default-view />

    <v-bottom-navigation>
      <v-btn to="/">
        <v-icon>mdi-home</v-icon>
        <span>Home</span>
      </v-btn>

      <v-btn to="/audio">
        <v-icon>mdi-music</v-icon>
        <span>Audio</span>
      </v-btn>

      <v-btn to="/scripts">
        <v-icon>mdi-script</v-icon>
        <span>Scripts</span>
      </v-btn>

      <v-btn to="/news">
        <v-icon>mdi-newspaper</v-icon>
        <span>News</span>
      </v-btn>

      <v-btn to="/store">
        <v-icon>mdi-cart</v-icon>
        <span>Store</span>
      </v-btn>
    </v-bottom-navigation>
  </v-app>
</template>

<script setup>
  import DefaultBar from './AppBar.vue'
  import DefaultView from './View.vue'
</script>

<style>
.v-application {
  background: linear-gradient(to bottom, #f0f8ff, #e6e6fa);
}
</style>
