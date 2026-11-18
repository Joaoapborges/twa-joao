
<script setup>
import { reactive, computed } from 'vue'

defineProps({
  cats: { type: Array, required: true }
})

const emit = defineEmits(['save'])

const empty = {
  name: '',
  category: '',
  price: null,
  tags: ''
}

const form = reactive({ ...empty })

const errors = computed(() => {
  const e = {}

  if (form.name.length < 3) {
    e.name = 'Pelo menos 3 caracteres'
  }

  if (!form.category) {
    e.category = 'Escolhe uma categoria'
  }

  if (!(form.price > 0)) {
    e.price = 'O preço tem de ser superior a zero'
  }

  return e
})

const isValid = computed(() =>
  Object.keys(errors.value).length === 0
)

function submit() {
  if (!isValid.value) return

  const tags = form.tags
    .split(',')
    .map(tag => tag.trim())
    .filter(Boolean)

  emit('save', {
    name: form.name,
    category: form.category,
    price: form.price,
    tags
  })

  Object.assign(form, empty)
}
</script>

<template>
  <form @submit.prevent="submit">
    <label for="name">Name:</label>
    <input
      id="name"
      v-model.trim="form.name"
      required
      minlength="3"
    />
    <small v-if="errors.name">{{ errors.name }}</small>

    <label for="category">Category:</label>
    <select id="category" v-model="form.category" required>
      <option value="">Escolhe uma categoria</option>
      <option v-for="c in cats" :key="c" :value="c">
        {{ c }}
      </option>
    </select>
    <small v-if="errors.category">{{ errors.category }}</small>

    <label for="price">Price:</label>
    <input
      id="price"
      v-model.number="form.price"
      type="number"
      min="0"
      step="0.01"
      required
    />
    <small v-if="errors.price">{{ errors.price }}</small>

    <label for="tags">Tags:</label>
    <input
      id="tags"
      v-model.trim="form.tags"
      placeholder="Tags separadas por vírgulas"
    />

    <button type="submit" :disabled="!isValid">
      Save
    </button>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 350px;
  margin-top: 1rem;
}

small {
  color: crimson;
}
</style>
