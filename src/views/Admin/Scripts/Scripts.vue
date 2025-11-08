<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4">Scripts Management</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-btn color="primary" @click="showCreateDialog = true">Add Script</v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-data-table
          :headers="headers"
          :items="scripts"
          :loading="loading"
          class="elevation-1"
          show-expand
        >
          <template v-slot:expanded-row="{ columns, item }">
            <tr>
              <td :colspan="columns.length">
                <ScriptVariants
                  :versions="item.script_versions"
                  :languages="languages"
                  @edit="editVersion"
                  @delete-version="deleteVersion"
                />
              </td>
            </tr>
          </template>
          <template v-slot:item.actions="{ item }">
            <v-icon small class="mr-2" @click="editScript(item)">mdi-pencil</v-icon>
            <v-icon small @click="deleteScript(item)">mdi-delete</v-icon>
            <v-icon small @click="addVersion(item)">mdi-plus</v-icon>
          </template>
        </v-data-table>
      </v-col>
    </v-row>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="showCreateDialog" max-width="600px">
      <v-card>
        <v-card-title>
          <span class="text-h5">{{ isEditing ? 'Edit Script' : 'Add Script' }}</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field v-model="editableScript.title" label="Title"></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-textarea v-model="editableScript.description" label="Description"></v-textarea>
              </v-col>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="editableScript.category_id"
                  :items="categories"
                  item-title="name"
                  item-value="id"
                  label="Category"
                  @update:modelValue="onCategoryChange"
                ></v-select>
              </v-col>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="editableScript.subcategory_id"
                  :items="filteredSubcategories"
                  item-title="name"
                  item-value="id"
                  label="Subcategory"
                ></v-select>
              </v-col>
              <v-col cols="12">
                <v-text-field v-model="editableScript.tags" label="Tags (comma-separated)"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-switch v-model="editableScript.is_published" label="Published"></v-switch>
              </v-col>
              <v-col cols="12" sm="6">
                <v-switch v-model="editableScript.is_premium" label="Premium"></v-switch>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="showCreateDialog = false">Cancel</v-btn>
          <v-btn color="blue darken-1" text @click="saveScript">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Add/Edit Version Dialog -->
    <v-dialog v-model="showAddVersionDialog" max-width="600px" fullscreen>
      <v-card>
        <v-card-title>
          <span class="text-h5">{{ isEditingVersion ? 'Edit Version' : 'Add Version' }}</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field v-model="editableVersion.version_name" label="Version Name"></v-text-field>
              </v-col>
              <v-col cols="12">
                <markdown-editor v-model="editableVersion.script_content"></markdown-editor>
              </v-col>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="editableVersion.language_id"
                  :items="languages"
                  item-title="name"
                  item-value="id"
                  label="Language"
                ></v-select>
              </v-col>
              <v-col cols="12" sm="6">
                <v-switch v-model="editableVersion.is_default" label="Default Version"></v-switch>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="showAddVersionDialog = false">Cancel</v-btn>
          <v-btn color="blue darken-1" text @click="saveVersion">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { createClient } from '@supabase/supabase-js';
import ScriptVariants from '@/components/ScriptVariants.vue';
import MarkdownEditor from '@/components/MarkdownEditor.vue';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const scripts = ref([]);
const categories = ref([]);
const subcategories = ref([]);
const languages = ref([]);
const loading = ref(false);
const showCreateDialog = ref(false);
const isEditing = ref(false);
const editableScript = ref({
  id: null,
  title: '',
  description: '',
  category_id: null,
  subcategory_id: null,
  tags: '',
  is_published: false,
  is_premium: false,
});

const selectedScript = ref({});
const showAddVersionDialog = ref(false);
const isEditingVersion = ref(false);
const editableVersion = ref({
  id: null,
  script_id: null,
  language_id: null,
  version_name: '',
  script_content: '',
  is_default: false,
});

const defaultVersion = ref({
  id: null,
  script_id: null,
  language_id: null,
  version_name: '',
  script_content: '',
  is_default: false,
});

const headers = [
  { title: 'Title', value: 'title' },
  { title: 'Description', value: 'description' },
  { title: 'Published', value: 'is_published' },
  { title: 'Premium', value: 'is_premium' },
  { title: 'Actions', value: 'actions', sortable: false },
];

