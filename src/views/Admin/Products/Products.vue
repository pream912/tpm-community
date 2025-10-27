<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Products Management</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-data-table
          :headers="headers"
          :items="products"
          :loading="loading"
          class="elevation-1"
        >
          <template v-slot:top>
            <v-toolbar flat>
              <v-toolbar-title>Products</v-toolbar-title>
              <v-divider class="mx-4" inset vertical></v-divider>
              <v-spacer></v-spacer>
              <v-dialog v-model="dialog" max-width="700px">
                <template v-slot:activator="{ props }">
                  <v-btn color="primary" dark class="mb-2" v-bind="props">New Product</v-btn>
                </template>
                <v-card>
                  <v-card-title>
                    <span class="text-h5">{{ formTitle }}</span>
                  </v-card-title>

                  <v-card-text>
                    <v-container>
                      <v-row>
                        <v-col cols="12" sm="6">
                          <v-text-field v-model="editedItem.name" label="Name"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-text-field v-model="editedItem.price" label="Price" type="number"></v-text-field>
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
                            @update:modelValue="fetchProductSubcategories"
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
              <v-dialog v-model="dialogVariants" max-width="700px">
                <v-card>
                  <v-card-title>
                    <span class="text-h5">Manage Variants</span>
                  </v-card-title>
                  <v-card-text>
                    <v-data-table
                      :headers="variantHeaders"
                      :items="variants"
                    >
                      <template v-slot:top>
                        <v-toolbar flat>
                          <v-toolbar-title>Variants</v-toolbar-title>
                          <v-divider class="mx-4" inset vertical></v-divider>
                          <v-spacer></v-spacer>
                          <v-dialog v-model="dialogVariant" max-width="500px">
                            <template v-slot:activator="{ props }">
                              <v-btn color="primary" dark class="mb-2" v-bind="props">New Variant</v-btn>
                            </template>
                            <v-card>
                              <v-card-title>
                                <span class="text-h5">{{ variantFormTitle }}</span>
                              </v-card-title>
                              <v-card-text>
                                <v-container>
                                  <v-row>
                                    <v-col cols="12">
                                      <v-text-field v-model="editedVariant.name" label="Variant Name (e.g. Size)"></v-text-field>
                                    </v-col>
                                    <v-col cols="12">
                                      <v-combobox
                                        v-model="editedVariant.options"
                                        label="Options (e.g. S, M, L)"
                                        multiple
                                        chips
                                      ></v-combobox>
                                    </v-col>
                                  </v-row>
                                </v-container>
                              </v-card-text>
                              <v-card-actions>
                                <v-spacer></v-spacer>
                                <v-btn color="blue-darken-1" variant="text" @click="closeVariant">Cancel</v-btn>
                                <v-btn color="blue-darken-1" variant="text" @click="saveVariant">Save</v-btn>
                              </v-card-actions>
                            </v-card>
                          </v-dialog>
                        </v-toolbar>
                      </template>
                      <template v-slot:item.actions="{ item }">
                        <v-icon small class="mr-2" @click="editVariant(item)">mdi-pencil</v-icon>
                        <v-icon small @click="deleteVariant(item)">mdi-delete</v-icon>
                      </template>
                    </v-data-table>
                  </v-card-text>
                </v-card>
              </v-dialog>
            </v-toolbar>
          </template>
          <template v-slot:item.actions="{ item }">
            <v-icon small class="mr-2" @click="editItem(item)">mdi-pencil</v-icon>
            <v-icon small @click="deleteItem(item)">mdi-delete</v-icon>
            <v-btn small @click="manageVariants(item)">Variants</v-btn>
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

const products = ref([]);
const categories = ref([]);
const subcategories = ref([]);
const loading = ref(true);
const dialog = ref(false);
const dialogDelete = ref(false);
const dialogVariants = ref(false);
const dialogVariant = ref(false);
const editedIndex = ref(-1);
const editedItem = ref({
  id: null,
  name: '',
  description: '',
  price: 0,
  category_id: null,
  subcategory_id: null,
  variants: [],
});
const defaultItem = ref({
  id: null,
  name: '',
  description: '',
  price: 0,
  category_id: null,
  subcategory_id: null,
  variants: [],
});
const variants = ref([]);
const editedVariantIndex = ref(-1);
const editedVariant = ref({
  name: '',
  options: [],
});
const defaultVariant = ref({
  name: '',
  options: [],
});

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Price', key: 'price' },
  { title: 'Category', key: 'category.name' },
  { title: 'Subcategory', key: 'subcategory.name' },
  { title: 'Actions', key: 'actions', sortable: false },
];

const variantHeaders = [
  { title: 'Name', key: 'name' },
  { title: 'Options', key: 'options' },
  { title: 'Actions', key: 'actions', sortable: false },
];

const formTitle = computed(() => {
  return editedIndex.value === -1 ? 'New Product' : 'Edit Product';
});

const variantFormTitle = computed(() => {
  return editedVariantIndex.value === -1 ? 'New Variant' : 'Edit Variant';
});

const fetchProducts = async () => {
  loading.value = true;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/products', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      products.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    loading.value = false;
  }
};

const fetchProductCategories = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/products/categories', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      categories.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching product categories:', error);
  }
};

const fetchProductSubcategories = async (categoryId) => {
  if (!categoryId) return;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get(`/api/products/subcategories?category_id=${categoryId}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      subcategories.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching product subcategories:', error);
  }
};

onMounted(() => {
  fetchProducts();
  fetchProductCategories();
});

const editItem = (item) => {
  editedIndex.value = products.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  fetchProductSubcategories(editedItem.value.category_id);
  dialog.value = true;
};

const deleteItem = (item) => {
  editedIndex.value = products.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  dialogDelete.value = true;
};

const close = () => {
  dialog.value = false;
  nextTick(() => {
    editedItem.value = Object.assign({}, defaultItem.value);
    editedIndex.value = -1;
    subcategories.value = [];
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
        const response = await axios.put(`/api/products/${editedItem.value.id}`, editedItem.value, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        Object.assign(products.value[editedIndex.value], response.data.data);
      } catch (error) {
        console.error('Error updating product:', error);
      }
    } else {
      // Create
      try {
        const response = await axios.post('/api/products', editedItem.value, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });
        products.value.push(response.data.data);
      } catch (error) {
        console.error('Error creating product:', error);
      }
    }
    close();
  }
};

const deleteItemConfirm = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.delete(`/api/products/${editedItem.value.id}`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      products.value.splice(editedIndex.value, 1);
    } catch (error) {
      console.error('Error deleting product:', error);
    }
    closeDelete();
  }
};

const manageVariants = (item) => {
  editedIndex.value = products.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  variants.value = editedItem.value.variants || [];
  dialogVariants.value = true;
};

const editVariant = (item) => {
  editedVariantIndex.value = variants.value.indexOf(item);
  editedVariant.value = Object.assign({}, item);
  dialogVariant.value = true;
};

const deleteVariant = (item) => {
  const index = variants.value.indexOf(item);
  confirm('Are you sure you want to delete this variant?') && variants.value.splice(index, 1);
};

const closeVariant = () => {
  dialogVariant.value = false;
  nextTick(() => {
    editedVariant.value = Object.assign({}, defaultVariant.value);
    editedVariantIndex.value = -1;
  });
};

const saveVariant = () => {
  if (editedVariantIndex.value > -1) {
    Object.assign(variants.value[editedVariantIndex.value], editedVariant.value);
  } else {
    variants.value.push(editedVariant.value);
  }
  editedItem.value.variants = variants.value;
  closeVariant();
};

</script>
