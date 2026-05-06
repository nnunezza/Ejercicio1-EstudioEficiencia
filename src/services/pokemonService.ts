import axios from 'axios';
import type { PokemonListResponse, PokemonDetail } from '@/types/pokemon';

const API_BASE = 'https://pokeapi.co/api/v2';
const LIMIT = 20;
const TIMEOUT = 10000; // 10 segundos

// Configurar timeout global de axios
const axiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: TIMEOUT
});

export const pokemonService = {
  async getList(offset: number): Promise<PokemonListResponse> {
    try {
      const response = await axiosInstance.get<PokemonListResponse>(
        `/pokemon?limit=${LIMIT}&offset=${offset}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
          throw new Error('La solicitud tardó demasiado. Verifica tu conexión.');
        }
        if (!error.response) {
          throw new Error('No hay conexión a internet. Verifica tu conexión y reintentar.');
        }
      }
      throw error;
    }
  },

  async getDetail(id: number): Promise<PokemonDetail> {
    try {
      const response = await axiosInstance.get<PokemonDetail>(
        `/pokemon/${id}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
          throw new Error('La solicitud tardó demasiado. Verifica tu conexión.');
        }
        if (error.response?.status === 404) {
          throw new Error('Pokémon no encontrado.');
        }
        if (!error.response) {
          throw new Error('No hay conexión a internet. Verifica tu conexión y reintentar.');
        }
      }
      throw error;
    }
  }
};
