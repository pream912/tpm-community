<template>
  <v-container>
    <v-row>
      <v-col v-for="item in pinnedNews" :key="item.id" cols="12" sm="6" md="4">
        <v-card>
          <v-img v-if="item.cover_image_url" :src="item.cover_image_url" height="200px"></v-img>
          <v-card-title>{{ item.title }}</v-card-title>
          <v-card-subtitle>{{ item.category?.name }} - {{ item.subcategory?.name }}</v-card-subtitle>
          <v-card-text>{{ item.short_description }}</v-card-text>
          <v-card-actions>
            <v-btn text>Read More</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Pinned Prayers Section -->
    <v-row>
      <v-col>
        <h2 class="headline font-weight-bold mb-3">Pinned Prayers</h2>
        <v-list>
          <v-list-item v-for="prayer in pinnedPrayers" :key="prayer.id">
            <v-list-item-title>{{ prayer.title }}</v-list-item-title>
            <v-list-item-subtitle>{{ prayer.description }}</v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </v-col>
    </v-row>

    <!-- Module Shortcuts Section -->
    <v-row>
      <v-col>
        <h2 class="headline font-weight-bold mb-3">Modules</h2>
        <v-row justify="center">
          <v-btn class="ma-2" to="/audio">Audio</v-btn>
          <v-btn class="ma-2" to="/news">News</v-btn>
          <v-btn class="ma-2" to="/churches">Churches</v-btn>
          <v-btn class="ma-2" to="/profile">Profile</v-btn>
          <v-btn class="ma-2" to="/store">Store</v-btn>
        </v-row>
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

const pinnedNews = ref([]);
const pinnedPrayers = ref([]);

const fetchPinnedNews = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/news', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      pinnedNews.value = response.data.data.filter(news => news.is_pinned);
    }
  } catch (error) {
    console.error('Error fetching pinned news:', error);
  }
};

const fetchPinnedPrayers = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/prayers', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      pinnedPrayers.value = response.data.data.filter(prayer => prayer.is_pinned);
    }
  } catch (error) {
    console.error('Error fetching pinned prayers:', error);
  }
};

onMounted(() => {
  fetchPinnedNews();
  fetchPinnedPrayers();
});
</script>
