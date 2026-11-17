<script setup>
import { ref, computed } from 'vue'
import { search, byCategory, sortByPrice, categories } from './catalog.js'

const status = ref('loading') // 'loading' | 'error' | 'ready'
const error = ref(null)
const items = ref([])
const query = ref('')
const category = ref('')
const sortDir = ref('desc')
const selectedId = ref(null)

const visible = computed(() => {
  let result = search(items.value, query.value)
  if (category.value !== '') result = byCategory(result, category.value)
  return sortByPrice(result, sortDir.value)
})

const cats = computed(() => categories(items.value))

const selected = computed(() => items.value.find((i) => i.id === selectedId.value))

async function load(url = '/items.json') {
  status.value = 'loading'
  error.value = null
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status} — ${url}`)
    items.value = await res.json()
    status.value = 'ready'
  } catch (err) {
    status.value = 'error'
    error.value = err.message
  }
}

load()
</script>

<template>
  <main>
    <h1>Catalog</h1>

    <div class="controls">
      <input v-model="query" placeholder="Search…" />
      <select v-model="category">
        <option value="">All</option>
        <option v-for="c in cats" :key="c" :value="c">{{ c }}</option>
      </select>
      <button @click="sortDir = sortDir === 'desc' ? 'asc' : 'desc'">
        Price {{ sortDir === 'desc' ? '↓' : '↑' }}
      </button>
    </div>

    <p v-if="status === 'loading'">Loading…</p>

    <div v-else-if="status === 'error'">
      <p>Something went wrong: {{ error }}</p>
      <button @click="load()">Retry</button>
    </div>

    <template v-else>
      <p v-if="visible.length === 0">No results for "{{ query }}"</p>
      <p v-else>{{ visible.length }} items</p>

      <ul>
        <li
          v-for="item in visible"
          :key="item.id"
          :class="{ selected: item.id === selectedId }"
          @click="selectedId = item.id"
        >
          {{ item.name }} — {{ item.price }}
        </li>
      </ul>

      <section v-if="selected">
        <h2>{{ selected.name }}</h2>
        <p>Price: {{ selected.price }}</p>
        <p>Tags: {{ selected.tags.join(', ') }}</p>
        <!-- objeto aninhado: troca "details" pelo nome real no teu items.json -->
        <p>{{ selected.details }}</p>
      </section>
    </template>
  </main>
</template>

<style scoped>
.controls { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
ul { list-style: none; padding: 0; }
li { padding: 0.4rem 0.6rem; cursor: pointer; }
li:hover { background: #eee; }
.selected { background: #cde; font-weight: bold; }
section { margin-top: 1rem; padding: 1rem; border: 1px solid #ccc; }
</style>