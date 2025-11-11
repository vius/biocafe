<template>
  <el-select v-model="classId" placeholder="请选择分类" class="min-w-32">
    <el-option
      v-for="item in optionsList"
      :key="item.id"
      :label="item.value"
      :value="item.id"
    >
    </el-option>
  </el-select>
</template>
<script setup>
import { useVModel } from "@vueuse/core";
import { getOptions, options } from "./useData";
import { computed } from "vue";
const props = defineProps(["modelValue", "needAll", "name"]);
const emit = defineEmits(["update:modelValue"]);
const classId = useVModel(props, "modelValue", emit);
const optionsList = computed(() => {
  if (props.needAll) {
    return [{ id: 0, value: "全部" }, ...options.value];
  }
  return options.value;
});
getOptions(props.name);
</script>
