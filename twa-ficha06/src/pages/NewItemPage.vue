<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { items, status, ensureLoaded, addItem } from '../store.js'
import { categories } from '../catalog.js'
import ItemForm from '../components/ItemForm.vue'

const router = useRouter()

onMounted(ensureLoaded)

const cats = computed(() => categories(items.value ?? []))

function onSave(item) {
  const id = addItem(item)
  router.push({ name: 'item', params: { id } })
}
</script>

<template>
  <main>
    <RouterLink to="/">← Back to Catalog</RouterLink>

    <h1>New Item</h1>

    <p v-if="status === 'loading' || status === 'idle'">
      Loading…
    </p>

    <p v-else-if="status === 'error'">
      Could not load the catalog.
    </p>

    <ItemForm
      v-else
      :cats="cats"
      @save="onSave"
    />
  </main>
</template>