<template>
  <section class="pb-20 v2-theme">
    <section class="flex flex-col bg-transparent">
      <nut-cell-group>
        <CellItem title="项目名称" :require="true">
          <nut-input
            v-model="formData.title"
            placeholder="请输入"
            type="text"
            input-align="right"
            :border="false"
          />
        </CellItem>
        <CellItem title="项目分类">
          <nut-input
            v-model="cateText"
            placeholder="请选择"
            :border="false"
            input-align="right"
            type="text"
            readonly
            @click="showCategorySelector = true"
          />
          <CommonSinglePicker
            v-model:visible="showCategorySelector"
            :list="categories"
            :id="formData.cateId"
            @confirm="handleCategoryConfirm"
          />
        </CellItem>
      </nut-cell-group>
      <section class="bg-white px-4 py-3 mb-1">
        <p
          class="text-[#192234] text-sm font-medium leading-5 mb-3 show-require-star"
        >
          项目介绍
        </p>
        <nut-textarea
          v-model="formData.content"
          class="px-0"
          placeholder="请输入"
          type="text"
          :autosize="{ maxHeight: 150, minHeight: 90 }"
        />
        <UploadImage :limit="5" v-model:urls="formData.pics" />
      </section>
      <nut-cell-group>
        <CellItem title="联系人">
          <nut-input
            v-model="formData.userName"
            :border="false"
            input-align="right"
            placeholder="请输入"
            type="text"
          />
        </CellItem>
        <CellItem title="手机号">
          <nut-input
            v-model="formData.phone"
            :border="false"
            input-align="right"
            placeholder="请输入"
            type="number"
          />
        </CellItem>
        <CellItem title="微信号">
          <nut-input
            v-model="formData.weixin"
            :border="false"
            input-align="right"
            placeholder="请输入"
            type="text"
          />
        </CellItem>
        <CellItem title="邮箱">
          <nut-input
            v-model="formData.email"
            :border="false"
            input-align="right"
            placeholder="请输入"
            type="text"
          />
        </CellItem>
      </nut-cell-group>
    </section>

    <!-- 固定底部的发布按钮 -->
    <div class="fixed-bottom-button">
      <section type="primary" @click="submit" :block="true">发布</section>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import UploadImage from "@/components/upload-image/index.vue";
import CategorySelector from "@/components/category-selector/index.vue";
import CellItem from "@/components/cell-item/index.vue";
import request from "@/utils/request";
import Taro, { useRouter } from "@tarojs/taro";
import CommonSinglePicker from "@/components/common-single-picker/index.vue";
const router = useRouter();
const { params = {} } = router;
const id = +params.id;
const formData = ref({
  title: "",
  cateId: "",
  content: "",
  pics: [],
  userName: "",
  phone: "",
  weixin: "",
  email: "",
});
// 分类选择相关
const showCategorySelector = ref(false);
const categories = ref([]);
const cateText = ref("");
const getProjectDetail = async () => {
  const data = await request({
    url: "projectDetail",
    data: {
      id,
    },
  });
  formData.value = data;
  cateText.value = data.cateText;
};
if (id) {
  getProjectDetail();
}
// 图片上传
const updateUrls = (val) => {
  formData.value.pics = val;
};
// 获取分类数据
const getProjectClassList = async () => {
  const { list = [] } = await request({
    url: "getBaseInfoList",
    data: {
      name: "ProjectCate",
    },
  });
  categories.value = list;
};
getProjectClassList();

// 分类选择确认
const handleCategoryConfirm = (data) => {
  if (data) {
    formData.value.cateId = data.id;
    cateText.value = data.value;
  }
};

// 验证表单数据
const validateForm = () => {
  if (!formData.value.title || formData.value.title.trim() === "") {
    Taro.showToast({ title: "请输入项目名称", icon: "none" });
    return false;
  }

  if (!formData.value.cateId) {
    Taro.showToast({ title: "请选择项目分类", icon: "none" });
    return false;
  }
  if (!formData.value.content || formData.value.content.trim() === "") {
    Taro.showToast({ title: "请输入内容描述", icon: "none" });
    return false;
  }

  if (!formData.value.userName || formData.value.userName.trim() === "") {
    Taro.showToast({ title: "请输入联系人", icon: "none" });
    return false;
  }

  if (!formData.value.phone) {
    Taro.showToast({ title: "请输入手机号", icon: "none" });
    return false;
  }

  const telReg = /^1[3-9]\d{9}$/;
  if (!telReg.test(formData.value.phone)) {
    Taro.showToast({ title: "手机号格式不正确", icon: "none" });
    return false;
  }

  return true;
};

// 提交表单
const submit = async () => {
  // 先验证表单数据
  if (!validateForm()) {
    return;
  }

  try {
    const submitData = {
      ...formData.value,
    };
    const res = await request({
      url: "publishProject", // 需要在apiMap中添加
      method: "POST",
      data: submitData,
    });
    Taro.showToast({ title: "发布成功", icon: "success" });
    setTimeout(() => {
      Taro.navigateBack();
    }, 800);
  } catch (err) {
    console.error("提交失败", err);
    Taro.showToast({ title: "发布失败，请重试", icon: "none" });
  }
};
</script>

<style lang="less">
.v2-theme {
  --nut-cell-color: black;
  --nut-cell-title-font: 14px;
  --nut-cell-desc-color: #333;
}
.nut-textarea {
  padding: 0;
}

.h5-view .nut-input {
  padding: 0;
}
.fixed-bottom-button {
  position: fixed;
  bottom: 24px;
  left: 0;
  right: 0;
  padding: 10px 20px;
  background-color: transparent;
  z-index: 100;

  section {
    background-color: #5c92ff !important;
    border-color: #5c92ff !important;
    height: 38px;
    font-size: 16px;
    border-radius: 4px;
    line-height: 38px;
    text-align: center;
    color: white;
  }
}
</style>
