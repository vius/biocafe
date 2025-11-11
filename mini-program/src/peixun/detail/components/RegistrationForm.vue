<template>
  <nut-popup
    v-model:visible="show"
    position="bottom"
    round
    :close-on-click-overlay="true"
    @click-overlay="close"
    @click-close-icon="close"
    :style="{ height: 'auto' }"
  >
    <div class="registration-form">
      <div class="header relative">
        <div class="title">填写报名信息</div>
        <div class="close-icon" @click="close">×</div>
      </div>

      <div class="content mt-4">
        <!-- 课程场次选择 -->
        <div class="form-item p-4">
          <div class="label">选择课程场次</div>
          <div class="session-list">
            <div
              v-for="(session, index) in sessionList"
              :key="index"
              :class="['session-item', { active: sessionId === session.id }]"
              @click="selectSession(session)"
            >
              {{ formatSessionTime(session.startTime, session.stopTime) }}
            </div>
            <div
              v-if="!sessionList || sessionList.length === 0"
              class="no-sessions"
            >
              暂无可选场次
            </div>
          </div>
        </div>

        <nut-cell-group>
          <CellItem title="姓名" class="!px-6">
            <nut-input
              v-model="formData.userName"
              :border="false"
              input-align="right"
              placeholder="请输入"
              type="text"
              class="!px-2"
            />
          </CellItem>
          <CellItem title="手机号" class="!px-6">
            <nut-input
              v-model="formData.phone"
              :border="false"
              input-align="right"
              placeholder="请输入"
              type="number"
              class="!px-2"
            />
          </CellItem>
        </nut-cell-group>
      </div>

      <div class="footer">
        <button class="submit-btn" @click="handleSubmit">提交</button>
      </div>
    </div>
  </nut-popup>
</template>

<script setup>
import { ref, defineProps, defineEmits, watch, computed } from "vue";
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { timeFormat } from "@/utils";
import CellItem from "@/components/cell-item/index.vue";

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  courseId: {
    type: [Number, String],
    default: 0,
  },
  sessionList: {
    type: Array,
    default: () => [],
  },
});

const emits = defineEmits(["update:visible", "success"]);

const show = ref(false);
watch(
  () => props.visible,
  (val) => {
    show.value = val;
  }
);

watch(
  () => show.value,
  (val) => {
    emits("update:visible", val);
  }
);

const sessionId = ref(0);

const isSubmitting = ref(false);

const formData = ref({
  userName: "",
  phone: "",
});

// Format session time for display
const formatSessionTime = (startTime, stopTime) => {
  return `${timeFormat(startTime)} - ${timeFormat(stopTime)}`;
};

// Close the popup
const close = () => {
  show.value = false;
  emits("update:visible", false);
};

// Select a session
const selectSession = (session) => {
  // 判断是否时间是否已结束 已结束不可选toast提示
  if (session.stopTime * 1000 < new Date().getTime()) {
    Taro.showToast({
      title: "该场次已结束",
      icon: "error",
    });
    return;
  }
  sessionId.value = session.id;
};

// Submit the form
const handleSubmit = async () => {
  if (!sessionId.value) {
    Taro.showToast({
      title: "请选择课程场次",
      icon: "error",
    });
    return;
  }
  if (!formData.value.userName.trim()) {
    Taro.showToast({
      title: "请输入姓名",
      icon: "error",
    });
    return;
  }
  if (!formData.value.phone.trim()) {
    Taro.showToast({
      title: "请输入手机号",
      icon: "error",
    });
    return;
  }
  if (!/^1[3-9]\d{9}$/.test(formData.value.phone)) {
    Taro.showToast({
      title: "手机号格式错误",
      icon: "error",
    });
    return;
  }

  try {
    await request({
      url: "joinCourse",
      method: "POST",
      data: {
        courseId: props.courseId,
        sessionId: sessionId.value,
        userName: formData.value.userName,
        phone: formData.value.phone,
      },
    });

    Taro.showToast({
      title: "报名成功",
      icon: "success",
    });

    close();
    emits("success");
  } catch (error) {
    console.error("报名失败", error);
    Taro.showToast({
      title: "报名失败，请重试",
      icon: "error",
    });
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style lang="less">
.registration-form {
  background-color: #f7f7f7;
  color: #192234;

  .header {
    position: relative;
    text-align: center;
    padding: 16px 0;
    font-weight: bold;
    .title {
      font-size: 16px;
    }
    .close-icon {
      position: absolute;
      right: 12px;
      top: 9px;
      font-size: 20px;
      color: #999;
    }
  }

  .content {
    margin-bottom: 12px;
    color: black;
    font-size: 14px;
    .nut-input {
      padding: 0 !important;
    }
    .form-item {
      margin-bottom: 8px;
      background-color: #fff;
      &:last-child {
        margin-bottom: 0;
      }

      .label {
        font-weight: 500;
        font-size: 14px;
        margin-bottom: 8px;
      }

      .input {
        width: 100%;
        height: 44px;
        border: 1px solid #e5e5e5;
        border-radius: 4px;
      }

      .session-list {
        .session-item {
          padding: 12px;
          background: #fafafa;
          border-radius: 4px;
          border: 1px solid #fafafa;
          margin-bottom: 8px;
          font-size: 13px;
          text-align: center;
          box-sizing: border-box;

          &.active {
            border-color: #5c92ff;
            color: #5c92ff;
          }
        }

        .no-sessions {
          text-align: center;
          color: #999;
          padding: 12px;
        }
      }
    }
  }

  .footer {
    padding: 0 12px;
    margin-bottom: 24px;

    .submit-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      background-color: #5c92ff;
      color: white;
      font-size: 16px;
      border-radius: 8px;
      border: none;

      &:disabled {
        background-color: #ccc;
      }
    }
  }
}
</style>
