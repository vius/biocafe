<script setup>
import { ref } from "vue";
import { IconFont } from "@nutui/icons-vue-taro";
import CommonTabs from "@/components/common-tabs/index.vue";
import request from "@/utils/request";
const emit = defineEmits(["change"]);
const cateList = ref([{ label: "全部", value: 0 }]);
const changeTab = (tab) => {
	emit("change", tab);
};
const getProjectClassList = async () => {
	const { list = [] } = await request({
		url: "getBaseInfoList",
		data: {
			name: "ProjectCate",
		},
	});
	const newList = list.map((item) => {
		return {
			label: item.value,
			value: item.id,
		};
	});
	cateList.value.push(...newList);
};
getProjectClassList();
</script>

<template>
  <div class="category-container flex text-sm items-center">
    <CommonTabs :list="cateList" @change="changeTab"/>
  </div>
</template>

<style lang="less">
</style>
