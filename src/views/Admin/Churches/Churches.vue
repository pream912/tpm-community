<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Churches Management</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-data-table
          :headers="headers"
          :items="churches"
          :loading="loading"
          class="elevation-1"
        >
          <template v-slot:top>
            <v-toolbar flat>
              <v-toolbar-title>Churches</v-toolbar-title>
              <v-divider class="mx-4" inset vertical></v-divider>
              <v-spacer></v-spacer>
              <v-dialog v-model="dialog" max-width="500px">
                <template v-slot:activator="{ props }">
                  <v-btn color="primary" dark class="mb-2" v-bind="props">New Church</v-btn>
                </template>
                <v-card>
                  <v-card-title>
                    <span class="text-h5">{{ formTitle }}</span>
                  </v-card-title>

                  <v-card-text>
                    <v-container>
                      <v-row>
                        <v-col cols="12" sm="6">
                          <v-text-field v-model="editedItem.name" label="Local"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-text-field v-model="editedItem.center" label="Center"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-text-field v-model="editedItem.country" label="Country"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-text-field v-model="editedItem.phone_number" label="Phone"></v-text-field>
                        </v-col>
                        <v-col cols="12">
                          <v-text-field v-model="editedItem.location_url" label="Location URL"></v-text-field>
                        </v-col>
                        <v-col cols="12">
                          <v-textarea v-model="editedItem.address" label="Address"></v-textarea>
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

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const churches = ref([]);
const loading = ref(true);
const dialog = ref(false);
const dialogDelete = ref(false);
const editedIndex = ref(-1);
const editedItem = ref({
  id: null,
  name: '',
  center: '',
  country: '',
  phone_number: '',
  location_url: '',
  address: '',
});
const defaultItem = ref({
  id: null,
  name: '',
  center: '',
  country: '',
  phone_number: '',
  location_url: '',
  address: '',
});

const headers = [
  { title: 'Local', key: 'name' },
  { title: 'Center', key: 'center' },
  { title: 'Country', key: 'country' },
  { title: 'Address', key: 'address' },
  { title: 'Phone', key: 'phone_number' },
  { title: 'Location URL', key: 'location_url' },
  { title: 'Actions', key: 'actions', sortable: false },
];

const formTitle = computed(() => {
  return editedIndex.value === -1 ? 'New Church' : 'Edit Church';
});

const fetchChurches = async () => {
  loading.value = true;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/churches', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      churches.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching churches:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchChurches();
});

const editItem = (item) => {
  editedIndex.value = churches.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  dialog.value = true;
};

const deleteItem = (item) => {
  editedIndex.value = churches.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  dialogDelete.value = true;
};

const close = () => {
  dialog.value = false;
  nextTick(() => {
    editedItem.value = Object.assign({}, defaultItem.value);
    editedIndex.value = -1;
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
    if (editedIndex.value > -1) {
      // Update
      try {
        const response = await axios.put(`/api/churches/${editedItem.value.id}`, editedItem.value, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        Object.assign(churches.value[editedIndex.value], response.data.data);
      } catch (error) {
        console.error('Error updating church:', error);
      }
    } else {
      // Create
      try {
        const response = await axios.post('/api/churches', editedItem.value, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        churches.value.push(response.data.data);
      } catch (error) {
        console.error('Error creating church:', error);
      }
    }
    close();
  }
};

const deleteItemConfirm = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.delete(`/api/churches/${editedItem.value.id}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      churches.value.splice(editedIndex.value, 1);
    } catch (error) {
      console.error('Error deleting church:', error);
    }
    closeDelete();
  }
};
</script>