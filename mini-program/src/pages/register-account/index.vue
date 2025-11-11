<template>
  <section class="px-2.5 py-1">
    <nut-form ref="formRef" :model-value="formData" :rules="rules">
      <nut-form-item label="企业名称" prop="shopId">
        <nut-input
          placeholder="请选择所属行业"
          v-model="selectCompanyName"
          :readonly="true"
          @click="show = true"
        ></nut-input>
        <SelectCompany v-if="show" @close="closePopup"></SelectCompany>
      </nut-form-item>
      <nut-form-item label="自定义" v-if="formData.shopId === -1">
        <nut-input
          v-model="formData.companyName"
          placeholder="请输入企业名称"
        />
      </nut-form-item>
      <nut-form-item prop="checked">
        <nut-checkbox v-model="checked">
          <p class="block">
            <span class="inline-block">已阅读并同意以下协议：</span>
            <span
              class="inline-flex text-blue-300"
              v-for="(item, index) in xieyi"
              :key="item.url"
              @click="(e) => xieyiClick(e, item.url)"
              >{{ item.name }}<span v-if="index === 0">、</span></span
            >
          </p>
        </nut-checkbox>
      </nut-form-item>
      <nut-form-item prop="button">
        <nut-button type="primary" @click="submit" :block="true"
          >提交</nut-button
        >
      </nut-form-item>
    </nut-form>
  </section>
</template>
<script setup>
import { ref, watch } from "vue";
import SelectCompany from "@/components/select-company/index.vue";
import request from "@/utils/request";
import { showToast } from "@tarojs/taro";
import { generateSign } from "@/utils";
import { gotoArticleDetailPage } from "@/hooks/navigate";
import { useUserState } from "@/hooks/useUserState";
const xieyiClick = (e, url) => {
  gotoArticleDetailPage(url);
  e.stopPropagation();
};
const { state, updateUserInfo } = useUserState();
const checked = ref(false);
const formData = ref({
  shopId: "",
  companyName: "",
});
const xieyi = [
  {
    name: "服务协议",
    url: "https://api.biocaftea.com/gotea/public/registration_agreement.html",
  },
  {
    name: "隐私协议",
    url: "https://api.biocaftea.com/gotea/public/privacy.html",
  },
];
const formRef = ref(null);
const show = ref(false);
const selectCompanyName = ref("");
const closePopup = (data) => {
  show.value = false;
  if (data) {
    formData.value.shopId = data.id;
    selectCompanyName.value = data.value;
  }
};

const rules = {
  shopId: [{ required: true, message: "请选择公司" }],
};
const submit = () => {
  if (formData.value.shopId === -1 && !formData.value.companyName) {
    showToast({
      title: "请输入企业名称",
      icon: "error",
    });
    return;
  }
  formRef.value?.validate().then(({ valid, errors }) => {
    if (valid) {
      if (!checked.value) {
        showToast({
          title: "请先勾选并同意相关协议",
          icon: "error",
        });
        return;
      }
      const companyName =
        formData.value.shopId === -1
          ? formData.value.companyName
          : selectCompanyName.value;
      request({
        url: "updateUserInfo",
        method: "POST",
        data: {
          companyName,
        },
      })
        .then((res) => {
          showToast({
            title: "公司信息补充成功",
            icon: "success",
          });
          state.value.companyName = companyName;
          navigateBack();
        })
        .catch((err) => console.log("Oh, error", err));
    }
  });
};
</script>
