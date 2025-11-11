<template>
  <section class="pb-20 v2-theme">
    <section class="flex flex-col bg-transparent">
      <section class="bg-white px-4 py-3 mb-1">
        <nut-textarea
          v-model="formData.content"
          class="px-0"
          placeholder="请输入内容的描述，成色等"
          type="text"
          :autosize="{ maxHeight: 150, minHeight: 90 }"
        />
        <UploadImage :limit="5" v-model:urls="formData.pics" />
      </section>
      <nut-cell-group>
        <CellItem title="定价方式" :hide-link="true">
          <nut-radio-group
            v-model="formData.priceType"
            direction="horizontal"
            class="flex-1"
          >
            <nut-radio :label="1">标价</nut-radio>
            <nut-radio :label="2">面议</nut-radio>
          </nut-radio-group>
        </CellItem>
        <CellItem title="设置价格">
          <nut-input
            v-model="formData.price"
            placeholder="请输入"
            :disabled="formData.priceType === 2"
            type="number"
            input-align="right"
            :border="false"
          />
        </CellItem>
      </nut-cell-group>
      <nut-cell-group>
        <CellItem title="品牌">
          <nut-input
            v-model="formData.brand"
            placeholder="请输入"
            type="text"
            input-align="right"
            :border="false"
          />
        </CellItem>
        <CellItem title="分类">
          <nut-input
            v-model="categoryName"
            placeholder="请选择"
            :border="false"
            input-align="right"
            type="text"
            readonly
            @click="showCategorySelector = true"
          />
          <CategorySelector
            v-model:visible="showCategorySelector"
            :categories="categories"
            :firstLevelId="firstLevelId"
            :thirdLevelId="thirdLevelId"
            @confirm="handleCategoryConfirm"
          />
        </CellItem>
      </nut-cell-group>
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
const formData = ref({
  content: "",
  pics: [],
  priceType: 1, // 默认标价
  price: "",
  brand: "",
  cateId: "",
  userName: "",
  phone: "",
});

// 图片上传
const updateUrls = (val) => {
  formData.value.pics = val;
};

// 手机号验证
const phoneValidator = (val) => {
  const telReg = /^1[3-9]\d{9}$/;
  if (!val) {
    return Promise.reject("请输入手机号");
  }
  if (!telReg.test(val)) {
    return Promise.reject("手机号格式不正确");
  }
  return Promise.resolve();
};

// 表单验证规则
const rules = {
  content: [{ required: true, message: "请输入内容描述" }],
  pics: [{ required: true, message: "请上传至少一张图片" }],
  priceType: [{ required: true, message: "请选择定价方式" }],
  price: [
    {
      required: true,
      message: "请输入价格",
      validator: (val) => {
        if (formData.value.priceType === "1" && !val) {
          return Promise.reject("请输入价格");
        }
        return Promise.resolve();
      },
    },
  ],
  cateId: [{ required: true, message: "请选择分类" }],
  userName: [{ required: true, message: "请输入联系人" }],
  phone: [
    { required: true, message: "请输入手机号", validator: phoneValidator },
  ],
};

// 分类选择相关
const showCategorySelector = ref(false);
const categories = ref([]);
const firstLevelId = ref(null);
const thirdLevelId = ref(null);
const categoryName = ref("");

const { params = {} } = useRouter();
const id = params.id;
const getIdleDetail = async () => {
  if (!id) return;

  try {
    const data = await request({
      url: "idleDetail",
      data: {
        id,
      },
    });
    formData.value = data;
    categoryName.value = data.cateText;
  } catch (error) {
    console.error("获取闲置商品详情失败", error);
  }
};
if (id) {
  getIdleDetail();
}
// 获取分类数据
const getCategories = async () => {
  try {
    const res = await request({
      url: "getBaseInfoList",
      data: {
        name: "ProductCate",
      },
    });
    categories.value = res.list || [];
    if (categories.value.length > 0) {
      firstLevelId.value = categories.value[0].id;
    }
  } catch (err) {
    console.error("获取分类失败", err);
  }
};

// 分类选择确认
const handleCategoryConfirm = (data) => {
  if (data) {
    firstLevelId.value = data.firstLevelId;
    thirdLevelId.value = data.thirdLevelId;
    formData.value.cateId = data.thirdLevelId;
    categoryName.value = data.thirdLevelName;
  }
};

// 验证表单数据
const validateForm = () => {
  if (!formData.value.content || formData.value.content.trim() === "") {
    Taro.showToast({ title: "请输入内容描述", icon: "none" });
    return false;
  }
  // 上传图片校验
  if (formData.value.pics.length === 0) {
    Taro.showToast({ title: "请上传至少一张图片", icon: "none" });
    return false;
  }

  if (formData.value.priceType === 1) {
    if (!formData.value.price) {
      Taro.showToast({ title: "请输入价格", icon: "none" });
      return false;
    }
    // 验证价格是否为有效数字
    if (
      Number.isNaN(Number(formData.value.price)) ||
      Number(formData.value.price) <= 0
    ) {
      Taro.showToast({ title: "请输入有效的价格", icon: "none" });
      return false;
    }
  }

  if (!formData.value.brand || formData.value.brand.trim() === "") {
    Taro.showToast({ title: "请输入品牌名称", icon: "none" });
    return false;
  }

  if (!formData.value.cateId) {
    Taro.showToast({ title: "请选择分类", icon: "none" });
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
      price:
        formData.value.priceType === 2
          ? undefined
          : Number(formData.value.price),
    };

    // 发送请求
    const res = await request({
      url: "publishIdle", // 需要在apiMap中添加
      method: "POST",
      data: submitData,
    });

    Taro.showToast({ title: "发布成功", icon: "success" });

    // 提交成功后跳转到我的闲置页面
    setTimeout(() => {
      Taro.navigateBack();
    }, 800);
  } catch (err) {
    console.error("提交失败", err);
    Taro.showToast({ title: "发布失败，请重试", icon: "none" });
  }
};
getCategories();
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
