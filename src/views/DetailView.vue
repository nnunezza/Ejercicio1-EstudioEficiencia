<script setup lang="ts">
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { usePokemonStore } from '@/stores/pokemonStore';
import { storeToRefs } from 'pinia';

const route = useRoute();
const store = usePokemonStore();

const {
  currentDetail: detail,
  state,
  error
} = storeToRefs(store);

const loadPokemon = () => {
  const id = Number(route.params.id);
  if (id) {
    store.fetchDetail(id);
  }
};

onMounted(() => {
  loadPokemon();
});

watch(
  () => route.params.id,
  () => {
    loadPokemon();
  }
);

const retry = () => {
  loadPokemon();
};

const onSpriteError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  img.src =
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23f0f0f0" width="200" height="200"/><text x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-size="14">No image</text></svg>';
};
</script>

<template>
  <div class="detail-container">
    <router-link to="/" class="back-btn">
      ← Volver al listado
    </router-link>

    <!-- Loading -->
    <div v-if="state === 'loading'" class="state-message loading">
      <div class="spinner"></div>
      <p>Cargando detalles del Pokémon...</p>
    </div>

    <!-- Error -->
    <div v-else-if="state === 'error'" class="state-message error">
      <div class="error-icon">⚠️</div>
      <p class="error-title">Error al cargar detalles</p>
      <p class="error-message">{{ error }}</p>
      <button @click="retry" class="retry-btn">
        🔄 Reintentar
      </button>
    </div>

    <!-- Detail -->
    <div v-else-if="detail" class="detail-card">
      <!-- HEADER -->
      <header class="detail-header">
        <h1>{{ detail.name }}</h1>
        <p class="id">#{{ detail.id }}</p>
      </header>

      <!-- CONTENT -->
      <div class="detail-content">
        <!-- IZQUIERDA -->
        <section class="sprite-section">
          <img
            :src="detail.sprites.front_default"
            :alt="detail.name"
            class="sprite"
            @error="onSpriteError"
          >
          <div v-for="type in detail.types" :key="type.type.name" class="type-badge">
            {{ type.type.name }}
          </div>
        </section>

        <!-- DERECHA -->
        <section class="info-section">
          <div class="info-group">
            <h3>📏 Altura</h3>
            <p class="stat">
              {{ (detail.height / 10).toFixed(1) }} m
            </p>
          </div>

          <div class="info-group">
            <h3>⚖️ Peso</h3>
            <p class="stat">
              {{ (detail.weight / 10).toFixed(1) }} kg
            </p>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>


<style scoped>
.detail-container {
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
  min-height: 60vh;
}

.back-btn {
  display: inline-block;
  margin-bottom: 24px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  border-radius: 6px;
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

.back-btn:hover {
  background: linear-gradient(135deg, #e8e8e8 0%, #d8d8d8 100%);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
  transform: translateX(-2px);
}

.detail-card {
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  animation: slideUp 0.3s ease-out;
}

.detail-header {
  text-align: center;
  margin-bottom: 32px;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 20px;
}

.detail-header h1 {
  margin: 0 0 12px;
  text-transform: capitalize;
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 32px;
  font-weight: 700;
}

.id {
  color: #ff6b6b;
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.detail-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  align-items: start;
}

.sprite-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f9f9f9 0%, #f0f0f0 100%);
  border-radius: 12px;
  padding: 30px;
  min-height: 250px;
  gap: 16px;
}

.sprite {
  max-width: 100%;
  max-height: 200px;
  object-fit: contain;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.info-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
}

.info-group h3 {
  margin: 0 0 12px;
  color: #333;
  font-size: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #ff6b6b;
}

.info-group p {
  margin: 0;
  color: #666;
  font-size: 16px;
  text-transform: capitalize;
  line-height: 1.5;
}

.stat {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.types {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.type-badge {
  display: inline-block;
  padding: 8px 16px;
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
  color: white;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  text-transform: capitalize;
  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
  transition: all 0.2s;
}

.type-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.4);
}

.state-message {
  text-align: center;
  padding: 60px 20px;
  border-radius: 12px;
  margin: 20px 0;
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
  .detail-container {
    padding: 16px;
  }

  .detail-card {
    padding: 24px;
  }

  .detail-content {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .detail-header h1 {
    font-size: 28px;
  }

  .sprite-section {
    min-height: 200px;
    padding: 24px;
  }
}

@media (max-width: 480px) {
  .detail-card {
    padding: 16px;
  }

  .detail-header h1 {
    font-size: 24px;
  }

  .detail-header {
    margin-bottom: 24px;
  }

  .detail-content {
    gap: 20px;
  }

  .info-group h3 {
    font-size: 14px;
  }

  .info-group p {
    font-size: 15px;
  }
}
</style>
