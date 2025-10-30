<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-text-field
          v-model="search"
          label="Search articles"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          single-line
        ></v-text-field>
      </v-col>
      <v-col cols="12">
        <v-tabs v-model="category" background-color="transparent" color="basil" grow>
          <v-tab v-for="cat in categories" :key="cat" :value="cat">
            {{ cat }}
          </v-tab>
        </v-tabs>
      </v-col>
    </v-row>
    <v-row>
      <v-col v-for="article in filteredNews" :key="article.id" cols="12" sm="6" md="4">
        <v-card>
          <v-img v-if="article.cover_image_url" :src="article.cover_image_url" height="200px"></v-img>
          <v-card-title>{{ article.title }}</v-card-title>
          <v-card-subtitle>{{ article.category?.name }} - {{ article.subcategory?.name }} - Published on {{ new Date(article.created_at).toLocaleDateString() }}</v-card-subtitle>
          <v-card-text>{{ article.short_description }}</v-card-text>
          <v-card-actions>
            <v-btn :to="`/news/${article.id}`" text>Read More</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const search = ref('')
const category = ref('All')
const news = ref([])

const fetchNews = async () => {
  try {
    const response = await axios.get('api/news')
    news.value = response.data.data
    console.log('Fetched news data:', news.value)
  } catch (error) {
    console.error('Error fetching news:', error)
  }
}

onMounted(() => {
  fetchNews()
})

const categories = computed(() => {
  const cats = new Set(news.value.map(n => n.category?.name).filter(Boolean))
  return ['All', ...cats]
})

const filteredNews = computed(() => {
  return news.value.filter(article => {
    const searchMatch = article.title.toLowerCase().includes(search.value.toLowerCase())
    const categoryMatch = category.value === 'All' || article.category?.name === category.value
    return searchMatch && categoryMatch
  })
})
</script>
