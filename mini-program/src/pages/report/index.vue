<template>
  <ListComponent
    enable-flex
    :list-data="items"
    :is-refreshing="isRefreshing"
    @refresh="handleRefresh(true)"
    :is-loading-more="isLoadingMore"
    :has-no-more="noMoreData"
    @loadmore="handleLoadMore"
    :containerHeight="24"
    class="flex-1"
  >
    <section class="flex flex-col gap-y-2 py-2 px-3">
      <section
        class="w-full bg-white rounded-lg overflow-hidden p-3 box-border"
        v-for="item in items"
        :key="item.id"
      >
        <section class="flex justify-between items-center mt-2">
          <view class="text-base font-medium text-gray-800 truncate">
            {{ item.ugcTitle }}
          </view>
          <nut-tag v-if="item.replyStatus === 1" type="warning">
            未处理
          </nut-tag>
          <nut-tag v-if="item.replyStatus === 2" type="success">
            已处理
          </nut-tag>
        </section>
        <view class="text-sm text-[#192234] line-clamp-2 my-2 leading-5">{{
          item.content
        }}</view>
        <section class="flex justify-between items-center mt-2">
          <view class="text-[#99A2B2] text-xs"
            >{{ timeFormat(item.createTime) }} 举报</view
          >
          <section
            v-if="item.replyStatus === 2"
            class="btn-default"
            @click="viewReplyResult(item)"
          >
            查看结果
          </section>
        </section>
      </section>
      <Empty v-if="items.length === 0" />
    </section>
  </ListComponent>

  <!-- 处理结果弹窗 -->
  <nut-popup
    v-model:visible="replyPopupVisible"
    position="bottom"
    round
    :close-on-click-overlay="true"
    @click-overlay="closeReplyPopup"
    @click-close-icon="closeReplyPopup"
    :style="{ height: 'auto' }"
  >
    <div class="reply-popup">
      <div class="header relative">
        <div class="title font-base">处理结果</div>
        <div class="close-icon text-sm" @click="closeReplyPopup">×</div>
      </div>
      <div class="content p-4 py-[18px]">
        <div class="reply-content">
          {{ currentReply }}
        </div>
      </div>
    </div>
  </nut-popup>
</template>

<script setup>
import { ref, watch, computed, onMounted } from "vue";
import Taro from "@tarojs/taro";
import ListComponent from "@/components/list/index.vue";
import request from "@/utils/request";
import Empty from "@/components/empty/index.vue";
import { useList } from "@/hooks/useList";
import { timeFormat } from "@/utils";
import { gotoProjectPublishPage } from "@/hooks/navigate";

const {
  items,
  handleRefresh,
  handleLoadMore,
  noMoreData,
  isRefreshing,
  isLoadingMore,
} = useList("myReportList", {});

// 处理结果弹窗相关状态
const replyPopupVisible = ref(false);
const currentReply = ref("");

// 查看处理结果
const viewReplyResult = (item) => {
  currentReply.value = item.reply;
  replyPopupVisible.value = true;
};

// 关闭处理结果弹窗
const closeReplyPopup = () => {
  replyPopupVisible.value = false;
};
</script>

<style lang="less">
.reply-popup {
  background-color: #f7f7f7;
  padding: 0 16px 24px 16px;
  color: #192234;

  .header {
    position: relative;
    text-align: center;
    padding: 16px 0;
    font-size: 16px;
    font-weight: bold;

    .close-icon {
      position: absolute;
      right: 0;
      top: 9px;
      font-size: 20px;
      color: #999;
    }
  }

  .content {
    margin-bottom: 12px;
    background-color: #fff;
    border-radius: 12px;

    .reply-content {
      font-size: 15px;
      line-height: 1.5;
      color: #192234;
      padding: 4px 0;
    }
  }

  .footer {
    padding: 0;

    .confirm-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 48px;
      background-color: #5c92ff;
      color: white;
      font-size: 16px;
      border-radius: 8px;
      border: none;
    }
  }
}
</style>
