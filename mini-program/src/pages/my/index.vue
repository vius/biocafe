<template>
  <section class="p-4">
    <div class="flex items-center p-4">
      <div class="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
        <img :src="TouXiang" alt="Profile" class="w-full h-full object-cover" />
      </div>
      <div class="ml-2 flex-1">
        <p v-if="isBindPhone" class="text-lg ml-2 font-medium">
          {{ state.nickName }}
        </p>
        <p v-if="isBindPhone" class="text-sm ml-2 font-normal">
          {{ state.companyName }}
        </p>
        <template v-if="!isBindPhone">
          <button
            class="text-lg font-medium"
            open-type="getPhoneNumber"
            @getphonenumber="getrealtimephonenumber"
          >
            登录
          </button>
        </template>
      </div>
    </div>
    <div class="bg-white rounded-xl list-container mt-6">
      <ListItem
        :icon="wodeqiugou"
        text="我的求购"
        @click="gotoMyQiugouListPage"
      />
      <ListItem
        :icon="wodexunjia"
        text="我的询价"
        @click="gotoMyXunjiaListPage"
      />
      <ListItem
        :icon="wodeqiuzhi"
        text="我的求职"
        @click="gotoMyQiuzhiListPage"
      />
    </div>
    <div class="bg-white rounded-xl list-container mt-3.5">
      <ListItem :icon="xianzhi" text="我的闲置" @click="gotoMyIdleListPage" />
      <ListItem :icon="kecheng" text="我的课程" @click="gotoMyCourseListPage" />
      <ListItem :icon="jubao" text="我的举报" @click="gotoReportListPage" />
    </div>

    <div class="bg-white rounded-xl list-container mt-3.5">
      <ListItem
        :icon="qiugoushichang"
        text="求购市场"
        @click="gotoListPage(1)"
      />
      <ListItem
        :icon="xunjiashenqing"
        text="询价申请"
        @click="gotoListPage(2)"
      />
      <ListItem
        :icon="qiuzhishichang"
        text="求职市场"
        @click="gotoQiuzhiShichang"
      />
    </div>

    <div class="bg-white rounded-xl list-container mt-3.5">
      <ListItem :icon="woyaoruzhu" text="我要入驻" @click="gotoRuzhuPage" />
      <ListItem :icon="shezhi" text="设置" @click="gotoSettingPage" />
    </div>
  </section>
  <nut-dialog
    title="提示"
    v-model:visible="show"
    ok-text="申请入驻"
    @ok="gotoRuzhuPage"
  >
    <p>{{ tips }}</p>
  </nut-dialog>
</template>
<script setup>
import ListItem from "./list-item.vue";
import TouXiang from "@/images/wode/touxiang.png";
import wodexunjia from "@/images/wode/wodexunjia.png";
import wodeqiugou from "@/images/wode/wodeqiugou.png";
import wodeqiuzhi from "@/images/wode/wodeqiuzhi.png";
import qiugoushichang from "@/images/wode/qiugoushichang.png";
import xunjiashenqing from "@/images/wode/xunjiashenqing.png";
import qiuzhishichang from "@/images/wode/qiuzhishichang.png";
import woyaoruzhu from "@/images/wode/woyaoruzhu.png";
import shezhi from "@/images/wode/shezhi.png";
import jubao from "@/images/wode/jubao.png";
import kecheng from "@/images/wode/kecheng.png";
import xianzhi from "@/images/wode/xianzhi.png";

import {
  gotoRegisterPage,
  gotoRuzhuPage,
  gotoSettingPage,
  gotoQiuzhiShichangPage,
  gotoXunjiaListPage,
  gotoQiugouListPage,
  gotoMyQiuzhiListPage,
  gotoMyXunjiaListPage,
  gotoMyQiugouListPage,
  gotoMyCourseListPage,
  gotoMyIdleListPage,
  gotoReportListPage,
} from "@/hooks/navigate";
import { useUserState, getUserInfo } from "@/hooks/useUserState";
import request from "@/utils/request";

const {
  isBindPhone,
  state,
  isCompanyHr,
  isCompanyBD,
  isCompanyAdmin,
  isCompanyRole,
  isSuperAdmin,
  updateUserInfo,
} = useUserState();
const show = ref(false);
const tips = "仅企业账号可以查看";
const gotoListPage = (type = 1) => {
  if (isCompanyAdmin.value || isCompanyBD.value) {
    const action = type === 1 ? gotoQiugouListPage : gotoXunjiaListPage;
    action();
    return;
  }
  showToast({
    title: "仅企业管理员和运营人员可以查看",
    icon: "none",
  });
};
const gotoQiuzhiShichang = () => {
  if (isCompanyHr.value || isCompanyAdmin.value || isSuperAdmin.value) {
    gotoQiuzhiShichangPage();
    return;
  }
  showToast({
    title: "仅企业管理员和HR可以查看",
    icon: "none",
  });
};
const getrealtimephonenumber = async (e) => {
  const { code } = e.detail;
  if (!code) return;
  const userInfo = await request({
    url: "bindwx",
    method: "POST",
    data: {
      code,
      openId: state.value.openId,
    },
  });
  updateUserInfo(userInfo);
  if (!userInfo.companyName) {
    gotoRegisterPage();
  }
};
</script>
<style lang="less">
.list-container {
  & > view:last-child {
    & > view {
      & > view {
        border: none !important;
      }
    }
  }
}

button {
  text-align: left;

  &:after {
    display: none !important;
  }
}
</style>
