<template>
  <v-container>
    <v-row class="text-center">
      <v-col cols="12">
        <v-img :src="logo" class="my-3" contain height="200" />
      </v-col>

      <v-col class="mb-4">
        <h1 class="display-2 font-weight-bold mb-3">
          Welcome to the TPM Community App
        </h1>

        <p class="subheading font-weight-regular">
          This is a prototype for the TPM Community Progressive Web App.
        </p>
      </v-col>

      <v-col class="mb-5" cols="12">
        <h2 class="headline font-weight-bold mb-3">Go to:</h2>

        <v-row justify="center">
          <v-btn class="ma-2" to="/audio">Audio</v-btn>
          <v-btn class="ma-2" to="/news">News</v-btn>
          <v-btn class="ma-2" to="/churches">Churches</v-btn>
          <v-btn class="ma-2" to="/profile">Profile</v-btn>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import logo from '@/assets/logo.svg'
</script>
