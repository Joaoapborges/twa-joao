import { ref } from 'vue'
import { getJSON } from './api/getJSON.js'

export const items = ref(null)
export const status = ref('idle')
export const error = ref(null)

export async function load() {
  status.value = 'loading'
  error.value = null

  try {

  const get = await getJSON('/items.json')
  items.value = get
  status.value = 'ready'

  } catch (err) {
    status.value = 'error'
    error.value = err.message
  }
}

export function ensureLoaded() {
  if (items.value === null && status.value !== 'loading') {
    load()
  }
}

const nextId = () => Math.max(0, ...items.value.map((i) => i.id)) + 1


export function addItem(item) {
  const id = nextId()

  items.value.push({ id, ...item })

  return id
}


