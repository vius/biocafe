<template>
  <div class="w-[355px] h-[126px] bg-white box-border mt-2  rounded-xl  flex p-3 py-[13px]">
    <div class="flex-1 pr-4">
      <h1 class="text-base font-bold text-gray-800 mb-1.5 leading-4">
        {{ props.value.title }}
      </h1>
      <p class="text-[13px] text-gray-600 mb-2 leading-4 h-8">
        {{ props.value.desc }}
      </p>

      <div class="flex flex-nowrap gap-1 mb-2 overflow-auto">
        <span v-for="tag in props.value.tags" :key="tag" class="bg-[rgba(74, 196, 208, 0.10)] text-[#4AC4D0] rounded-xl text-[10px]">
          #{{ tag }}
        </span>
      </div>

      <div class="text-gray-400 text-[11px]">
        更新时间： {{ props.value.time }}
      </div>
    </div>

    <div class="w-[112px] h-[100px] flex-shrink-0">
      <img :src="props.value.pic" class="w-full h-full object-cover rounded-lg" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps(['value'])
</script>