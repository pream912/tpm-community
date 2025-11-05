<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Songs Management</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-data-table
          :headers="headers"
          :items="songs"
          :loading="loading"
          class="elevation-1"
          show-expand
        >
          <template v-slot:top>
            <v-toolbar flat>
              <v-toolbar-title>Songs</v-toolbar-title>
              <v-divider class="mx-4" inset vertical></v-divider>
              <v-spacer></v-spacer>
              <v-dialog v-model="dialog" max-width="700px">
                <template v-slot:activator="{ props }">
                  <v-btn color="primary" dark class="mb-2" v-bind="props">New Song</v-btn>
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
                          <v-textarea v-model="editedItem.description" label="Description"></v-textarea>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-select
                            v-model="editedItem.category_id"
                            :items="categories"
                            item-title="name"
                            item-value="id"
                            label="Category"
                            @update:modelValue="fetchSubcategories"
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
                          <v-combobox
                            v-model="editedItem.tags"
                            label="Tags"
                            multiple
                            chips
                          ></v-combobox>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-checkbox v-model="editedItem.is_published" label="Published"></v-checkbox>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-checkbox v-model="editedItem.is_premium" label="Premium"></v-checkbox>
                        </v-col>
                        <v-col cols="12">
                          <v-file-input @change="onThumbnailChange" label="Thumbnail"></v-file-input>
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
              <v-dialog v-model="variantDialog" max-width="700px" fullscreen>
                <v-card>
                  <v-card-title>
                    <span class="text-h5">Add Variant</span>
                  </v-card-title>
                  <v-card-text>
                    <v-container>
                      <v-row>
                        <v-col cols="12" sm="6">
                          <v-select
                            v-model="editedVariant.language_id"
                            :items="languages"
                            item-title="name"
                            item-value="id"
                            label="Language"
                          ></v-select>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-text-field v-model="editedVariant.version_name" label="Version Name"></v-text-field>
                        </v-col>
                        <v-col cols="12">
                          <markdown-editor v-model="editedVariant.script"></markdown-editor>
                        </v-col>
                        <v-col cols="12">
                          <v-file-input @change="onVariantAudioChange" label="Audio File"></v-file-input>
                        </v-col>
                      </v-row>
                    </v-container>
                  </v-card-text>
                  <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="blue-darken-1" variant="text" @click="closeVariantDialog">Cancel</v-btn>
                    <v-btn color="blue-darken-1" variant="text" @click="saveVariant">Save</v-btn>
                  </v-card-actions>
                </v-card>
              </v-dialog>
              <v-dialog v-model="audioPlayerDialog" max-width="500px" @update:model-value="closeAudioPlayer">
                <v-card>
                  <v-card-title>Playing Song</v-card-title>
                  <v-card-text>
                    <audio ref="audioPlayer" controls></audio>
                  </v-card-text>
                </v-card>
              </v-dialog>
            </v-toolbar>
          </template>
          <template v-slot:expanded-row="{ columns, item }">
            <tr>
              <td :colspan="columns.length">
                <SongVariants
                  :variants="item.song_versions"
                  :languages="languages"
                  @play="playSong"
                  @edit="editVariant"
                  @pin-version="pinSongVersion"
                  @unpin-version="unpinSongVersion"
                />
              </td>
            </tr>
          </template>
          <template v-slot:item.actions="{ item }">
            <v-icon small class="mr-2" @click="editItem(item.raw)">mdi-pencil</v-icon>
            <v-icon small @click="deleteItem(item.raw)">mdi-delete</v-icon>
            <v-icon small @click="addVariant(item.raw)">mdi-plus</v-icon>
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
import SongVariants from '@/components/SongVariants.vue';
import Hls from 'hls.js';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const songs = ref([]);
const categories = ref([]);
const subcategories = ref([]);
const languages = ref([]);
const loading = ref(true);
const dialog = ref(false);
const dialogDelete = ref(false);
const variantDialog = ref(false);
const editedIndex = ref(-1);
const editedItem = ref({
  id: null,
  title: '',
  description: '',
  category_id: null,
  subcategory_id: null,
  tags: [],
  language_id: null,
  version_name: '',
  script: '',
  is_published: false,
  is_premium: false,
});
const defaultVariant = ref({
  id: null,
  song_id: null,
  language_id: null,
  version_name: '',
  script: '',
  is_default: false,
});
const editedVariant = ref(Object.assign({}, defaultVariant.value));
const defaultItem = ref({
  id: null,
  title: '',
  description: '',
  category_id: null,
  subcategory_id: null,
  tags: [],
  language_id: null,
  version_name: '',
  script: '',
  is_published: false,
  is_premium: false,
});
const audioFile = ref(null);
const thumbnailFile = ref(null);
const variantAudioFile = ref(null);
const audioPlayerDialog = ref(false);
const audioPlayer = ref(null);
const hls = ref(null);

const headers = [
  { title: 'Title', key: 'title' },
  { title: 'Category', key: 'category.name' },
  { title: 'Published', key: 'is_published' },
  { title: 'Premium', key: 'is_premium' },
  { title: 'Actions', key: 'actions', sortable: false },
];

const formTitle = computed(() => {
  return editedIndex.value === -1 ? 'New Song' : 'Edit Song';
});

const onThumbnailChange = (event) => {
  thumbnailFile.value = event.target.files[0];
};

const onAudioChange = (event) => {
  audioFile.value = event.target.files[0];
};

const onVariantAudioChange = (event) => {
  variantAudioFile.value = event.target.files[0];
};

