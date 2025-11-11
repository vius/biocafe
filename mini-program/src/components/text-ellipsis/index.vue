<template>
  <p class="whitespace-nowrap overflow-hidden text-ellipsis">
    <slot></slot>
  </p>
</template>

<script setup>
const props = defineProps(['value'])
</script>