<template>
  <section class="flex flex-wrap justify-between">
    <section v-for="item in props.products" :ket="item.name"
      class="w-[162px] overflow-hidden rounded-t-md flex flex-col mb-4" @click="gotoProductDetailPage(item.id)">
      <img :src="item.image" alt="" class="w-full h-[92px]">
      <section class="text-section max-h-12">
        {{ item.name }}
      </section>
    </section>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { gotoProductDetailPage } from '@/hooks/navigate'
const props = defineProps({
  products: {
    type: Array,
    default: () => []
  }
})
</script>