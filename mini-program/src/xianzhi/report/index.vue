<template>
  <div class="report-page v2-theme">
    <div class="report-content py-2">
      <nut-textarea
        v-model="reportContent"
        placeholder="请输入举报原因"
        :autosize="{ minHeight: 200 }"
        @change="handleContentChange"
      />
      <div class="character-count">{{ contentLength }}/200</div>
    </div>

    <div class="submit-button px-6 py-3 pb-9 bg-white">
      <nut-button
        type="primary"
        class="w-full text-white !rounded !text-sm"
        shape="square"
        block
        @click="handleSubmit"
        >提交</nut-button
      >
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import Taro, { useRouter } from "@tarojs/taro";
import request from "@/utils/request";

const router = useRouter();
const { params = {} } = router;
const idleId = +params.id; // Get the idle item ID from route params

const reportContent = ref("");
const showError = ref(false);

// Calculate content length for display
const contentLength = computed(() => {
  return reportContent.value.length;
});

// Handle content change
const handleContentChange = () => {
  if (reportContent.value.trim()) {
    showError.value = false;
  }
};

// Handle submit button click
const handleSubmit = async () => {
  if (!reportContent.value.trim()) {
    Taro.showToast({
      title: "举报原因不能为空",
      icon: "none",
    });
    return;
  }

  try {
    await request({
      url: "submitReport", // This would need to be added to apiMap
      method: "POST",
      data: {
        id: idleId,
        content: reportContent.value.trim(),
      },
    });

    Taro.showToast({
      title: "举报已提交",
      icon: "success",
      duration: 2000,
    });
    setTimeout(() => {
      Taro.navigateBack();
    }, 2000);
  } catch (error) {
    console.error("提交举报失败", error);
    Taro.showToast({
      title: "提交失败，请重试",
      icon: "none",
    });
  }
};
</script>

<style lang="less">
.report-page {
  padding: 12px 16px 0 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #f7f7f7;

  .report-content {
    background-color: #fff;
    border-radius: 8px;
    // padding: 16px;
    position: relative;
    margin-bottom: 20px;

    .character-count {
      position: absolute;
      bottom: 8px;
      right: 16px;
      font-size: 12px;
      color: #999;
    }
  }

  .submit-button {
    margin-top: auto;
    padding-bottom: 20px;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
  }
}
</style>
