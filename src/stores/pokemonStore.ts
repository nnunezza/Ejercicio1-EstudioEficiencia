import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { pokemonService } from '@/services/pokemonService';
import type { Pokemon, PokemonDetail, LoadingState } from '@/types/pokemon';

export const usePokemonStore = defineStore('pokemon', () => {
  const pokemons = ref<Pokemon[]>([]);
  const currentDetail = ref<PokemonDetail | null>(null);
  const state = ref<LoadingState>('idle');
  const error = ref<string | null>(null);
  const currentPage = ref(0);
  const totalCount = ref(0);

  const LIMIT = 20;

  const currentOffset = computed(() => currentPage.value * LIMIT);
  const totalPages = computed(() => Math.ceil(totalCount.value / LIMIT));
  const canNextPage = computed(() => currentPage.value < totalPages.value - 1);
  const canPrevPage = computed(() => currentPage.value > 0);

  async function fetchPokemons() {
    state.value = 'loading';
    error.value = null;

    try {
      const data = await pokemonService.getList(currentOffset.value);
      totalCount.value = data.count;

      if (data.results.length === 0) {
        state.value = 'empty';
        pokemons.value = [];
        return;
      }

      pokemons.value = data.results.map((pokemon, index) => ({
        ...pokemon,
        id: currentOffset.value + index + 1
      }));

      state.value = 'idle';
    } catch (err) {
      state.value = 'error';
      error.value = err instanceof Error ? err.message : 'Error desconocido';
      pokemons.value = [];
    }
  }

  async function fetchDetail(id: number) {
    state.value = 'loading';
    error.value = null;

    try {
      currentDetail.value = await pokemonService.getDetail(id);
      state.value = 'idle';
    } catch (err) {
      state.value = 'error';
      error.value = err instanceof Error ? err.message : 'Error al cargar detalle';
      currentDetail.value = null;
    }
  }

  function nextPage() {
    if (canNextPage.value) {
      currentPage.value++;
      fetchPokemons();
    }
  }

  function prevPage() {
    if (canPrevPage.value) {
      currentPage.value--;
      fetchPokemons();
    }
  }

  function goToPage(page: number) {
    if (page >= 0 && page < totalPages.value) {
      currentPage.value = page;
      fetchPokemons();
    }
  }

  function resetDetail() {
    currentDetail.value = null;
  }

  return {
    pokemons,
    currentDetail,
    state,
    error,
    currentPage,
    totalPages,
    canNextPage,
    canPrevPage,
    fetchPokemons,
    fetchDetail,
    nextPage,
    prevPage,
    goToPage,
    resetDetail
  };
});
