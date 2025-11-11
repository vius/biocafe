<template>
  <scroll-view
    class="list-container !px-0 flex gap-8"
    :scroll-y="true"
    :refresher-enabled="true"
    :refresher-triggered="isRefreshing"
    refresher-background="#f5f5f5"
    @refresherrefresh="onRefresh"
    @scrolltolower="onLoadMore"
    :style="{ maxHeight: caculateHeight, height: caculateHeight }"
  >
    <slot></slot>
    <section class="text-center leading-6 text-gray-500 pb-2">
      <div v-if="props.isLoadingMore" class="load-more-indicator">
        <slot name="loadmore">
          <div class="default-loadmore w-full">加载更多...</div>
        </slot>
      </div>

      <div v-if="props.hasNoMore && props.page > 1" class="no-more">
        <slot name="nomore">
          <div
            class="default-nomore w-full text-center leading-6 text-gray-500"
          >
            没有更多了
          </div>
        </slot>
      </div>
    </section>
  </scroll-view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  page: {
    type: Number,
    default: 1,
  },
  // 是否正在刷新
  isRefreshing: {
    type: Boolean,
    default: false,
  },
  // 是否正在加载更多
  isLoadingMore: {
    type: Boolean,
    default: false,
  },
  // 是否没有更多数据
  hasNoMore: {
    type: Boolean,
    default: false,
  },
  // 容器高度，默认为100vh
  containerHeight: {
    type: Number,
    default: 360,
  },
});
const containerHeight = inject("containerHeight");
const caculateHeight = computed(() => {
  const h = containerHeight ? containerHeight : props.containerHeight;
  return `calc(100vh - ${h}px)`;
});
const emit = defineEmits(["refresh", "loadmore"]);

const onRefresh = () => {
  if (props.isRefreshing) return;
  emit("refresh");
};

const onLoadMore = () => {
  if (props.isLoadingMore || props.hasNoMore) return;
  emit("loadmore");
};
</script>

<style scoped>
.list-container {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.refresh-indicator,
.load-more-indicator,
.no-more {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 0;
  color: #999;
  font-size: 14px;
}

.list-item {
  width: 100%;
  /* 不定高，由内容决定 */
}
</style>
