<script setup>
import SelectMultipleHangye from "@/components/common-menu-single-select/index.vue";
import request from "@/utils/request";
const emit = defineEmits(["change"]);
const closePopup = (target, data, targetRef) => {
  targetRef.toggle();
  if (target && data) {
    Object.assign(target, data);
  }
  emit("change", {
    cityId: cityInfo.value.id,
    cateId: cateInfo.value.id,
  });
};
const cityRef = ref();
const cityInfo = ref({
  id: 0,
  value: "全部",
});
const cityTitle = computed(() => {
  return `地区： ${cityInfo.value.value}`;
});
const cityList = ref([
  {
    id: 0,
    value: "全部",
  },
]);
const getCityData = () => {
  request({
    url: "getBaseInfoList",
    data: {
      name: "CourseCity",
    },
  })
    .then((res) => {
      cityList.value.push(...res.list);
    })
    .catch((err) => console.log("Oh, error", err));
};
getCityData();

const cateRef = ref();
const cateInfo = ref({
  id: 0,
  value: "全部",
});
const cateTitle = computed(() => {
  return `分类： ${cateInfo.value.value}`;
});
const cateList = ref([
  {
    id: 0,
    value: "全部",
  },
]);
const getCateData = () => {
  request({
    url: "getBaseInfoList",
    data: {
      name: "CourseCate",
    },
  })
    .then((res) => {
      cateList.value.push(...res.list);
    })
    .catch((err) => console.log("Oh, error", err));
};
getCateData();
</script>

<template>
  <div class="w-full flex text-sm items-center bg-transparent">
    <nut-menu class="v2-nut-menu" active-color="#192234">
      <nut-menu-item ref="cityRef" :title="cityTitle">
        <SelectMultipleHangye
          :value="cityInfo.id"
          :list="cityList"
          @close="(data) => closePopup(cityInfo, data, cityRef)"
        ></SelectMultipleHangye>
      </nut-menu-item>
      <nut-menu-item ref="cateRef" :title="cateTitle">
        <SelectMultipleHangye
          :value="cateInfo.id"
          :list="cateList"
          @close="(data) => closePopup(cateInfo, data, cateRef)"
        ></SelectMultipleHangye>
      </nut-menu-item>
    </nut-menu>
  </div>
</template>

<style lang="less"></style>
