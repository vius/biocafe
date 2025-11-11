<template>
  <section class="p-2">
    <nut-cell
      title="用户昵称"
      is-link
      class="flex items-center"
      @click="updateNickName"
    >
      <template #desc>
        <span class="text-[#333333]">{{ state.nickName }}</span>
      </template>
      <template #link>
        <img :src="Arrow" class="w-2 h-3 ml-2" />
      </template>
    </nut-cell>
    <nut-cell title="绑定手机" class="flex items-center">
      <template #desc>
        <span class="text-[#333333]">{{ state.phone }}</span>
      </template>
    </nut-cell>
    <section class="mt-8" @click="logout">
      <nut-button type="danger" plain block>退出登录</nut-button>
    </section>
    <nut-dialog
      v-model:visible="show"
      @ok="confirm"
      title="修改昵称"
      custom-class="update-nickname-dialog"
      :before-close="beforeClose"
    >
      <nut-form>
        <nut-form-item label="当前昵称" prop="nickName">
          <nut-input v-model="state.nickName" readonly type="text" />
        </nut-form-item>
        <nut-form-item label="新昵称" prop="newNickName">
          <nut-input
            v-model="newNickName"
            placeholder="限制20字符以内"
            type="text"
            :max-length="20"
          />
        </nut-form-item>
      </nut-form>
    </nut-dialog>
  </section>
</template>
<script setup>
import { useUserState } from "@/hooks/useUserState";
import Arrow from "@/images/wode/arrow_right.png";
import { showToast } from "@tarojs/taro";
import request from "@/utils/request";

const { isLogin, state, updateUserInfo } = useUserState();
const show = ref(false);
const newNickName = ref("");

const updateNickName = () => {
  show.value = true;
  newNickName.value = "";
};
const canClose = ref(true);
const confirm = async () => {
  const nickName = newNickName.value;
  if (!nickName) {
    canClose.value = false;
    showToast({
      title: "请输入新昵称",
      icon: "error",
    });
    return false;
  }
  await request({
    url: "updateUserInfo",
    method: "POST",
    data: {
      nickName,
    },
  });
  updateUserInfo({
    nickName,
  });
  show.value = false;
};
const logout = async () => {
  await request({
    url: "logout",
    method: "POST",
  });
  updateUserInfo({
    nickName: "",
    userRoles: [],
    userType: "",
    token: "",
    logout: true,
    phone: "",
  });
  setStorageSync("token", "");
  showToast({
    title: "退出成功",
    icon: "success",
  });
  navigateBack();
};
const beforeClose = async () => {
  const res = canClose.value;
  canClose.value = true;
  return res;
};
</script>
<style lang="less">
.update-nickname-dialog {
  .nut-dialog__content {
    margin-top: 0;
  }

  .nut-cell-group__wrap {
    box-shadow: none;
    margin-top: 0;
  }
}
</style>
