<template>
  <div v-if="detail.id" class="pb-20 v2-theme">
    <ImageSwiper :images="detail.headPics" />
    <div class="p-4 py-3 bg-white">
      <!-- 课程标题 -->
      <h1 class="text-lg font-bold mb-2">{{ detail.title }}</h1>
      <p class="text-gray-500 text-sm leading-4">{{ detail.info }}</p>
      <!-- 位置和学习人数 -->
      <div class="flex items-center justify-between text-gray-500 mt-2 w-full">
        <div class="flex items-center mr-4">
          <img class="w-3 h-3 mr-1" :src="LocationPng" />
          <span class="ml-1">{{ detail.cityText || "北京" }}</span>
        </div>
        <span class="ml-1">{{ detail.initRegNum || 0 }}人已学习</span>
      </div>
    </div>

    <div class="p-4 bg-white mt-2">
      <!-- 课程详情 -->
      <h2 class="text-lg font-bold mb-2">课程详情</h2>
      <div class="text-gray-700 mb-3">
        {{ detail.content || detail.info }}
      </div>

      <!-- 课程亮点 -->
      <h2 class="text-lg font-bold mb-2 mt-5">课程亮点</h2>
      <div class="text-gray-700">
        {{ detail.feature || "暂无课程亮点" }}
      </div>

      <!-- 荣誉证书 -->
      <h2 class="text-lg font-bold mb-2 mt-3"></h2>
      <img
        v-for="item in detail.pics"
        :key="item"
        :src="item"
        alt=""
        class="w-full"
        mode="widthFix"
      />
      <!-- 培训地点 -->
      <h2 class="text-lg font-bold mb-2 mt-5">培训地点</h2>
      <div class="text-gray-700">
        {{ detail.address || "暂无地址信息" }}
      </div>

      <!-- 课程场次 -->
      <h2 class="text-lg font-bold mb-2 mt-5">课程场次</h2>
      <div
        v-if="detail.sessionList && detail.sessionList.length > 0"
        class="border border-solid border-gray-200 rounded flex flex-col justify-center items-center py-4"
      >
        <div
          v-for="(session, index) in detail.sessionList"
          :key="index"
          class="py-2 border-b border-gray-200 last:border-0"
        >
          <div class="text-gray-700">
            {{ timeFormat(session.startTime) }} -
            {{ timeFormat(session.stopTime) }}
          </div>
        </div>
      </div>
      <div v-else class="text-gray-500">暂无场次信息</div>
    </div>

    <!-- Action buttons at the bottom -->
    <div
      class="fixed bottom-0 left-0 right-0 bg-white p-3 pb-6 flex justify-between items-center shadow-lg border-t border-gray-100"
    >
      <div class="flex items-center mr-8">
        <section
          class="flex flex-col items-center ml-2 w-10"
          @click="handleServiceClick"
        >
          <image :src="ServicePng" class="w-5 h-5" />
          <span class="text-gray-500 h-4 leading-4 mt-0.5">客服</span>
        </section>
      </div>
      <div class="flex-1">
        <nut-button
          v-if="!detail.isReg"
          type="primary"
          class="w-full text-white !rounded !text-sm"
          shape="square"
          block
          @click="handleRegCourse"
          >我要预约</nut-button
        >
        <nut-button
          v-else
          type="default"
          color="#f7f7f7"
          class="!rounded !text-sm !text-gray-800"
          shape="square"
          block
          >已预约</nut-button
        >
      </div>
      <ContactPopup v-model:visible="showContactPopup" :contactInfo="detail" />
      <RegistrationForm
        v-model:visible="showRegistrationForm"
        :courseId="id"
        :sessionList="detail.sessionList || []"
        @success="handleRegSuccess"
      />
    </div>
  </div>
</template>

<script setup>
// 路由获取id
import Taro, { useRouter } from "@tarojs/taro";
import { ref, computed } from "vue";
import request from "@/utils/request";
import { timeFormat } from "@/utils";
import ServicePng from "@/images/service.png";
import ContactPopup from "@/components/contact-popup/index.vue";
import LocationPng from "@/images/location-gray.png";
import { initEventAfterLogin } from "@/hooks/useInitEventAfterLogin";
import RegistrationForm from "./components/RegistrationForm.vue";
import ImageSwiper from "@/components/image-swiper/index.vue";

const { params = {} } = useRouter();
const id = +params.id;
const detail = ref({
  status: 0,
  statusText: "",
  cityId: 0,
  cityText: "",
  address: "",
  title: "",
  info: "",
  content: "",
  feature: "",
  pics: [],
  headPics: [],
  initRegNum: 0,
  cateId: 0,
  cateText: "",
  sessionList: [],
});
const page = ref(1);
const onChange = (index) => {
  page.value = index + 1;
};
const getCourseDetail = async () => {
  if (!id) return;

  try {
    const data = await request({
      url: "courseDetail",
      data: {
        id,
      },
    });
    const newDetail = Object.assign({}, detail.value, data);
    detail.value = newDetail;
  } catch (error) {
    console.error("获取课程详情失败", error);
  }
};

const showContactPopup = ref(false);
const showRegistrationForm = ref(false);

const handleServiceClick = () => {
  showContactPopup.value = true;
};

const handleRegCourse = () => {
  showRegistrationForm.value = true;
};

const handleRegSuccess = () => {
  // Refresh course detail to update registration status
  getCourseDetail();
  Taro.showToast({
    title: "报名成功",
    icon: "success",
  });
};

initEventAfterLogin(getCourseDetail);
</script>