const fetchSongs = async () => {
  loading.value = true;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/songs', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      songs.value = response.data.data;
      console.log('Fetched songs:', songs.value);
    }
  } catch (error) {
    console.error('Error fetching songs:', error);
  } finally {
    loading.value = false;
  }
};

const fetchCategories = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/categories', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      categories.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const fetchSubcategories = async (categoryId) => {
  if (!categoryId) return;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get(`/api/subcategories?category_id=${categoryId}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      subcategories.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching subcategories:', error);
  }
};

const fetchLanguages = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/languages', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      languages.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching languages:', error);
  }
};

onMounted(() => {
  fetchSongs();
  fetchCategories();
  fetchLanguages();
});

const editItem = (item) => {
  editedIndex.value = songs.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  fetchSubcategories(editedItem.value.category_id);
  dialog.value = true;
};

const deleteItem = (item) => {
  editedIndex.value = songs.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  dialogDelete.value = true;
};

const addVariant = (item) => {
  editedVariant.value = Object.assign({}, defaultVariant.value);
  editedVariant.value.song_id = item.id;
  variantDialog.value = true;
};

const editVariant = (variant) => {
  editedVariant.value = {
      id: variant.id,
      song_id: variant.song_id,
      language_id: variant.language_id,
      version_name: variant.version_name,
      script: variant.script_content || '',
      is_default: variant.is_default
  };
  variantDialog.value = true;
};

const pinSongVersion = async (variant) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.put(`/api/songs/song-versions/${variant.id}/pin`, {}, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      fetchSongs(); // Refresh the list to show updated pinned status
    } catch (error) {
      console.error('Error pinning song version:', error);
      // Optionally show a snackbar or alert to the user
    }
  }
};

const unpinSongVersion = async (variant) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.put(`/api/songs/song-versions/${variant.id}/unpin`, {}, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      fetchSongs(); // Refresh the list to show updated pinned status
    } catch (error) {
      console.error('Error unpinning song version:', error);
      // Optionally show a snackbar or alert to the user
    }
  }
};

const close = () => {
  dialog.value = false;
  nextTick(() => {
    editedItem.value = Object.assign({}, defaultItem.value);
    editedIndex.value = -1;
    audioFile.value = null;
    thumbnailFile.value = null;
    subcategories.value = [];
  });
};

const closeVariantDialog = () => {
  variantDialog.value = false;
  nextTick(() => {
    editedVariant.value = Object.assign({}, defaultVariant.value);
    variantAudioFile.value = null;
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
    formData.append('description', editedItem.value.description);
    formData.append('category_id', editedItem.value.category_id);
    formData.append('subcategory_id', editedItem.value.subcategory_id);
    formData.append('tags', editedItem.value.tags.join(','));
    formData.append('language_id', editedItem.value.language_id);
    formData.append('version_name', editedItem.value.version_name);
    formData.append('script', editedItem.value.script);
    formData.append('is_published', editedItem.value.is_published);
    formData.append('is_premium', editedItem.value.is_premium);
    if (thumbnailFile.value) {
      formData.append('thumbnail', thumbnailFile.value);
    }
    if (audioFile.value) {
      formData.append('audio', audioFile.value);
    }

    if (editedIndex.value > -1) {
      // Update
      try {
        const response = await axios.patch(`/api/songs/${editedItem.value.id}`, formData, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        Object.assign(songs.value[editedIndex.value], response.data.data);
      } catch (error) {
        console.error('Error updating song:', error);
      }
    } else {
      // Create
      try {
        const response = await axios.post('/api/songs', formData, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        songs.value.push(response.data.data);
      } catch (error) {
        console.error('Error creating song:', error);
      }
    }
    close();
  }
};

const saveVariant = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    const formData = new FormData();
    formData.append('language_id', editedVariant.value.language_id);
    formData.append('version_name', editedVariant.value.version_name);
    formData.append('script', editedVariant.value.script);
    if (variantAudioFile.value) {
      formData.append('audio', variantAudioFile.value);
    }

    try {
      if (editedVariant.value.id) {
        // Update
        await axios.put(`/api/songs/${editedVariant.value.song_id}/versions/${editedVariant.value.id}`, formData, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
      } else {
        // Create
        await axios.post(`/api/songs/${editedVariant.value.song_id}/versions`, formData, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
      }
      fetchSongs(); // Refresh the songs list
    } catch (error) {
      console.error('Error saving song variant:', error);
    }
    closeVariantDialog();
  }
};

const deleteItemConfirm = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.delete(`/api/songs/${editedItem.value.id}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      songs.value.splice(editedIndex.value, 1);
    } catch (error) {
      console.error('Error deleting song:', error);
    }
    closeDelete();
  }
};

const playSong = (url) => {
  audioPlayerDialog.value = true;
  nextTick(() => {
    if (Hls.isSupported()) {
      hls.value = new Hls();
      hls.value.loadSource(url);
      hls.value.attachMedia(audioPlayer.value);
      hls.value.on(Hls.Events.MANIFEST_PARSED, () => {
        audioPlayer.value.play();
      });
    } else if (audioPlayer.value.canPlayType('application/vnd.apple.mpegurl')) {
      audioPlayer.value.src = url;
      audioPlayer.value.addEventListener('loadedmetadata', () => {
        audioPlayer.value.play();
      });
    }
  });
};

const closeAudioPlayer = () => {
  if (hls.value) {
    hls.value.destroy();
    hls.value = null;
  }
  audioPlayerDialog.value = false;
};
</script>