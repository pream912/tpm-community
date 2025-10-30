<template>
  <v-container>
    <v-row v-if="loading">
      <v-col class="text-center">
        <v-progress-circular indeterminate color="primary"></v-progress-circular>
      </v-col>
    </v-row>
    <v-row v-else-if="article">
      <v-col>
        <v-card>
          <v-img v-if="article.cover_image_url" :src="article.cover_image_url" height="400px"></v-img>
          <v-card-title class="text-h4">{{ article.title }}</v-card-title>
          <v-card-subtitle>{{ article.category?.name }} - {{ article.subcategory?.name }} - Published on {{ new Date(article.created_at).toLocaleDateString() }}</v-card-subtitle>
          <v-card-text>
            <div v-html="renderedMarkdown"></div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <v-row v-else>
      <v-col>
        <p class="text-center">Article not found.</p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import { marked } from 'marked';

const route = useRoute();
const article = ref(null);
const loading = ref(true);

const fetchArticle = async () => {
  loading.value = true;
  try {
    const response = await axios.get(`/api/news/${route.params.id}`);
    article.value = response.data.data;
  } catch (error) {
    console.error('Error fetching article:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchArticle();
});

const renderedMarkdown = computed(() => {
  if (article.value && article.value.body) {
    return marked(article.value.body);
  }
  return '';
});
</script>
