
<script setup>
defineProps({
  items: { type: Array, required: true },
  selectedId: { type: Number, default: null }
})

const emit = defineEmits(['select'])
</script>

<template>
  <ul>
    <li
      v-for="item in items"
      :key="item.id"
      :class="{ selected: item.id === selectedId }"
      @click="emit('select', item.id)"
    >
      {{ item.name }} — {{ item.price }}
    </li>
  </ul>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}

li {
  padding: 0.4rem 0.6rem;
  cursor: pointer;
}

li:hover {
  background: #eee;
}

.selected {
  background: #cde;
  font-weight: bold;
}
</style>
