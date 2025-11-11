<script setup>
import { ref } from "vue";
import { IconFont } from "@nutui/icons-vue-taro";
import XianZhiPng from "@/images/xianzhi/xianzhi.png";
import XianZhiActivePng from "@/images/xianzhi/xianzhi-active.png";
import WodePng from "@/images/xianzhi/wode.png";
import WodeActivePng from "@/images/xianzhi/wode-active.png";
import Taro, { useRouter } from "@tarojs/taro";
import { useUserState } from "@/hooks/useUserState";

// router 参数 tab
const { params = {} } = useRouter();
const type = params.type;
const activeTab = ref("marketplace");
if (+type === 2) {
  activeTab.value = "profile";
}
const selectTab = (tab) => {
  activeTab.value = tab;
};

const { isLogin } = useUserState();
// 跳转到发布页面
const gotoPublishPage = () => {
  if (!isLogin.value) {
    Taro.showToast({
      title: "请先登录",
      icon: "error",
    });
    return;
  }
  Taro.navigateTo({
    url: "/xianzhi/publish/index",
  });
};

// Export activeTab for parent component
defineExpose({ activeTab });
</script>

<template>
  <div class="bottom-nav w-full">
    <div
      class="nav-item"
      :class="{ active: activeTab === 'marketplace' }"
      @click="selectTab('marketplace')"
    >
      <img
        :src="activeTab === 'marketplace' ? XianZhiActivePng : XianZhiPng"
        class="h-[18px] w-[18px] mb-1"
        alt=""
      />
      <div class="label">闲置广场</div>
    </div>

    <div class="nav-item add-button" @click="gotoPublishPage">
      <div class="add-icon">
        <IconFont name="uploader" size="16" />
      </div>
    </div>

    <div
      class="nav-item"
      :class="{ active: activeTab === 'profile' }"
      @click="selectTab('profile')"
    >
      <img
        :src="activeTab === 'profile' ? WodeActivePng : WodePng"
        class="h-[18px] w-[18px] mb-1"
        alt=""
      />
      <div class="label">我的闲置</div>
    </div>
  </div>
</template>

<style lang="less">
.bottom-nav {
  flex-shrink: 0;
  width: 100%;
  height: 78px;
  background-color: #fff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding-bottom: 24px;
  padding: 0 24px 24px 24px;
  box-sizing: border-box;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  color: #777;
}

.nav-item.active {
  color: #5c92ff;
}

.icon {
  margin-bottom: 2px;
}

.add-icon {
  background-color: #5c92ff;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
}

.label {
  font-size: 12px;
}
</style>
