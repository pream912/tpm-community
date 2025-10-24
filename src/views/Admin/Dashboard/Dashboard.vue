<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Dashboard</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" sm="6" md="3">
        <v-card>
          <v-card-title class="text-h5">Users</v-card-title>
          <v-card-text>
            <p class="text-h4">{{ summary.users }}</p>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card>
          <v-card-title class="text-h5">Songs</v-card-title>
          <v-card-text>
            <p class="text-h4">{{ summary.songs }}</p>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card>
          <v-card-title class="text-h5">Products</v-card-title>
          <v-card-text>
            <p class="text-h4">{{ summary.products }}</p>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card>
          <v-card-title class="text-h5">Prayers</v-card-title>
          <v-card-text>
            <p class="text-h4">{{ summary.prayers }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const summary = ref({
  users: 0,
  songs: 0,
  products: 0,
  prayers: 0,
});

const fetchSummary = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const [users, songs, products, prayers] = await Promise.all([
        axios.get('/api/users', { headers: { Authorization: `Bearer ${session.access_token}` } }),
        axios.get('/api/songs', { headers: { Authorization: `Bearer ${session.access_token}` } }),
        axios.get('/api/products', { headers: { Authorization: `Bearer ${session.access_token}` } }),
        axios.get('/api/prayers', { headers: { Authorization: `Bearer ${session.access_token}` } }),
      ]);
      summary.value = {
        users: users.data.data.length,
        songs: songs.data.data.length,
        products: products.data.data.length,
        prayers: prayers.data.data.length,
      };
    }
  } catch (error) {
    console.error('Error fetching summary:', error);
  }
};

onMounted(() => {
  fetchSummary();
});
</script>