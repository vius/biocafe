<template>
  <section class="company-page-container">
    <section class="mt-2 bg-white p-4 flex justify-center items-center">
      <img v-if="detail.pic" :src="detail.pic" class="w-[90px] rounded" mode="widthFix">
      <section class="flex-1 overflow-hidden pl-4 py-2">
        <span class="title-2">{{ detail.name }}</span>
        <section class="mt-4">
          <button open-type="share"
            class="button-5 !flex w-24 justify-center items-center m-0 bg-white !p-0 after:bg-white after:border-0">
            <Share color="#34ACB9" class="w-4 h-4 mr-1.5"></Share>
            <span class="text-sm">分享店铺</span>
          </button>
        </section>
      </section>
    </section>
    <section>
    </section>
    <section class="mt-2.5 bg-white px-4 py-5">
      <p class="sub-title mb-4">经营范围</p>
      <p class="tilte-3 !font-normal whitespace-pre-line">{{ detail.scope }}</p>
    </section>
    <nut-tabs v-model="activeTab" background="white" class="mt-3" size="large" @change="change">
      <nut-tab-pane title="公司介绍" :pane-key="1">
        <section v-if="activeTab == 1">
          <section class="bg-white">
            <p class="sub-title !text-sm mb-4">公司简介</p>
            <p class="tilte-3 !font-normal whitespace-pre-line">{{ detail.detail }}</p>
          </section>
          <section class="mt-3 bg-white">
            <p class="sub-title !text-sm mb-4">营业执照</p>
            <img v-for="url in detail.licenseUrl" :key="url" :src="url" class="w-full mt-2.5">
          </section>
        </section>
      </nut-tab-pane>
      <nut-tab-pane title="全部产品" :pane-key="2">
        <AllProducts v-if="activeTab == 2" :products="products"></AllProducts>
      </nut-tab-pane>
      <nut-tab-pane title="联系我们" :pane-key="3">
        <Contact v-if="activeTab == 3" :value="detail.connection"></Contact>
      </nut-tab-pane>
    </nut-tabs>
  </section>
</template>

<script setup>
import SharePng from "@/images/product/share.png";
import { ref } from "vue";
import { Search } from "@nutui/icons-vue-taro";
import { useRouter, useShareAppMessage } from "@tarojs/taro";
import AllProducts from "./all-products.vue";
import Contact from "./contact.vue";
import { Share } from "@nutui/icons-vue-taro";
import request from "@/utils/request";
const { params = {} } = useRouter();
const id = +params.id;
const tab = +params.tab;
const activeTab = ref(tab);
const change = () => {
	console.log("activeTab", activeTab.value);
};
const detail = ref({});
const products = ref([]);
useShareAppMessage(() => {
	return {
		title: detail.value.name,
		path: `/pages/company/index?id=${id}&tab=1`,
		imageUrl: detail.value.pic,
	};
});
const getAllProducts = async () => {
	const res = await request({
		url: "getgoodslist",
		data: {
			shopId: id,
			pn: 1,
			rn: 100,
		},
	});
	products.value = (res.list || []).map((item) => {
		return {
			image: item.url ? item.url.split(",")[0] : "",
			id: item.id,
			name: item.name,
		};
	});
};
const getData = () => {
	request({
		url: "getshopinfo",
		data: {
			id,
		},
	})
		.then((res = {}) => {
			detail.value = {
				...res,
				licenseUrl: res.licenseUrl.split(","),
			};
		})
		.catch((err) => console.log("Oh, error", err));
};
getData();
getAllProducts();
</script>

<style lang="less">
.company-page-container {
  padding: 0;
  display: flex;
  flex-direction: column;

  .nut-tabs__titles-item__text {
    font-size: 15px !important;
  }
}
</style>