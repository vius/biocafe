<script setup>
import SelectMultipleHangye from "@/components/common-menu-single-select/index.vue";
import request from "@/utils/request";
const emit = defineEmits(["change"]);
const props = defineProps({
  showNumsItem: {
    type: Boolean,
    default: true,
  },
});
const closePopup = (target, data, targetRef) => {
  targetRef.toggle();
  if (target && data) {
    Object.assign(target, data);
  }
  emit("change", {
    area: cityInfo.value.id,
    nums: numsInfo.value.id,
  });
};
const cityRef = ref();
const cityInfo = ref({
  id: "",
  value: "全部",
});
const cityTitle = computed(() => {
  return `地区： ${cityInfo.value.value}`;
});
const cityList = ref([
  {
    id: "",
    value: "全部",
  },
]);

const numsRef = ref();
const numsInfo = ref({
  id: "",
  value: "全部",
});
const numsList = ref([
  {
    id: "",
    value: "全部",
  },
]);
const numsTitle = computed(() => {
  return `容纳人数： ${numsInfo.value.value}`;
});
const getEnumData = () => {
  request({
    url: "roomEnum",
  })
    .then((res) => {
      const { area = [], nums = [] } = res;
      cityList.value.push(
        ...area.map((item) => {
          return {
            id: item.value,
            value: item.label,
          };
        })
      );
      numsList.value.push(
        ...nums.map((item) => {
          return {
            id: item.value,
            value: item.label,
          };
        })
      );
    })
    .catch((err) => console.log("Oh, error", err));
};
getEnumData();
</script>

<template>
  <div class="w-full box-border flex text-sm items-center bg-transparent">
    <nut-menu class="v2-nut-menu" active-color="#192234">
      <nut-menu-item ref="cityRef" :title="cityTitle">
        <SelectMultipleHangye
          :value="cityInfo.id"
          :list="cityList"
          @close="(data) => closePopup(cityInfo, data, cityRef)"
        ></SelectMultipleHangye>
      </nut-menu-item>
      <nut-menu-item ref="numsRef" :title="numsTitle" v-if="props.showNumsItem">
        <SelectMultipleHangye
          :value="numsInfo.id"
          :list="numsList"
          @close="(data) => closePopup(numsInfo, data, numsRef)"
        ></SelectMultipleHangye>
      </nut-menu-item>
    </nut-menu>
  </div>
</template>

<style lang="less"></style>
