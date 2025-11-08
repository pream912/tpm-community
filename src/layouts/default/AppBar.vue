<template>
  <v-app-bar flat>
    <v-app-bar-title>
      <v-icon icon="mdi-circle-slice-4" />

      TPM - Community
    </v-app-bar-title>
    <v-menu open-on-hover>
      <template v-slot:activator="{ props }">
        <v-btn icon="mdi-menu" v-bind="props">
        </v-btn>
      </template>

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
    </v-menu>
    <!-- <v-menu open-on-hover>
      <template v-slot:activator="{ props }">
        <v-btn v-bind="props">
          Admin
        </v-btn>
      </template>

      <v-list>
        <v-list-item to="/admin/users">
          <v-list-item-title>Users</v-list-item-title>
        </v-list-item>
        <v-list-item to="/admin/subscription-plans">
          <v-list-item-title>Subscription Plans</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu> -->
  </v-app-bar>
</template>

<script setup>
  //
</script>
