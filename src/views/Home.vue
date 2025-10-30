<template>
  <v-container>
    <v-row>
      <v-col>
        <h2 class="text-center">News Updates</h2>
        <v-carousel class="mt-3" v-if="pinnedNews.length" show-arrows="hover" cycle hide-delimiter-background height="250">
          <v-carousel-item v-for="item in pinnedNews" :key="item.id">
            <v-card class="mx-auto fill-height" max-width="800" :to="`/news/${item.id}`">
              <v-row no-gutters class="fill-height">
                <v-col :cols="item.cover_image_url ? 8 : 12" class="d-flex flex-column">
                  <v-card-title class="text-h5">{{ item.title }}</v-card-title>
                  <v-card-subtitle>
                    {{ item.category?.name }} - {{ item.subcategory?.name }}
                    </v-card-subtitle>
                    <v-card-text class="flex-grow-1" style="overflow: hidden;">
                      <p class="text-body-1 multiline-truncate">{{ item.short_description }}</p>
                    </v-card-text>
                    <v-card-text class="pt-0">
                      <p class="text-caption">Published on {{ new Date(item.created_at).toLocaleDateString() }}</p>
                    </v-card-text>
                  </v-col>
                  <v-col v-if="item.cover_image_url" cols="4" class="d-flex align-center justify-center">
                    <v-img
                    :src="item.cover_image_url"
                    aspect-ratio="1"
                    class="ma-3 rounded-lg"
                    cover
                    ></v-img>
                  </v-col>
                </v-row>
              </v-card>
            </v-carousel-item>
          </v-carousel>          
        </v-col>
      </v-row>

    <v-divider class="my-5"></v-divider>

    <!-- Pinned Prayers Section -->
    <v-row class="mt-5">
      <v-col>
        <h2 class="headline font-weight-bold mb-3 text-center">Prayers</h2>
        
        <v-carousel v-if="pinnedPrayers.length" show-arrows="hover" cycle hide-delimiter-background height="250">
          <v-carousel-item v-for="prayer in pinnedPrayers" :key="prayer.id">
            <v-card class="mx-auto fill-height" max-width="800">
              <v-card-title>{{ prayer.title }}</v-card-title>
              <v-card-text>
                <p class="text--primary" style="height: 100px; overflow-y: auto;">
                  {{ prayer.description }}
                </p>
              </v-card-text>
              <v-card-actions>
                <div class="d-flex justify-space-between align-center w-100">
                  <span>Prayers collected: {{ prayer.acknowledgement_count }}</span>
                  <v-btn
                    v-if="!prayer.user_has_acknowledged"
                    color="primary"
                    @click="acknowledgePrayer(prayer)"
                  >
                    Pray for this
                  </v-btn>
                </div>
              </v-card-actions>
              <v-card-text>
                <p class="text-caption mb-0">
                  Posted on {{ new Date(prayer.created_at).toLocaleDateString() }}
                </p>
              </v-card-text>
            </v-card>
          </v-carousel-item>
        </v-carousel>

        <div class="mt-4">
          <v-btn color="primary" @click="dialog = true">Send Prayer Request</v-btn>
        </div>
      </v-col>
    </v-row>

    <v-divider class="my-5"></v-divider>

    <!-- Module Shortcuts Section -->
    <v-row class="mt-5">
      <v-col>
        <h2 class="headline font-weight-bold mb-3 text-center">Shortcuts</h2>
        <v-row justify="center" class="mt-3">
          <v-col
            v-for="shortcut in shortcuts"
            :key="shortcut.title"
            cols="4"
            sm="2"
            class="text-center"
          >
            <v-card
              :to="shortcut.to"
              class="pa-3 d-flex flex-column align-center justify-center"
              elevation="2"
              height="100"
            >
              <v-icon size="x-large" color="primary">{{ shortcut.icon }}</v-icon>
              <div class="text-caption mt-2">{{ shortcut.title }}</div>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="text-h5">Send Prayer Request</span>
        </v-card-title>
        <v-card-text>
          <v-form ref="form">
            <v-text-field v-model="prayerRequest.title" label="Title" :rules="[v => !!v || 'Title is required']"></v-text-field>
            <v-textarea v-model="prayerRequest.description" label="Description" :rules="[v => !!v || 'Description is required']" maxlength="180" counter></v-textarea>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="dialog = false">Cancel</v-btn>
          <v-btn color="blue darken-1" text @click="sendPrayerRequest">Send</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="3000">
      {{ snackbar.message }}
    </v-snackbar>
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
const dialog = ref(false);
const form = ref(null);
const prayerRequest = ref({
  title: '',
  description: '',
});
const snackbar = ref({
  show: false,
  message: '',
  color: '',
});

const shortcuts = ref([
  { title: 'Audio', icon: 'mdi-headphones', to: '/audio' },
  { title: 'News', icon: 'mdi-newspaper-variant-outline', to: '/news' },
  { title: 'Churches', icon: 'mdi-church', to: '/churches' },
  { title: 'Matrimony', icon: 'mdi-heart-multiple-outline', to: '/matrimony' },
  { title: 'Literature', icon: 'mdi-book-open-page-variant-outline', to: '/literature' },
  { title: 'Store', icon: 'mdi-cart-outline', to: '/store' },
]);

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

const sendPrayerRequest = async () => {
  const { valid } = await form.value.validate();
  if (!valid) return;

  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      await axios.post('/api/prayers', prayerRequest.value, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      snackbar.value = {
        show: true,
        message: 'Prayer request sent successfully!',
        color: 'success',
      };
      dialog.value = false;
      prayerRequest.value = { title: '', description: '' };
    }
  } catch (error) {
    snackbar.value = {
      show: true,
      message: 'Error sending prayer request.',
      color: 'error',
    };
    console.error('Error sending prayer request:', error);
  }
};

const acknowledgePrayer = async (prayer) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      await axios.post(`/api/prayers/${prayer.id}/acknowledge`, {}, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      fetchPinnedPrayers();
    }
  } catch (error) {
    console.error('Error acknowledging prayer:', error);
    snackbar.value = {
      show: true,
      message: 'You may have already acknowledged this prayer.',
      color: 'info',
    };
  }
};

onMounted(() => {
  fetchPinnedNews();
  fetchPinnedPrayers();
});
</script>

<style scoped>
.multiline-truncate {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5; /* Adjust number of lines to show */
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>