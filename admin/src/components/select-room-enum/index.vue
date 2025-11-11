<template>
  <el-select
    v-model="classId"
    :placeholder="placeholder"
    class="min-w-32"
    clearable
  >
    <el-option
      v-for="item in optionsList"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    >
    </el-option>
  </el-select>
</template>
<script setup>
import { useVModel } from "@vueuse/core";
import { getOptions, options } from "./useData";
import { computed } from "vue";
const props = defineProps(["modelValue", "needAll", "name", "placeholder"]);
const placeholder = props.placeholder || "请选择";
const emit = defineEmits(["update:modelValue"]);
const classId = useVModel(props, "modelValue", emit);
const optionsList = computed(() => {
  const list = options.value[props.name] || [];
  if (props.needAll) {
    const allItem = {
      value: props.name === "area" ? "" : 0,
      label: "全部",
    };
    return [allItem, ...list];
  }
  return list;
});
getOptions(props.name);
</script>
