<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" app>
      <v-list-item>
        <v-list-item-content>
          <v-list-item-title class="text-h6">
            Admin Panel
          </v-list-item-title>
          <v-list-item-subtitle>
            Manage your application
          </v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>

      <v-divider></v-divider>

      <v-list dense nav>
        <v-list-item to="/admin/dashboard">
          <template v-slot:prepend>
            <v-icon>mdi-view-dashboard</v-icon>
          </template>
          <v-list-item-title>Dashboard</v-list-item-title>
        </v-list-item>

        <v-list-group value="UserManagement">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" prepend-icon="mdi-account-circle" title="User Management"></v-list-item>
          </template>
          <v-list-item to="/admin/users">
            <template v-slot:prepend>
              <v-icon>mdi-account-group</v-icon>
            </template>
            <v-list-item-title>Users</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/subscription-plans">
            <template v-slot:prepend>
              <v-icon>mdi-credit-card-outline</v-icon>
            </template>
            <v-list-item-title>Subscription Plans</v-list-item-title>
          </v-list-item>
        </v-list-group>

        <v-list-group value="ContentManagement">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" prepend-icon="mdi-text-box-multiple" title="Content Management"></v-list-item>
          </template>
          <v-list-item to="/admin/news">
            <template v-slot:prepend>
              <v-icon>mdi-newspaper</v-icon>
            </template>
            <v-list-item-title>News</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/news/categories">
            <template v-slot:prepend>
              <v-icon>mdi-shape</v-icon>
            </template>
            <v-list-item-title>Categories</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/news/subcategories">
            <template v-slot:prepend>
              <v-icon>mdi-shape-outline</v-icon>
            </template>
            <v-list-item-title>Subcategories</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/prayers">
            <template v-slot:prepend>
              <v-icon>mdi-hand-heart</v-icon>
            </template>
            <v-list-item-title>Prayers</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/churches">
            <template v-slot:prepend>
              <v-icon>mdi-church</v-icon>
            </template>
            <v-list-item-title>Churches</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/languages">
            <template v-slot:prepend>
              <v-icon>mdi-translate</v-icon>
            </template>
            <v-list-item-title>Languages</v-list-item-title>
          </v-list-item>
        </v-list-group>

        <v-list-group value="AudioStreaming">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" prepend-icon="mdi-headphones" title="Audio Streaming"></v-list-item>
          </template>
          <v-list-item to="/admin/songs">
            <template v-slot:prepend>
              <v-icon>mdi-music</v-icon>
            </template>
            <v-list-item-title>Songs</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/categories">
            <template v-slot:prepend>
              <v-icon>mdi-shape</v-icon>
            </template>
            <v-list-item-title>Categories</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/subcategories">
            <template v-slot:prepend>
              <v-icon>mdi-shape-outline</v-icon>
            </template>
            <v-list-item-title>Subcategories</v-list-item-title>
          </v-list-item>
        </v-list-group>

        <v-list-group value="Ecommerce">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" prepend-icon="mdi-cart" title="E-commerce"></v-list-item>
          </template>
          <v-list-item to="/admin/products">
            <template v-slot:prepend>
              <v-icon>mdi-shopping</v-icon>
            </template>
            <v-list-item-title>Products</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/products/categories">
            <template v-slot:prepend>
              <v-icon>mdi-shape</v-icon>
            </template>
            <v-list-item-title>Categories</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/products/subcategories">
            <template v-slot:prepend>
              <v-icon>mdi-shape-outline</v-icon>
            </template>
            <v-list-item-title>Subcategories</v-list-item-title>
          </v-list-item>
        </v-list-group>

        <v-list-group value="Matrimony">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" prepend-icon="mdi-heart" title="Matrimony"></v-list-item>
          </template>
          <v-list-item to="/admin/matrimony">
            <template v-slot:prepend>
              <v-icon>mdi-heart</v-icon>
            </template>
            <v-list-item-title>Matrimony</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/matrimony/pending">
            <template v-slot:prepend>
              <v-icon>mdi-clock-outline</v-icon>
            </template>
            <v-list-item-title>Pending Profiles</v-list-item-title>
          </v-list-item>
        </v-list-group>

        <v-list-group value="ScriptsManagement">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" prepend-icon="mdi-script-text" title="Scripts Management"></v-list-item>
          </template>
          <v-list-item to="/admin/scripts">
            <template v-slot:prepend>
              <v-icon>mdi-script</v-icon>
            </template>
            <v-list-item-title>Scripts</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/scripts/categories">
            <template v-slot:prepend>
              <v-icon>mdi-shape</v-icon>
            </template>
            <v-list-item-title>Categories</v-list-item-title>
          </v-list-item>
          <v-list-item to="/admin/scripts/subcategories">
            <template v-slot:prepend>
              <v-icon>mdi-shape-outline</v-icon>
            </template>
            <v-list-item-title>Subcategories</v-list-item-title>
          </v-list-item>
        </v-list-group>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title>Admin Panel</v-toolbar-title>
      <v-spacer></v-spacer>
            <v-btn icon to="/">
              <v-icon>mdi-home</v-icon>
            </v-btn>
            <v-btn icon @click="logout">
              <v-icon>mdi-logout</v-icon>
            </v-btn>
          </v-app-bar>
      
          <v-main>
            <router-view />
          </v-main>
        </v-app>
      </template>
      
      <script setup>
      import { ref } from 'vue';
      import { useRouter } from 'vue-router';
      import { createClient } from '@supabase/supabase-js';
      
      const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
      const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      
      const drawer = ref(true);
      const router = useRouter();
      
      const logout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
          console.error('Error logging out:', error);
        } else {
          router.push('/login');
        }
      };
      </script>
      