const versionHeaders = [
  { title: 'Version Name', value: 'version_name' },
  { title: 'Language', value: 'language_id' },
  { title: 'Default', value: 'is_default' },
  { title: 'Actions', value: 'actions', sortable: false },
];

const filteredSubcategories = computed(() => {
  if (!editableScript.value.category_id) return [];
  return subcategories.value.filter(sc => sc.category_id === editableScript.value.category_id);
});

const onCategoryChange = () => {
  editableScript.value.subcategory_id = null;
};

const getScripts = async () => {
  loading.value = true;
  const { data: { session } } = await supabase.auth.getSession();
  try {
    const response = await axios.get('/api/scripts', {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });
    scripts.value = response.data.data;
  } catch (error) {
    console.error('Error fetching scripts:', error);
  } finally {
    loading.value = false;
  }
};

const getCategories = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  try {
    const response = await axios.get('/api/scripts/categories', {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });
    categories.value = response.data.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const getSubcategories = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  try {
    const response = await axios.get('/api/scripts/subcategories', {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });
    subcategories.value = response.data.data;
  } catch (error) {
    console.error('Error fetching subcategories:', error);
  }
};

const getLanguages = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  try {
    const response = await axios.get('/api/languages', {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });
    languages.value = response.data.data;
  } catch (error) {
    console.error('Error fetching languages:', error);
  }
};

const saveScript = async () => {
  loading.value = true;
  const { data: { session } } = await supabase.auth.getSession();
  const scriptData = { ...editableScript.value };

  try {
    if (isEditing.value) {
      await axios.patch(`/api/scripts/${scriptData.id}`, scriptData, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
    } else {
      const response = await axios.post('/api/scripts', scriptData, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      // After creating the script, open the version dialog to add the first version
      selectedScript.value = response.data.data;
      addVersion(selectedScript.value);
    }
    showCreateDialog.value = false;
    getScripts();
  } catch (error) {
    console.error('Error saving script:', error);
  } finally {
    loading.value = false;
  }
};

const editScript = (script) => {
  isEditing.value = true;
  editableScript.value = { ...script, tags: Array.isArray(script.tags) ? script.tags.join(', ') : '' };
  showCreateDialog.value = true;
};

const deleteScript = async (script) => {
  if (confirm('Are you sure you want to delete this script?')) {
    loading.value = true;
    const { data: { session } } = await supabase.auth.getSession();
    try {
      await axios.delete(`/api/scripts/${script.id}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      getScripts();
    } catch (error) {
      console.error('Error deleting script:', error);
    } finally {
      loading.value = false;
    }
  }
};

const manageVersions = (script) => {
  selectedScript.value = script;
  showVersionDialog.value = true;
};

const addVersion = (script) => {
  selectedScript.value = script;
  isEditingVersion.value = false;
  editableVersion.value = { ...defaultVersion.value, script_id: script.id };
  showAddVersionDialog.value = true;
};

const editVersion = (version) => {
  isEditingVersion.value = true;
  editableVersion.value = { ...version };
  showAddVersionDialog.value = true;
};

const saveVersion = async () => {
  loading.value = true;
  const { data: { session } } = await supabase.auth.getSession();
  const versionData = { ...editableVersion.value };
  versionData.script_id = selectedScript.value.id;

  try {
    if (isEditingVersion.value) {
      await axios.put(`/api/scripts/${selectedScript.value.id}/versions/${versionData.id}`, versionData, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
    } else {
      await axios.post(`/api/scripts/${selectedScript.value.id}/versions`, versionData, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
    }
    showAddVersionDialog.value = false;
    getScripts(); // Refresh all scripts to get updated version info
    showVersionDialog.value = false; // Close the versions dialog
  } catch (error) {
    console.error('Error saving version:', error);
  } finally {
    loading.value = false;
  }
};

const deleteVersion = async (version) => {
  if (confirm('Are you sure you want to delete this version?')) {
    loading.value = true;
    const { data: { session } } = await supabase.auth.getSession();
    try {
      await axios.delete(`/api/scripts/${selectedScript.value.id}/versions/${version.id}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      getScripts(); // Refresh all scripts to get updated version info
      showVersionDialog.value = false; // Close the versions dialog
    } catch (error) {
      console.error('Error deleting version:', error);
    } finally {
      loading.value = false;
    }
  }
};

onMounted(() => {
  getScripts();
  getCategories();
  getSubcategories();
  getLanguages();
});
</script>

<style scoped>
/* Component specific styles will go here */
</style>
