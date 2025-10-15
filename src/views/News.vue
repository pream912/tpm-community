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
          <v-img :src="article.cover" height="200px"></v-img>
          <v-card-title>{{ article.title }}</v-card-title>
          <v-card-subtitle>{{ article.category }} - {{ article.subcategory }}</v-card-subtitle>
          <v-card-text>{{ article.excerpt }}</v-card-text>
          <v-card-actions>
            <v-btn text>Read More</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { news } from '@/data/news.js'

const search = ref('')
const category = ref('All')

const categories = computed(() => {
  const cats = new Set(news.map(n => n.category))
  return ['All', ...cats]
})

const filteredNews = computed(() => {
  return news.filter(article => {
    const searchMatch = article.title.toLowerCase().includes(search.value.toLowerCase())
    const categoryMatch = category.value === 'All' || article.category === category.value
    return searchMatch && categoryMatch
  })
})
</script>
