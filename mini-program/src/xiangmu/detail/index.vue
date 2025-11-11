<template>
  <div class="project-detail box-border">
    <!-- Title Section -->
    <div class="title-section p-4 bg-white rounded">
      <h1 class="text-lg leading-6 font-medium text-gray-900 line-clamp-2 mb-2">
        {{ detail.title }}
      </h1>
      <div class="flex items-center mt-2">
        <nut-tag
          size="12"
          type="primary"
          :color="detail.shopId ? '#EBF5FF' : '#EBFFFD'"
          :text-color="detail.shopId ? '#3F72FF' : '#00AD9F'"
          class="float-left mr-1"
        >
          {{ detail.shopId ? "企业认证" : "个人认证" }}
        </nut-tag>
        <span class="text-gray-500 text-sm ml-2"
          >分类：{{ detail.cateText }}</span
        >
      </div>
    </div>

    <!-- Project Introduction -->
    <div class="py-3 bg-white rounded mt-2">
      <h2 class="text-base font-medium mb-2 px-4">项目介绍</h2>
      <div class="text-gray-700 text-sm whitespace-pre-wrap px-4">
        {{ detail.content }}
      </div>
      <img
        v-for="(url, index) in detail.pics"
        :key="index"
        :src="url"
        class="w-full object-cover rounded mt-2"
        mode="widthFix"
      />
    </div>

    <!-- Bottom Action Button -->
    <div class="fixed bottom-0 left-0 right-0 p-3 pb-6 bg-white border-t">
      <button
        class="w-full bg-[#4080FF] text-white py-2 rounded text-base"
        @click="handleClick"
      >
        了解更多
      </button>
    </div>
    <ContactPopup
      v-model:visible="showContactPopup"
      :contactInfo="detail"
      title="请线下联系工作人员了解"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
const showContactPopup = ref(false);
import ContactPopup from "@/components/contact-popup/index.vue";
import request from "@/utils/request";
import { useRouter } from "@tarojs/taro";
const { params = {} } = useRouter();
const id = params.id;
const handleClick = () => {
  showContactPopup.value = true;
};

const detail = ref({
  title: "",
  shopId: 0,
  shopName: "",
  cateText: "",
  content: "",
  phone: "",
  userName: "",
  weixin: "",
  email: "",
  pics: [],
});

const getProjectDetail = async () => {
  const data = await request({
    url: "projectDetail",
    data: {
      id,
    },
  });
  detail.value = data;
};
getProjectDetail();
</script>

<style>
.project-detail {
  padding: 12px;
  padding-bottom: 90px;
}

.project-images img {
  max-height: 300px;
}
</style>
