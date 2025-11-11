<template>
  <div class="bg-[#6C81A4] rounded-2xl shadow-xl overflow-hidden p-12">
    <!-- 卡片头部 -->
    <!-- <div :class="headerClass"> -->
    <!-- </div> -->

    <div v-if="meeting" class="flex flex-col gap-7 text-white text-[40px]">
      <!-- 会议信息 -->
      <h2 class="font-bold text-white text-5xl flex items-center !mb-8">
        <Icon :name="iconName" size="lg" className="!mr-4" />
        {{ title }}
      </h2>
      <div class="flex items-center mb-4 gap-2">
        <Icon name="calendar" size="md" className="mr-2" />
        <span class="font-medium">预约人：</span>
        <h3 class="font-semibold">
          {{ meeting.name }}
        </h3>
      </div>

      <div class="flex items-center gap-2">
        <Icon name="calendar" size="md" className="mr-2" />
        <span class="font-medium">开始时间:</span>
        <span class="ml-1">{{ formatDateTime(meeting.beginTime) }}</span>
      </div>
      <div class="flex items-center gap-2">
        <Icon name="calendar" size="md" className="mr-2" />
        <span class="font-medium">结束时间:</span>
        <span class="ml-1">{{ formatDateTime(meeting.endTime) }}</span>
      </div>
      <div v-if="type === 'current'" class="flex items-center gap-2">
        <Icon name="calendar" size="md" className="mr-2" />
        <h4 class="">会议时长:</h4>
        <div class="">
          {{ Math.ceil((meeting.endTime - meeting.beginTime) / 3600) }} 小时
        </div>
      </div>

      <div v-else-if="type === 'next'" class="flex items-center gap-2">
        <Icon name="calendar" size="md" className="mr-2" />
        <h4 class="">距离开始:</h4>
        <div class="">
          {{ Math.ceil((meeting.beginTime - Date.now() / 1000) / 3600) }}
          小时后
        </div>
      </div>

      <div class="flex items-center gap-2">
        <Icon name="phone" size="md" className="mr-2" />
        <span class="font-medium">联系电话:</span>
        <span class="ml-1">{{ meeting.phone }}</span>
      </div>
    </div>

    <!-- 无会议状态 -->
    <div v-else class="text-center py-12">
      <Icon :name="emptyIconName" size="xl" className="mx-auto  mb-4" />
      <h3 class="font-medium mb-2">{{ emptyTitle }}</h3>
      <p class="">{{ emptyDescription }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import dayjs from "dayjs";
import Icon from "./Icon.vue";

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

interface Props {
  meeting?: MeetingData | null;
  type: "current" | "next";
  title: string;
  showStatus?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showStatus: true,
});

// 格式化时间
const formatDateTime = (timestamp: number) => {
  return dayjs(timestamp * 1000).format("MM月DD日 HH:mm");
};

const iconName = computed(() => {
  return props.type === "current" ? "clock" : "trendingUp";
});

const emptyIconName = computed(() => {
  return props.type === "current" ? "folder" : "check";
});

const emptyTitle = computed(() => {
  return props.type === "current" ? "暂无会议" : "暂无后续会议";
});

const emptyDescription = computed(() => {
  return props.type === "current"
    ? "当前时间段没有安排会议"
    : "今日后续时间段暂无安排";
});
</script>
