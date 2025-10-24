<template>
  <v-container>
    <v-row>
      <v-col
        v-for="product in products"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <product-card :product="product" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { products } from '@/data/products.js';
import ProductCard from '@/components/ProductCard.vue';
</script>
