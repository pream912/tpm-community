<template>
  <v-container>
    <!-- Filters -->
    <v-row>
      <v-col cols="12">
        <v-text-field
          v-model="search"
          label="Search songs"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          single-line
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-tabs v-model="selectedLanguage" class="transparent-tabs" color="primary" grow>
          <v-tab :value="null">All Languages</v-tab>
          <v-tab v-for="language in languages" :key="language.id" :value="language.id">
            {{ language.name }}
          </v-tab>
        </v-tabs>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-tabs v-model="selectedCategory" class="transparent-tabs" color="primary" grow>
          <v-tab :value="null">All Categories</v-tab>
          <v-tab v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </v-tab>
        </v-tabs>
      </v-col>
    </v-row>

    <!-- Song List -->
    <v-row>
      <v-col cols="12">
        <v-list lines="two" class="transparent">
          <v-list-item
            v-for="version in filteredSongs"
            :key="version.id"
            @click="playSong(version)"
            class="mb-2"
            style="background-color: #f5f5f5; border-radius: 8px;"
          >
            <template v-slot:prepend>
              <v-avatar size="56" rounded="lg">
                <v-img :src="version.thumbnail_url || 'https://cdn.vuetifyjs.com/images/cards/docks.jpg'" cover>
                  <template v-slot:placeholder>
                    <div class="d-flex align-center justify-center fill-height">
                      <v-progress-circular indeterminate color="grey-lighten-5"></v-progress-circular>
                    </div>
                  </template>
                </v-img>
              </v-avatar>
            </template>

            <v-list-item-title class="font-weight-bold ml-4">{{ version.song_title }}</v-list-item-title>
            <v-list-item-subtitle class="ml-4">{{ version.version_name }} - {{ getLanguageName(version.language_id) }}</v-list-item-subtitle>

            <template v-slot:append>
              <v-btn icon="mdi-play" variant="text"></v-btn>
            </template>
          </v-list-item>
        </v-list>
      </v-col>
    </v-row>

    <!-- Player and Script Display -->
    <v-dialog v-model="playerDialog" fullscreen>
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="playerDialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title>{{ currentSong.song_title }}</v-toolbar-title>
        </v-toolbar>
        <v-row no-gutters>
          <v-col cols="12">
            <div class="script-container pa-4" v-html="compiledMarkdown"></div>
          </v-col>
        </v-row>
        <div class="player-container">
          <audio :src="currentSong.audio_hls_url" controls autoplay class="w-100"></audio>
        </div>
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

const selectedLanguage = ref(null);
const selectedCategory = ref(null);
const search = ref('');

const playerDialog = ref(false);
const currentSong = ref({});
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
      const [langRes, catRes] = await Promise.all([
        axios.get('/api/languages', { headers: { Authorization: `Bearer ${session.access_token}` } }),
        axios.get('/api/categories', { headers: { Authorization: `Bearer ${session.access_token}` } }),
      ]);
      languages.value = langRes.data.data;
      categories.value = catRes.data.data;
    }
  } catch (error) {
    console.error('Error fetching filters:', error);
  }
};

const songVersions = computed(() => {
  const versions = [];
  songs.value.forEach(song => {
    if (song.song_versions) {
      song.song_versions.forEach(version => {
        versions.push({
          ...version,
          song_title: song.title,
          thumbnail_url: song.thumbnail_url,
          category_id: song.category_id,
        });
      });
    }
  });
  return versions;
});

const filteredSongs = computed(() => {
  return songVersions.value.filter(version => {
    const languageMatch = !selectedLanguage.value || version.language_id === selectedLanguage.value;
    const categoryMatch = !selectedCategory.value || version.category_id === selectedCategory.value;
    const searchMatch = !search.value || version.song_title.toLowerCase().includes(search.value.toLowerCase());
    return languageMatch && categoryMatch && searchMatch;
  });
});

const getLanguageName = (langId) => {
  const lang = languages.value.find(l => l.id === langId);
  return lang ? lang.name : '';
};

const playSong = (version) => {
  currentSong.value = version;
  if (version.script_content) {
    compiledMarkdown.value = marked(version.script_content);
  } else {
    compiledMarkdown.value = '';
  }
  playerDialog.value = true;
};

onMounted(() => {
  fetchSongs();
  fetchFilters();
});
</script>

<style scoped>
.script-container {
  height: calc(100vh - 64px - 94px); /* vh - toolbar height - player height */
  overflow-y: auto;
}
.player-container {
  position: absolute;
  bottom: 0;
  width: 100%;
  background: #f5f5f5;
  padding: 1.5rem;
  border-top: 1px solid #ccc;
}
.transparent-tabs {
  background-color: transparent !important;
}
</style>
