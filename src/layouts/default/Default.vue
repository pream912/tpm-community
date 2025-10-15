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

      <v-btn to="/news">
        <v-icon>mdi-newspaper</v-icon>
        <span>News</span>
      </v-btn>

      <v-btn to="/churches">
        <v-icon>mdi-church</v-icon>
        <span>Churches</span>
      </v-btn>

      <v-btn to="/profile">
        <v-icon>mdi-account</v-icon>
        <span>Profile</span>
      </v-btn>
    </v-bottom-navigation>
  </v-app>
</template>

<script setup>
  import DefaultBar from './AppBar.vue'
  import DefaultView from './View.vue'
</script>
