<template>
  <div v-if="detail.id" class="pb-20 v2-theme">
    <ImageSwiper :images="detail.pics" />
    <div class="p-2 px-3 bg-white gap-2.5 flex flex-col">
      <!-- 课程标题 -->
      <view class="text-base font-medium text-gray-900 truncate">{{
        detail.name
      }}</view>
      <div class="flex items-center p-y-2 text-base" @click="navigateToMap">
        <img class="w-4 h-4 mr-1" :src="LocationPng" />
        <span class="text-xs flex-1">{{
          detail.roomManageInfo ? detail.roomManageInfo.address : ""
        }}</span>
        <img class="w-2 h-2.5 mr-1" :src="ArrowPng" />
      </div>
      <view class="text-sm text-black line-clamp-1 h-6">
        <text class="font-bold text-[13px]">¥{{ detail.price }}/小时</text>
        <text class="text-[#737B8C] ml-2 text-xs"
          >可容纳{{ detail.numsName }}</text
        >
      </view>
    </div>

    <div class="p-4 bg-white mt-2">
      <h2 class="text-lg font-bold mb-2">预定说明</h2>
      <div class="text-gray-700 mb-3 whitespace-pre-wrap leading-5">
        {{ detail.remark }}
      </div>
    </div>
    <div
      class="fixed bottom-0 left-0 right-0 bg-white p-3 pb-6 flex justify-between items-center shadow-lg border-t border-gray-100"
    >
      <nut-button
        type="primary"
        class="w-full text-white !rounded !text-sm"
        shape="square"
        block
        @click="handleClick"
        >预定</nut-button
      >
    </div>
    <ContactPopup
      v-model:visible="showContactPopup"
      :contactInfo="detail.roomManageInfo"
      title="暂不支持线上预定，请线下联系工作人员"
    />
    <nut-popup
      v-model:visible="showMap"
      position="bottom"
      :overlay="false"
      :safe-area-inset-bottom="true"
      :close-on-click-overlay="false"
    >
      <MapComponent
        v-if="showMap"
        :latitude="detail.latitude"
        :longitude="detail.longitude"
        :address="detail.address"
        @close="showMap = false"
      />
    </nut-popup>
  </div>
</template>

<script setup>
// 路由获取id
import Taro, { useRouter } from "@tarojs/taro";
import { ref, computed } from "vue";
import request from "@/utils/request";
import { timeFormat } from "@/utils";
import ContactPopup from "@/components/contact-popup/index.vue";
import LocationPng from "@/images/location.png";
import ArrowPng from "@/images/arrow_right.png";
import { initEventAfterLogin } from "@/hooks/useInitEventAfterLogin";
import MapComponent from "@/components/map/index.vue";
import ImageSwiper from "@/components/image-swiper/index.vue";
const { params = {} } = useRouter();
const id = params.id || 11;
const detail = ref({});
const page = ref(1);
const onChange = (index) => {
  page.value = index + 1;
};
const getDetail = async () => {
  if (!id) return;

  try {
    const data = await request({
      url: "roomDetail",
      data: {
        id,
      },
    });
    const newDetail = Object.assign({}, detail.value, {
      ...data,
      pics: data.pic ? data.pic.split(",") : [],
    });
    detail.value = newDetail;
    const { roomManageInfo } = detail.value;
    if (!roomManageInfo) return;
    detail.value.address = roomManageInfo.address;
    const mapInfo = roomManageInfo.mapInfo
      ? JSON.parse(roomManageInfo.mapInfo)
      : null;
    if (mapInfo) {
      detail.value.latitude = mapInfo.latitude;
      detail.value.longitude = mapInfo.longitude;
    }
  } catch (error) {
    console.error("获取详情失败", error);
  }
};

const showContactPopup = ref(false);
const handleClick = () => {
  showContactPopup.value = true;
};
const showMap = ref(false);
const navigateToMap = () => {
  showMap.value = true;
};
initEventAfterLogin(getDetail);
</script>
