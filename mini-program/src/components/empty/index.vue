<template>
  <section class="w-full flex flex-col items-center justify-center mt-32">
    <img :src="EmptyPng" class="w-[105px] h-[112px]" />
    <p class="text-[#99A2B2] mt-7 text-base font-normal text-center">
      {{ props.description }}
    </p>
  </section>
</template>

<script setup>
import EmptyPng from "@/images/empty.png";
const props = defineProps({
  description: {
    type: String,
    default: "暂无内容",
  },
});
</script>
