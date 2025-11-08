<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Matrimony</h1>
        <p>Find your life partner in the TPM community.</p>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-btn to="/matrimony/my-profile">My Profile</v-btn>
        <v-btn to="/matrimony/search">Search Profiles</v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'Matrimony'
};
</script>
