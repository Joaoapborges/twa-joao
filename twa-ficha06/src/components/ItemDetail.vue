
<script setup>
defineProps({
  item: { type: Object, required: true }
})
</script>

<template>
  <section>
    <h2>{{ item.name }}</h2>
    <p>Price: {{ item.price }}</p>
    <p>Tags: {{ item.tags.join(', ') }}</p>
    <p>{{ item.details }}</p>
  </section>
</template>

<style scoped>
section {
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid #ccc;
}
</style>
