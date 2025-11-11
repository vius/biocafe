<template>
  <div class="p-3 pb-20 v2-theme">
    <div v-if="detail.id">
      <div class="bg-white p-2.5 rounded-lg mb-2">
        <section class="mb-2">
          <nut-tag
            size="12"
            type="primary"
            :color="detail.shopId ? '#EBF5FF' : '#EBFFFD'"
            :text-color="detail.shopId ? '#3F72FF' : '#00AD9F'"
            class="float-left mr-1 relative top-[2px]"
          >
            {{ detail.shopId ? "企业认证" : "个人认证" }}
          </nut-tag>
          <span class="text-base text-gray-700 whitespace-pre-wrap">{{
            detail.content
          }}</span>
        </section>
        <div
          class="flex justify-between items-center mb-2 font-bold text-black text-base"
        >
          <div class="text-2xl" v-if="detail.priceType === 1">
            ¥{{ detail.price }}
          </div>
          <div v-else>面议</div>
        </div>
        <div class="flex">
          <div class="text-gray-500 mr-4">
            品牌：<span class="text-black inline-block">{{
              detail.brand || "暂无"
            }}</span>
          </div>
          <div class="text-gray-500">
            分类：<span class="text-black inline-block">{{
              detail.cateText
            }}</span>
          </div>
        </div>
      </div>
      <img
        v-for="(url, index) in detail.pics"
        :key="index"
        :src="url"
        class="w-full object-cover rounded mb-1.5"
        mode="widthFix"
      />

      <!-- Action buttons at the bottom -->
      <div
        class="fixed bottom-0 left-0 right-0 bg-white p-3 pb-6 flex justify-between items-center shadow-lg border-t border-gray-100"
      >
        <div class="flex items-center mr-8">
          <section
            class="flex flex-col items-center ml-2 w-10"
            @click="handleReport"
            v-if="!isMine"
          >
            <image :src="JubaoPng" class="w-5 h-5" />
            <span class="text-gray-500 h-4 leading-4 mt-0.5">举报</span>
          </section>
          <button
            open-type="share"
            class="flex w-10 flex-col h-10 justify-center items-center bg-white !p-0 after:bg-white after:border-0"
          >
            <img :src="SharePng" class="w-5 h-5" />
            <span class="text-gray-500 h-4 leading-4 mt-0.5">分享</span>
          </button>
        </div>
        <div class="flex-1">
          <nut-button
            v-if="!isMine"
            type="primary"
            class="w-full text-white !rounded !text-sm"
            shape="square"
            block
            @click="handleWantClick"
            >我想要</nut-button
          >
          <nut-button
            v-else
            type="default"
            color="#f7f7f7"
            class="!rounded !text-sm !text-gray-800"
            shape="square"
            block
            @click="showActionSheet = true"
            >管理</nut-button
          >
        </div>
      </div>
    </div>

    <nut-action-sheet
      v-model:visible="showActionSheet"
      :menu-items="menuItems"
      @choose="choose"
      cancel-txt="取消"
    />
    <!-- Contact Popup -->
    <ContactPopup v-model:visible="showContactPopup" :contactInfo="detail" />
  </div>
</template>

<script setup>
// 路由获取id
import Taro, { useRouter, useShareAppMessage } from "@tarojs/taro";
import { ref, computed } from "vue";
import request from "@/utils/request";
import SharePng from "@/images/xianzhi/share.png";
import JubaoPng from "@/images/xianzhi/jubao.png";
import ContactPopup from "@/components/contact-popup/index.vue";

const { params = {} } = useRouter();
const id = params.id;
const detail = ref({
  address: "",
  brand: "",
  cateId: 0,
  cateText: "",
  content: "",
  createTime: 0,
  email: "",
  id: 0,
  phone: "",
  pics: [],
  price: 0,
  priceType: 0,
  remark: "",
  shopId: 0,
  shopName: "",
  status: 0,
  statusText: "",
  title: "",
  type: "",
  uid: 0,
  updateTime: 0,
  userName: "",
  weixin: "",
});
const getIdleDetail = async () => {
  if (!id) return;

  try {
    const data = await request({
      url: "idleDetail",
      data: {
        id,
      },
    });
    detail.value = data;
  } catch (error) {
    console.error("获取闲置商品详情失败", error);
  }
};
const isMine = computed(() => {
  return !!detail.value?.isMy;
});
const showActionSheet = ref(false);
const menuItems = computed(() => {
  const hasOnline = detail.value.status === 1;
  const actions = [
    {
      name: "编辑",
      command: "edit",
    },
    {
      name: hasOnline ? "下架" : "重新上架",
      command: hasOnline ? "offline" : "online",
    },
  ];
  return actions;
});
const choose = (action) => {
  const { command } = action;
  if (command === "edit") {
    Taro.redirectTo({
      url: `/xianzhi/publish/index?id=${id}`,
    });
    return;
  }
  changeStatus(command === "offline" ? 2 : 1);
};

const changeStatus = async (status) => {
  await request({
    url: "updateIdleStatus",
    method: "POST",
    data: {
      id: +id,
      status,
    },
  });
  Taro.showToast({
    title: status === 1 ? "上架成功" : "下架成功",
    icon: "success",
  });
  getIdleDetail();
};
useShareAppMessage(() => {
  return {
    title: detail.value.title || detail.value.content,
    path: `/pages/xianzhi/detail/index?id=${id}`,
    imageUrl: detail.value.pics[0],
  };
});

const showContactPopup = ref(false);
const handleWantClick = () => {
  showContactPopup.value = true;
};

const handleReport = () => {
  Taro.navigateTo({
    url: `/xianzhi/report/index?id=${id}`,
  });
};

if (id) {
  getIdleDetail();
}
</script>
