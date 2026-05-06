<template>
  <div class="pagination">
    <button 
      @click="emit('prev')" 
      :disabled="!canPrev"
      class="btn btn-nav"
      title="Página anterior"
    >
      ← Anterior
    </button>

    <div class="page-info">
      Página {{ currentPage + 1 }} de {{ totalPages }}
    </div>

    <div class="page-buttons">
      <button 
        v-for="page in visiblePages" 
        :key="page"
        @click="emit('go-to', page)"
        :class="{ active: page === currentPage }"
        class="page-btn"
        :title="`Ir a página ${page + 1}`"
      >
        {{ page + 1 }}
      </button>
    </div>

    <button 
      @click="emit('next')" 
      :disabled="!canNext"
      class="btn btn-nav"
      title="Página siguiente"
    >
      Siguiente →
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  currentPage: number;
  totalPages: number;
  canNext: boolean;
  canPrev: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  next: [];
  prev: [];
  'go-to': [page: number];
}>();

const visiblePages = computed(() => {
  const pages: number[] = [];
  const start = Math.max(0, props.currentPage - 1);
  const end = Math.min(props.totalPages, props.currentPage + 2);

  for (let i = start; i < end; i++) {
    pages.push(i);
  }
  return pages;
});
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin: 32px 0;
  flex-wrap: wrap;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.btn {
  padding: 10px 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
}

.btn:hover:not(:disabled) {
  background: #f5f5f5;
  border-color: #ff6b6b;
  color: #ff6b6b;
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  background: #f9f9f9;
}

.btn-nav {
  min-width: 110px;
}

.page-info {
  font-weight: 600;
  min-width: 160px;
  text-align: center;
  color: #333;
  font-size: 14px;
}

.page-buttons {
  display: flex;
  gap: 8px;
}

.page-btn {
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.page-btn:hover {
  background: #f5f5f5;
  border-color: #ff6b6b;
  color: #ff6b6b;
}

.page-btn.active {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
  color: white;
  border-color: #ff6b6b;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
}

@media (max-width: 768px) {
  .pagination {
    gap: 12px;
    margin: 24px 0;
  }

  .btn {
    padding: 8px 12px;
    font-size: 13px;
  }

  .btn-nav {
    min-width: auto;
  }

  .page-info {
    min-width: auto;
    font-size: 13px;
  }

  .page-btn {
    width: 36px;
    height: 36px;
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .pagination {
    gap: 8px;
    padding: 16px;
  }

  .btn {
    padding: 6px 10px;
    font-size: 12px;
  }

  .page-info {
    font-size: 12px;
    min-width: auto;
    order: 3;
    width: 100%;
    margin-top: 8px;
  }

  .page-buttons {
    order: 2;
  }
}
</style>
