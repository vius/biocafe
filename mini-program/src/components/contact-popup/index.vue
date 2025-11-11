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
    <div class="contact-popup">
      <div class="header relative">
        <div class="title">{{ props.title }}</div>
        <div class="close-icon" @click="close">×</div>
      </div>

      <div class="content p-4 py-[18px]">
        <div
          class="contact-item"
          v-if="contactInfo.userName || contactInfo.contact"
        >
          <div class="label">联系人：</div>
          <div class="value">
            {{ contactInfo.userName || contactInfo.contact }}
          </div>
        </div>

        <div
          class="contact-item"
          v-if="contactInfo.weixin || contactInfo.wechat"
        >
          <div class="label">微信：</div>
          <div class="value">
            {{ contactInfo.weixin || contactInfo.wechat }}
          </div>
          <div
            class="copy-btn"
            @click="copy(contactInfo.weixin || contactInfo.wechat)"
          >
            复制
          </div>
        </div>

        <div class="contact-item" v-if="contactInfo.phone">
          <div class="label">手机：</div>
          <div class="value">{{ contactInfo.phone }}</div>
          <div class="copy-btn" @click="copy(contactInfo.phone)">复制</div>
        </div>
        <div class="contact-item" v-if="contactInfo.email">
          <div class="label">邮箱：</div>
          <div class="value">{{ contactInfo.email }}</div>
          <div class="copy-btn" @click="copy(contactInfo.email)">复制</div>
        </div>
      </div>

      <div class="footer">
        <button class="call-btn" @click="makeCall">
          <img :src="PhonePng" class="w-4 h-4 mr-2" />
          立即联系
        </button>
      </div>
    </div>
  </nut-popup>
</template>

<script setup>
import { ref, defineProps, defineEmits, watch } from "vue";
import Taro from "@tarojs/taro";
import PhonePng from "@/images/phone.png";

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  contactInfo: {
    type: Object,
    default: () => ({
      userName: "",
      weixin: "",
      phone: "",
    }),
  },
  title: {
    type: String,
    default: "请线下联系工作人员",
  },
});

const emits = defineEmits(["update:visible", "close"]);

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

const close = () => {
  show.value = false;
  emits("close");
};

const copy = (value) => {
  Taro.setClipboardData({
    data: value,
    success: () => {
      Taro.showToast({
        title: "复制成功",
        icon: "success",
      });
    },
  });
};

const makeCall = () => {
  Taro.makePhoneCall({
    phoneNumber: props.contactInfo.phone,
    fail: () => {
      // If making a call fails, copy the number instead
      copyPhone();
    },
  });
};
</script>

<style lang="less">
.contact-popup {
  background-color: #f7f7f7;
  padding: 0 16px 24px 16px;
  color: #192234;
  .header {
    position: relative;
    text-align: center;
    padding: 16px 0;
    font-size: 14px;
    font-weight: normal;

    .close-icon {
      position: absolute;
      right: 0;
      top: 9px;
      font-size: 20px;
      color: #999;
    }
  }

  .content {
    margin-bottom: 12px;
    background-color: #fff;
    border-radius: 12px;
    color: black;

    .contact-item {
      display: flex;
      align-items: center;
      margin-bottom: 8px;
      font-size: 16px;

      &:last-child {
        margin-bottom: 0;
      }

      .label {
        min-width: 64px;
        font-weight: 500;
        font-size: 15px;
      }

      .value {
        flex: 1;
        font-size: 15px;
      }

      .copy-btn {
        padding: 4px 12px;
        color: #5c92ff;
        font-size: 14px;
        cursor: pointer;
      }
    }
  }

  .footer {
    padding: 0;

    .call-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 48px;
      background-color: #5c92ff;
      color: white;
      font-size: 16px;
      border-radius: 8px;
      border: none;

      .call-icon {
        margin-right: 8px;
      }
    }
  }
}
</style>
