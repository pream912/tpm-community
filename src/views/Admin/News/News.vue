<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>News Management</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-data-table
          :headers="headers"
          :items="news"
          :loading="loading"
          class="elevation-1"
        >
          <template v-slot:top>
            <v-toolbar flat>
              <v-toolbar-title>News Articles</v-toolbar-title>
              <v-divider class="mx-4" inset vertical></v-divider>
              <v-spacer></v-spacer>
              <v-dialog v-model="dialog" max-width="700px" fullscreen>
                <template v-slot:activator="{ props }">
                  <v-btn color="primary" dark class="mb-2" v-bind="props">New Article</v-btn>
                </template>
                <v-card>
                  <v-card-title>
                    <span class="text-h5">{{ formTitle }}</span>
                  </v-card-title>

                  <v-card-text>
                    <v-container>
                      <v-row>
                        <v-col cols="12">
                          <v-text-field v-model="editedItem.title" label="Title"></v-text-field>
                        </v-col>
                        <v-col cols="12">
                          <v-textarea v-model="editedItem.short_description" label="Short Description"></v-textarea>
                        </v-col>
                        <v-col cols="12">
                          <markdown-editor v-model="editedItem.body"></markdown-editor>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-select
                            v-model="editedItem.category_id"
                            :items="categories"
                            item-title="name"
                            item-value="id"
                            label="Category"
                            @update:modelValue="fetchNewsSubcategories"
                          ></v-select>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-select
                            v-model="editedItem.subcategory_id"
                            :items="subcategories"
                            item-title="name"
                            item-value="id"
                            label="Subcategory"
                          ></v-select>
                        </v-col>
                        <v-col cols="12">
                          <v-file-input v-model="coverImage" label="Cover Image"></v-file-input>
                        </v-col>
                      </v-row>
                    </v-container>
                  </v-card-text>

                  <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="blue-darken-1" variant="text" @click="close">Cancel</v-btn>
                    <v-btn color="blue-darken-1" variant="text" @click="save">Save</v-btn>
                  </v-card-actions>
                </v-card>
              </v-dialog>
              <v-dialog v-model="dialogDelete" max-width="500px">
                <v-card>
                  <v-card-title class="text-h5">Are you sure you want to delete this item?</v-card-title>
                  <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="blue-darken-1" variant="text" @click="closeDelete">Cancel</v-btn>
                    <v-btn color="blue-darken-1" variant="text" @click="deleteItemConfirm">OK</v-btn>
                    <v-spacer></v-spacer>
                  </v-card-actions>
                </v-card>
              </v-dialog>
            </v-toolbar>
          </template>
          <template v-slot:item.actions="{ item }">
            <v-icon small class="mr-2" @click="editItem(item)">mdi-pencil</v-icon>
            <v-icon small @click="deleteItem(item)">mdi-delete</v-icon>
            <v-icon small @click="pinItem(item)" v-if="!item.is_pinned">mdi-pin</v-icon>
            <v-icon small @click="unpinItem(item)" v-if="item.is_pinned">mdi-pin-off</v-icon>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed, nextTick } from 'vue';
import axios from 'axios';
import { createClient } from '@supabase/supabase-js';
import MarkdownEditor from '@/components/MarkdownEditor.vue';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const news = ref([]);
const categories = ref([]);
const subcategories = ref([]);
const loading = ref(true);
const dialog = ref(false);
const dialogDelete = ref(false);
const editedIndex = ref(-1);
const editedItem = ref({
  id: null,
  title: '',
  short_description: '',
  body: '',
  cover_image_url: '',
  is_pinned: false,
  category_id: null,
  subcategory_id: null,
});
const defaultItem = ref({
  id: null,
  title: '',
  short_description: '',
  body: '',
  cover_image_url: '',
  is_pinned: false,
  category_id: null,
  subcategory_id: null,
});
const coverImage = ref(null);

const headers = [
  { title: 'Title', key: 'title' },
  { title: 'Short Description', key: 'short_description' },
  { title: 'Category', key: 'category.name' },
  { title: 'Subcategory', key: 'subcategory.name' },
  { title: 'Pinned', key: 'is_pinned' },
  { title: 'Actions', key: 'actions', sortable: false },
];

const formTitle = computed(() => {
  return editedIndex.value === -1 ? 'New Article' : 'Edit Article';
});

const fetchNews = async () => {
  loading.value = true;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/news', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      news.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching news:', error);
  } finally {
    loading.value = false;
  }
};

const fetchNewsCategories = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/news/categories', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      categories.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching news categories:', error);
  }
};

const fetchNewsSubcategories = async (categoryId) => {
  if (!categoryId) return;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get(`/api/news/subcategories?category_id=${categoryId}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      subcategories.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching news subcategories:', error);
  }
};

onMounted(() => {
  fetchNews();
  fetchNewsCategories();
});

const editItem = (item) => {
  editedIndex.value = news.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  fetchNewsSubcategories(editedItem.value.category_id);
  dialog.value = true;
};

const deleteItem = (item) => {
  editedIndex.value = news.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  dialogDelete.value = true;
};

const close = () => {
  dialog.value = false;
  nextTick(() => {
    editedItem.value = Object.assign({}, defaultItem.value);
    editedIndex.value = -1;
    coverImage.value = null;
  });
};

const closeDelete = () => {
  dialogDelete.value = false;
  nextTick(() => {
    editedItem.value = Object.assign({}, defaultItem.value);
    editedIndex.value = -1;
  });
};

const save = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    const formData = new FormData();
    formData.append('title', editedItem.value.title);
    formData.append('short_description', editedItem.value.short_description);
    formData.append('body', editedItem.value.body);
    formData.append('category_id', editedItem.value.category_id);
    formData.append('subcategory_id', editedItem.value.subcategory_id);
    if (coverImage.value) {
      formData.append('cover_image', coverImage.value);
    }
    console.log(formData);
    console.log(coverImage.value);
    
    
    if (editedIndex.value > -1) {
      // Update
      try {
        const response = await axios.put(`/api/news/${editedItem.value.id}`, formData, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        Object.assign(news.value[editedIndex.value], response.data.data);
      } catch (error) {
        console.error('Error updating news:', error);
      }
    } else {
      // Create
      try {
        const response = await axios.post('/api/news', formData, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        news.value.push(response.data.data);
      } catch (error) {
        console.error('Error creating news:', error);
      }
    }
    close();
  }
};

const deleteItemConfirm = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.delete(`/api/news/${editedItem.value.id}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      news.value.splice(editedIndex.value, 1);
    } catch (error) {
      console.error('Error deleting news:', error);
    }
    closeDelete();
  }
};

const pinItem = async (item) => {
  await updatePinStatus(item, true);
};

const unpinItem = async (item) => {
  await updatePinStatus(item, false);
};

const updatePinStatus = async (item, is_pinned) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.put(`/api/news/${item.id}`, { is_pinned }, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      item.is_pinned = is_pinned;
    } catch (error) {
      console.error(`Error updating pin status to ${is_pinned}:`, error);
    }
  }
};
</script>