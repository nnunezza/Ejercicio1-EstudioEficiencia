<script setup lang="ts">
import { onMounted } from 'vue';
import { usePokemonStore } from '@/stores/pokemonStore';
import { storeToRefs } from 'pinia';
import PokemonCard from './PokemonCard.vue';
import PaginationControls from './PaginationControls.vue';

const store = usePokemonStore();

const {
  pokemons,
  state,
  error,
  currentPage,
  totalPages,
  canNextPage,
  canPrevPage
} = storeToRefs(store);

const { fetchPokemons, nextPage, prevPage, goToPage } = store;

onMounted(() => {
  fetchPokemons();
});

const retry = () => {
  fetchPokemons();
};
</script>

<template>
  <div class="list-container">
    <!-- Loading -->
    <div v-if="state === 'loading'" class="state-message loading">
      <div class="spinner"></div>
      <p>Cargando Pokémon...</p>
    </div>

    <!-- Error -->
    <div v-else-if="state === 'error'" class="state-message error">
      <div class="error-icon">⚠️</div>
      <p class="error-title">Error al cargar</p>
      <p class="error-message">{{ error }}</p>
      <button @click="retry" class="retry-btn">🔄 Reintentar</button>
    </div>

    <!-- Empty -->
    <div v-else-if="state === 'empty'" class="state-message empty">
      <p>No hay Pokémon disponibles</p>
    </div>

    <!-- List -->
    <div v-else class="pokemon-grid">
      <PokemonCard 
        v-for="pokemon in pokemons" 
        :key="pokemon.id"
        :pokemon="pokemon"
      />
    </div>

    <!-- Pagination -->
    <PaginationControls 
      v-if="state === 'idle' && pokemons.length > 0"
      :current-page="currentPage"
      :total-pages="totalPages"
      :can-next="canNextPage"
      :can-prev="canPrevPage"
      @next="nextPage"
      @prev="prevPage"
      @go-to="goToPage"
    />
  </div>
</template>

<style scoped>
.list-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  min-height: 60vh;
}

.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
  animation: fadeIn 0.3s ease-in;
}

.state-message {
  text-align: center;
  padding: 60px 20px;
  border-radius: 12px;
  margin: 40px auto;
  max-width: 500px;
  animation: slideUp 0.3s ease-out;
}

.state-message.loading {
  background: linear-gradient(135deg, #f0f8ff 0%, #e0f0ff 100%);
}

.state-message.error {
  background: linear-gradient(135deg, #ffe0e0 0%, #ffd0d0 100%);
  color: #c00;
  border: 2px solid #ff6b6b;
}

.error-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.error-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #c00;
}

.error-message {
  font-size: 14px;
  margin-bottom: 20px;
  color: #666;
  line-height: 1.5;
}

.state-message.empty {
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  color: #666;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f0f0f0;
  border-top: 4px solid #ff6b6b;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.retry-btn {
  margin-top: 20px;
  padding: 12px 24px;
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
}

.retry-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(255, 107, 107, 0.4);
}

.retry-btn:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .list-container {
    padding: 16px;
  }

  .pokemon-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .pokemon-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .state-message {
    padding: 40px 16px;
  }
}</style>
