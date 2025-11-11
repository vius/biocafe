<template>
  <nut-uploader
    :url="uploadUrl"
    :multiple="props.limit > 1"
    :headers="headers"
    :maximum="props.limit"
    v-model:file-list="fileList"
    @success="handleSuccess"
    @failure="handleError"
    class="z-10 custom-nut-uploader"
    mode="aspectFit"
  >
    <template #upload-icon>
      <Uploader size="16" />
    </template>
  </nut-uploader>
</template>
<script setup>
import { ref, watch } from "vue";
import { getFullUrl } from "@/utils/api";
import { Uploader } from "@nutui/icons-vue-taro";
function isEqual(arr1, arr2) {
  return JSON.stringify(arr1) === JSON.stringify(arr2);
}
const props = defineProps({
  limit: {
    type: Number,
    default: 1,
  },
  urls: {
    type: [String, Array],
    default: [],
  },
});
const emits = defineEmits(["update:urls"]);
const uploadUrl = getFullUrl("uploadImage");
const token = getStorageSync("token");
const headers = {
  token,
};
watch(
  () => props.urls,
  (val) => {
    if (fileList.value.length) {
      return;
    }
    const list = val.map((item) => ({
      url: item,
      status: "success",
      type: "image",
    }));
    if (isEqual(list, fileList.value)) {
      return;
    }
    fileList.value = list;
  }
);
const fileList = ref([]);
const handleError = ({ fileItem }) => {
  const { uid } = fileItem;
  fileList.value = fileList.value.filter((item) => item.uid !== uid);
};
const handleSuccess = (res) => {
  const { data: response, fileItem } = res;
  const {
    errNo,
    errMsg = "",
    data = {},
  } = typeof response.data === "string"
    ? JSON.parse(response.data)
    : response.data;
  if (errNo === 0) {
    fileItem.url = data.url;
  } else {
    const { show } = useToast({
      title: errMsg,
      icon: "error",
    });
    show();
    setTimeout(() => {
      handleError({
        fileItem,
      });
    }, 10);
  }
};
watch(
  () => fileList.value,
  (fileList) => {
    const urls = fileList.map((item) => item.url);
    const { limit } = props;
    const data = limit === 1 ? urls[0] : urls;
    emits("update:urls", data);
  },
  {
    deep: true,
  }
);
</script>

<style lang="less">
.custom-nut-uploader {
  .nut-uploader__preview-img {
    background: #eaebee;
    border-radius: 4px;
  }
}
</style>
