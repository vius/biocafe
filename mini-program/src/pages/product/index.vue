<template>
  <section>
    <section class="product-page-container">
      <ImageSwiper :images="detail.url" />
      <section class="p-4 bg-white">
        <p class="font-semibold text-[#333] text-xl">{{ detail.name }}</p>
        <section class="flex mt-3 items-start justify-start">
          <span class="font-normal text-[15px] mr-1 leading-7">规格</span>
          <section class="flex-wrap flex flex-1 gap-1">
            <span
              v-for="tag in detail.skuList"
              :key="tag.id"
              class="ml-1 bg-[#F3F3F3] rounded px-2 py-1.5 text-xs text-[#999999]"
              >{{ tag.name }}</span
            >
          </section>
        </section>
        <p
          class="rounded bg-[rgba(52,171,184,0.10)] py-1.5 px-2.5 flex items-center mt-3.5"
        >
          <img :src="PricePng" class="w-3.5 h-[15px] mr-1" />
          <span class="flex-1 text-[11px] text-[#34ACB9]">询问价格</span>
          <span class="xunjia-button" @click="xunjia">立即询价</span>
        </p>
      </section>
      <section class="mt-2.5 bg-white p-4 flex">
        <section
          class="max-w-[96px] max-h-[60px] flex justify-center items-center mr-2"
        >
          <img
            v-if="company.pic"
            :src="company.pic"
            class="h-full rounded"
            mode="aspectFit"
          />
        </section>
        <section class="flex-1 overflow-hidden pl-1 py-1">
          <span class="title-3">{{ company.name }}</span>
          <section class="mt-2">
            <span class="button-5 mr-2" @click="gotoCompany(2)">全部产品</span>
            <span class="button-5" @click="gotoCompany()">店铺主页</span>
          </section>
        </section>
      </section>
      <section class="mt-2.5 bg-white px-4 py-5">
        <p class="sub-title mb-2">基本信息</p>
        <p class="tilte-3 !font-normal !whitespace-pre-line">
          {{ detail.info }}
        </p>
      </section>
      <section class="mt-2.5 bg-white px-4 py-5">
        <p class="sub-title mb-4">产品介绍</p>
        <p class="tilte-3 !font-normal !whitespace-pre-line">
          {{ detail.detail }}
        </p>
      </section>
      <img
        v-for="url in detail.detailUrl"
        :key="url"
        :src="url"
        class="w-full mt-2.5"
        mode="widthFix"
        @click="previewImage({ urls: [url] })"
      />
    </section>
    <section
      class="fixed flex justify-between items-center bottom-0 left-0 right-0 h-[72px] bg-white py-3 px-4 box-border"
    >
      <button
        open-type="share"
        class="flex flex-col ml-2 justify-center w-8 items-center bg-white !p-0 after:bg-white after:border-0"
      >
        <img :src="SharePng" class="w-5 h-5" />
        <span class="text-sm mt-1.5">分享</span>
      </button>
      <section class="flex">
        <span class="button-1 button-1-light mr-2.5" @click="show = true"
          >电话联系</span
        >
        <span class="button-1 button-1-primary" @click="xunjia">在线询价</span>
      </section>
    </section>
  </section>
  <CopyPhone
    @close="show = false"
    v-if="show"
    :value="detail.connection"
  ></CopyPhone>
</template>

<script setup>
import ListItem from "./list-item.vue";
import PricePng from "@/images/product/price.png";
import SharePng from "@/images/product/share.png";
import { ref } from "vue";
import { Search } from "@nutui/icons-vue-taro";
import { useRouter, useShareAppMessage, previewImage } from "@tarojs/taro";
import { gotoXunjiaPage, gotoCompanyPage } from "@/hooks/navigate";
import CopyPhone from "@/components/copy-phone/index.vue";
import request from "@/utils/request";
import ImageSwiper from "@/components/image-swiper/index.vue";

const gotoCompany = (tab = 1) => {
  gotoCompanyPage(company.value.id, tab);
};
const { params = {} } = useRouter();
const id = +params.id;
const show = ref(false);
const detail = ref({});
const company = ref({});
useShareAppMessage(() => {
  return {
    title: detail.value.name,
    path: `/pages/product/index?id=${id}`,
    imageUrl: detail.value.url[0],
  };
});
const xunjia = () => {
  gotoXunjiaPage({
    spuId: id,
    spuName: detail.value.name,
    view: false,
  });
};
const getDetail = async () => {
  const res = await request({
    url: "getgoodsinfo",
    data: {
      spuId: id,
    },
  });
  const { goodsInfo = {}, shopInfo = {} } = res || {};
  detail.value = {
    ...goodsInfo,
    url: goodsInfo.url.split(","),
    detailUrl: goodsInfo.detailUrl.split(","),
  };
  company.value = shopInfo;
  console.log("goodsInfo", detail.value);
};
getDetail();
</script>

<style lang="less">
.product-page-container {
  padding: 0;
  padding-bottom: 72px !important;
  display: flex;
  flex-direction: column;

  .xunjia-button {
    line-height: 24px;
    width: 60px;
    height: 24px;
    background: linear-gradient(90deg, #57d3df 0%, #31a8b5 100%);
    border-radius: 4px 4px 4px 4px;
    font-weight: 500;
    font-size: 11px;
    color: #ffffff;
    text-align: left;
    font-style: normal;
    text-transform: none;
    text-align: center;
  }

  :deep(.h5-button) {
    background: none;
    border: none;
    outline: none;
    padding: 0;

    ::after {
      border: none;
      background-color: white;
    }
  }
}
</style>
