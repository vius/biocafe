<template>
  <section class="w-[172px] overflow-hidden rounded-t-md flex flex-col mb-4 bg-white"
    @click="gotoProductDetailPage(props.value.spuId)">
    <section class="w-full h-[102px] overflow-hidden flex items-center justify-center">
      <img :src="props.value.url" alt="" class="max-w-full max-h-full object-contain" mode="aspectFit">
    </section>
    <section class="p-2">
      <p class="title-2">{{ props.value.name }}</p>
      <section class="flex items-center mt-1">
        <p class="title-4 flex-shrink-0 mr-1">点击量：{{ props.value.cntNum }}</p>
        <section class="flex overflow-hidden gap-1 items-center flex-1">
          <p class="title-4 overflow-hidden text-ellipsis whitespace-nowrap flex-1 text-right"
            @click="gotoCompanyPage(props.value.shopId)">
            {{ props.value.shopName }}
          </p>
          <img :src="Arrow" alt="" class="w-2 h-2">
        </section>
      </section>
    </section>
  </section>
</template>

<script setup>
import { gotoProductDetailPage, gotoCompanyPage } from '@/hooks/navigate'
import Arrow from '@/images/wode/arrow_right.png'
const props = defineProps(['value'])
</script>