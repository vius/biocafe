<template>
  <!-- 日期和时钟 -->
  <div class="mt-6 text-white">
    <div class="flex flex-col gap-y-3 items-center justify-center">
      <!-- 时钟 -->
      <div class="text-center">
        <div class="text-5xl font-bold font-mono">
          {{ currentTime.format("HH:mm:ss") }}
        </div>
      </div>
      <div class="flex items-center text-3xl font-bold">
        <!-- 日期 -->
        <div class="">
          {{ currentTime.format("MM月DD日") }}
        </div>
        <div class="">
          {{ currentTime.format("dddd") }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import dayjs from "dayjs";
import Icon from "./Icon.vue";

// 当前时间
const currentTime = ref(dayjs());

// 更新当前时间
const updateCurrentTime = () => {
  currentTime.value = dayjs();
};

// 定时器
let timeInterval: number;

// 页面加载时启动定时器
onMounted(() => {
  // 启动时钟更新定时器，每秒更新一次
  timeInterval = setInterval(updateCurrentTime, 1000);
});

// 页面卸载时清理定时器
onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval);
  }
});
</script>
