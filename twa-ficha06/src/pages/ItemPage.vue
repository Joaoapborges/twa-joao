<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { items, status, ensureLoaded } from '../store.js'
import ItemDetail from '../components/ItemDetail.vue'

const route = useRoute()
const id = computed(() => Number(route.params.id))
const item = computed(() =>
  (items.value ?? []).find(i => i.id === id.value)
)

onMounted(ensureLoaded)
</script>

<template>
  <main>
    <RouterLink to="/">← Back to Catalog</RouterLink>

    <p v-if="status !== 'ready'">
      Loading…
    </p>

    <p v-else-if="!item">
      Item {{ id }} not found
    </p>

    <ItemDetail v-else :item="item" />
  </main>
</template>