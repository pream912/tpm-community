<template>
  <v-container>
    <!-- Filters -->
    <v-row>
      <v-col cols="12">
        <!-- Language Filter -->
        <v-chip-group v-model="selectedLanguage" mandatory>
          <v-chip v-for="language in languages" :key="language.id" :value="language.id">
            {{ language.name }}
          </v-chip>
        </v-chip-group>
      </v-col>
      <v-col cols="12">
        <!-- Category Filter -->
        <v-chip-group v-model="selectedCategory" mandatory>
          <v-chip v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </v-chip>
        </v-chip-group>
      </v-col>
      <v-col cols="12">
        <!-- Subcategory Filter -->
        <v-chip-group v-model="selectedSubcategory">
          <v-chip v-for="subcategory in subcategories" :key="subcategory.id" :value="subcategory.id">
            {{ subcategory.name }}
          </v-chip>
        </v-chip-group>
      </v-col>
    </v-row>

    <!-- Song List -->
    <v-row>
      <v-col v-for="song in filteredSongs" :key="song.id" cols="12" sm="6" md="4">
        <v-card @click="playSong(song)">
          <v-img :src="song.thumbnail_url" height="200px"></v-img>
          <v-card-title>{{ song.title }}</v-card-title>
        </v-card>
      </v-col>
    </v-row>

    <!-- Player and Script Display -->
    <v-dialog v-model="playerDialog" fullscreen>
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="playerDialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title>{{ currentSong.title }}</v-toolbar-title>
        </v-toolbar>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <!-- Audio Player -->
              <audio :src="currentSong.audio_hls_url" controls autoplay></audio>
            </v-col>
            <v-col cols="12" md="6">
              <!-- Markdown Script -->
              <div v-html="compiledMarkdown"></div>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { createClient } from '@supabase/supabase-js';
import { marked } from 'marked';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const songs = ref([]);
const languages = ref([]);
const categories = ref([]);
const subcategories = ref([]);

const selectedLanguage = ref(null);
const selectedCategory = ref(null);
const selectedSubcategory = ref(null);

const playerDialog = ref(false);
const currentSong = ref(null);
const compiledMarkdown = ref('');

const fetchSongs = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/songs', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      songs.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching songs:', error);
  }
};

const fetchFilters = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const [langRes, catRes, subCatRes] = await Promise.all([
        axios.get('/api/languages', { headers: { Authorization: `Bearer ${session.access_token}` } }),
        axios.get('/api/categories', { headers: { Authorization: `Bearer ${session.access_token}` } }),
        axios.get('/api/subcategories', { headers: { Authorization: `Bearer ${session.access_token}` } }),
      ]);
      languages.value = langRes.data.data;
      categories.value = catRes.data.data;
      subcategories.value = subCatRes.data.data;
    }
  } catch (error) {
    console.error('Error fetching filters:', error);
  }
};

const filteredSongs = computed(() => {
  return songs.value.filter(song => {
    const languageMatch = !selectedLanguage.value || song.language_id === selectedLanguage.value;
    const categoryMatch = !selectedCategory.value || song.category_id === selectedCategory.value;
    const subcategoryMatch = !selectedSubcategory.value || song.subcategory_id === selectedSubcategory.value;
    return languageMatch && categoryMatch && subcategoryMatch;
  });
});

const playSong = (song) => {
  currentSong.value = song;
  if (song.script_content) {
    compiledMarkdown.value = marked(song.script_content);
  }
  playerDialog.value = true;
};

onMounted(() => {
  fetchSongs();
  fetchFilters();
});
</script>
