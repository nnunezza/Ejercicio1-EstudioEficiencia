<template>
  <router-link :to="`/detail/${pokemon.id}`" class="card">
    <div class="card-image">
      <img 
        :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`"
        :alt="pokemon.name"
        class="pokemon-img"
        @error="onImageError"
      />
    </div>
    <div class="card-content">
      <h3>{{ pokemon.name }}</h3>
      <p class="id">#{{ pokemon.id }}</p>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import type { Pokemon } from '@/types/pokemon';

defineProps<{
  pokemon: Pokemon;
}>();

const onImageError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  img.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect fill="%23f0f0f0" width="120" height="120"/><text x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-size="12">No image</text></svg>';
};
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  text-decoration: none;
  color: inherit;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(255, 107, 107, 0.15);
  border-color: #ff6b6b;
}

.card-image {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  background: linear-gradient(135deg, #f9f9f9 0%, #f0f0f0 100%);
  border-radius: 8px;
  min-height: 120px;
}

.pokemon-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  image-rendering: crisp-edges;
}

.card-content h3 {
  margin: 8px 0;
  font-size: 16px;
  text-transform: capitalize;
  font-weight: 600;
  color: #333;
  word-break: break-word;
}

.id {
  color: #ff6b6b;
  font-size: 14px;
  margin: 4px 0 0;
  font-weight: 500;
}

@media (max-width: 600px) {
  .card {
    padding: 12px;
  }

  .card-image {
    height: 100px;
  }

  .card-content h3 {
    font-size: 14px;
  }
}
</style>
