<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-text-field
          v-model="search"
          label="Search churches by name, center, or country"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          single-line
          class="mb-4"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-text v-if="loading">
            <v-progress-linear indeterminate></v-progress-linear>
          </v-card-text>
          <v-list v-else v-model:opened="openedGroups">
            <v-list-group v-for="country in treeItems" :key="country.id" :value="country.name">
              <template v-slot:activator="{ props }">
                <v-list-item v-bind="props" :title="country.name"></v-list-item>
              </template>
              <v-list-group v-for="center in country.children" :key="center.id" :value="center.name">
                <template v-slot:activator="{ props }">
                  <v-list-item v-bind="props" :title="center.name"></v-list-item>
                </template>
                <v-list-item v-for="church in center.children" :key="church.id" @click="openChurchDialog(church)">
                  <v-list-item-title>{{ church.name }}</v-list-item-title>
                  <v-list-item-subtitle>{{ church.address }}</v-list-item-subtitle>
                </v-list-item>
              </v-list-group>
            </v-list-group>
          </v-list>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog v-model="dialog" max-width="500px">
      <v-card v-if="selectedChurch">
        <v-card-title>
          <span class="text-h5">{{ selectedChurch.name }}</span>
        </v-card-title>
        <v-card-text>
          <v-list>
            <v-list-item>
              <v-list-item-title>Center</v-list-item-title>
              <v-list-item-subtitle>{{ selectedChurch.center }}</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <v-list-item-title>Country</v-list-item-title>
              <v-list-item-subtitle>{{ selectedChurch.country }}</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <v-list-item-title>Address</v-list-item-title>
              <v-list-item-subtitle>{{ selectedChurch.address }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="primary"
            icon="mdi-phone"
            :href="`tel:${selectedChurch.phone_number}`"
          ></v-btn>
          <v-btn
            color="primary"
            icon="mdi-map-marker"
            :href="selectedChurch.location_url"
            target="_blank"
          ></v-btn>
          <v-btn color="blue-darken-1" variant="text" @click="dialog = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

const churches = ref([]);
const loading = ref(true);
const search = ref('');
const dialog = ref(false);
const selectedChurch = ref(null);

const fetchChurches = async () => {
  loading.value = true;
  try {
    const response = await axios.get('/api/churches');
    churches.value = response.data.data;
  } catch (error) {
    console.error('Error fetching churches:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchChurches();
});

const openChurchDialog = (church) => {
  selectedChurch.value = church;
  dialog.value = true;
};

const treeItems = computed(() => {
  const searchTerm = search.value.toLowerCase();
  const filtered = churches.value.filter(church => {
    if (!searchTerm) return true;
    return (
      church.name.toLowerCase().includes(searchTerm) ||
      (church.center && church.center.toLowerCase().includes(searchTerm)) ||
      (church.country && church.country.toLowerCase().includes(searchTerm)) ||
      (church.address && church.address.toLowerCase().includes(searchTerm))
    );
  });

  const countries = {};
  filtered.forEach(church => {
    const countryName = church.country || 'Uncategorized';
    const centerName = church.center || 'Uncategorized';

    if (!countries[countryName]) {
      countries[countryName] = {
        id: countryName,
        name: countryName,
        children: {}
      };
    }
    const country = countries[countryName];

    if (!country.children[centerName]) {
      country.children[centerName] = {
        id: `${countryName}_${centerName}`,
        name: centerName,
        children: []
      };
    }
    const center = country.children[centerName];

    center.children.push({
      id: church.id,
      name: church.name,
      ...church
    });
  });

  return Object.values(countries).map(country => ({
    ...country,
    children: Object.values(country.children)
  }));
});

const openedGroups = computed(() => {
  const groups = [];
  treeItems.value.forEach(country => {
    groups.push(country.name);
    country.children.forEach(center => {
      groups.push(center.name);
    });
  });
  return groups;
});
</script>
