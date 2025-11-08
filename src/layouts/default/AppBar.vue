<template>
  <v-app-bar flat>
    <v-app-bar-title>
      <v-icon icon="mdi-circle-slice-4" />

      TPM - Community
    </v-app-bar-title>
    <v-btn icon="mdi-menu" @click.stop="drawer = !drawer"></v-btn>
  </v-app-bar>

  <v-navigation-drawer
    v-model="drawer"
    location="right"
    temporary
  >
    <v-list>
      <v-list-item to="/churches">
        <v-list-item-title>Churches</v-list-item-title>
      </v-list-item>
      <v-list-item to="/matrimony">
        <v-list-item-title>Matrimony</v-list-item-title>
      </v-list-item>
      <v-list-item to="/profile">
        <v-list-item-title>Profile</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
  import { ref } from 'vue'

  const drawer = ref(false)
</script>
