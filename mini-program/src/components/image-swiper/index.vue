<template>
  <nut-swiper :auto-play="3000" @change="onChange">
    <nut-swiper-item
      v-for="(item, index) in props.images"
      :key="index"
      class="h-[150px] flex justify-center items-center"
    >
      <img
        :src="item"
        alt=""
        class="max-h-[150px]"
        draggable="false"
        mode="aspectFit"
      />
    </nut-swiper-item>
    <template #page>
      <div
        class="absolute left-2 bottom-2 bg-black bg-opacity-35 rounded-3xl w-10 h-6 text-white text-sm flex items-center justify-center"
      >
        {{ page }}/{{ props.images.length }}
      </div>
    </template>
  </nut-swiper>
</template>

<script setup>
const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
});
const page = ref(1);
const onChange = (index) => {
  page.value = index + 1;
};
</script>
