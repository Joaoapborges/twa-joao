<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { search, byCategory, sortByPrice, categories } from '../catalog.js'
import { items, status, error, load, ensureLoaded } from '../store.js'
import ItemList from '../components/ItemList.vue'

const router = useRouter()

// Estado dos controlos
const query = ref('')
const category = ref('')
const sortDir = ref('desc')

// Carregamento dos dados
onMounted(ensureLoaded)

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

// Navegar para os detalhes do item
function openItem(id) {
  router.push({ name: 'item', params: { id } })
}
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
        :selectedId="null"
        @select="openItem"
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