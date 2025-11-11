<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import Icon from "./components/Icon.vue";
import DateTimeClock from "./components/DateTimeClock.vue";
import MeetingCard from "./components/MeetingCard.vue";

// 设置dayjs为中文
dayjs.locale("zh-cn");

// 获取url params中id
const id = new URLSearchParams(window.location.search).get("id");

// 响应式数据
const roomName = ref("星河");
const loading = ref(true);
const error = ref("");

// 会议数据类型定义
interface MeetingData {
  id: number;
  beginTime: number;
  endTime: number;
  name: string;
  phone: string;
  status: number;
  roomSkuId: number;
  createTime: number;
  updateTime: number;
}

const currentMeeting = ref<MeetingData | null>(null);
const nextMeeting = ref<MeetingData | null>(null);

// 定时器
let dataFetchInterval: number;

// 清除数据获取定时器
const clearDataFetchInterval = () => {
  if (dataFetchInterval) {
    clearTimeout(dataFetchInterval);
  }
};

// 设置下次数据获取
const scheduleNextFetch = (delay: number) => {
  clearDataFetchInterval();
  dataFetchInterval = setTimeout(() => {
    fetchMeetingData();
  }, delay);
};

// 获取会议数据
const fetchMeetingData = async () => {
  try {
    loading.value = false;
    error.value = "";

    const res = await fetch(`/gotea/room/roomorderlist?roomId=${id}`);
    if (res.ok) {
      const { errNo, errMsg, data = {} } = await res.json();
      if (errNo === 0) {
        const { current, next } = data;
        currentMeeting.value = current || null;
        nextMeeting.value = next || null;
        console.log("current", current, "next", next);

        // 请求成功，60秒后再次获取数据
        scheduleNextFetch(60 * 1000);
      } else {
        error.value = errMsg || "获取数据失败";
        // 请求失败，10秒后重试
        scheduleNextFetch(10 * 1000);
      }
    } else {
      error.value = "网络请求失败";
      // 网络请求失败，10秒后重试
      scheduleNextFetch(10 * 1000);
    }
  } catch (err) {
    error.value = "获取数据时发生错误";
    console.error("Error fetching meeting data:", err);
    // 发生异常，10秒后重试
    scheduleNextFetch(10 * 1000);
  } finally {
    loading.value = false;
  }
};

// 页面加载时获取数据
onMounted(() => {
  fetchMeetingData();
});

// 页面卸载时清理定时器
onUnmounted(() => {
  clearDataFetchInterval();
});
const retry = () => {
  window.location.reload();
};
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#4E547F] p-8 py-10">
    <!-- 页面标题 -->
    <div class="flex mb-8 items-center border-b border-white pb-8">
      <!-- 日期和时钟组件 -->
      <DateTimeClock class="flex-1 box-border" />
      <h1 class="text-8xl text-center font-bold text-white mb-2 flex-2">
        {{ roomName }}
      </h1>
      <!-- 刷新按钮 -->
      <div class="flex justify-end pr-6 mt-8 flex-1">
        <button
          @click="retry"
          class="px-6 py-3 text-white rounded-xl font-medium text-4xl flex items-center gap-3"
        >
          <Icon name="refresh" size="lg" className="inline-block mr-2" />
          刷新数据
        </button>
      </div>
    </div>

    <!-- 主要内容 -->
    <div v-if="!error" class="w-full flex-1 grid grid-cols-2 gap-8 !mt-8">
      <!-- 当前会议 -->
      <MeetingCard :meeting="currentMeeting" type="current" title="当前会议" />

      <!-- 下一个会议 -->
      <MeetingCard :meeting="nextMeeting" type="next" title="下一个会议" />
    </div>
  </div>
  <!-- 错误状态 -->
  <div
    v-if="error"
    class="fixed top-0 bottom-0 left-0 right-0 z-50 bg-red-50 items-center flex justify-center flex-col text-5xl"
  >
    <div class="text-red-600 font-medium">获取数据失败</div>
    <button
      @click="retry"
      class="!mt-8 p-4 px-8 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
    >
      刷新
    </button>
  </div>
</template>

<style scoped></style>
