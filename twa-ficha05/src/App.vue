
<script setup>
import { ref, computed, watch } from 'vue'
import { search, byCategory, sortByPrice, categories } from './catalog.js'
import { getJSON } from './api/getJSON.js'
import { useLoad } from './composables/useLoad.js'

import ItemList from './components/ItemList.vue'
import ItemDetail from './components/ItemDetail.vue'
import ItemForm from './components/ItemForm.vue'

// Estado dos controlos
const query = ref('')
const category = ref('')
const sortDir = ref('desc')
const selectedId = ref(null)

// Carregamento dos dados (fetcher)
const { status, error, data: items, load } = useLoad(() =>
  getJSON('/items.json')
)

// Pesquisa, filtragem e ordenação
const visible = computed(() => {
  let result = search(items.value ?? [], query.value)

  if (category.value !== '') {
    result = byCategory(result, category.value)
  }

  return sortByPrice(result, sortDir.value)
})

// Categorias disponíveis
const cats = computed(() => categories(items.value ?? []))

// Produto selecionado
const selected = computed(() =>
  (items.value ?? []).find(i => i.id === selectedId.value)
)

// Próximo ID disponível
const nextId = computed(() =>
  Math.max(0, ...(items.value ?? []).map(i => i.id)) + 1
)

// Adicionar produto
function addItem(item) {
  items.value.push({
    id: nextId.value,
    ...item
  })
}

// Parte 5 — watch
watch(query, () => {
  selectedId.value = null
})
</script>

<template>
  <main>
    <h1>Catalog</h1>

    <div class="controls">
      <input v-model="query" placeholder="Search…" />

      <select v-model="category">
        <option value="">All</option>
        <option
          v-for="c in cats"
          :key="c"
          :value="c"
        >
          {{ c }}
        </option>
      </select>

      <button @click="sortDir = sortDir === 'desc' ? 'asc' : 'desc'">
        Price {{ sortDir === 'desc' ? '↓' : '↑' }}
      </button>
    </div>

    <p v-if="status === 'loading'">
      Loading…
    </p>

    <div v-else-if="status === 'error'">
      <p>Something went wrong: {{ error }}</p>
      <button @click="load()">Retry</button>
    </div>

    <template v-else>
      <p v-if="visible.length === 0">
        No results for "{{ query }}"
      </p>

      <p v-else>
        {{ visible.length }} items
      </p>

      <ItemList
        :items="visible"
        :selectedId="selectedId"
        @select="selectedId = $event"
      />

      <ItemDetail
        v-if="selected"
        :item="selected"
      />

      <h2>Add Product</h2>

      <ItemForm
        :cats="cats"
        @save="addItem"
      />
    </template>
  </main>
</template>

<style scoped>
.controls {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
</style>
