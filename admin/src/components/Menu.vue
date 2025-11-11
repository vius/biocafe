<template>
  <el-menu
    :default-openeds="defaultOpeneds"
    class="app-menu overflow-auto"
    :default-active="activeMenu"
  >
    <template v-for="item in modules" :key="item.name">
      <template v-if="item.show ? item.show() : true">
        <el-sub-menu v-if="item.children" :index="item.name">
          <template #title>
            <el-icon v-if="item.icon">
              <component :is="item.icon"></component>
            </el-icon>
            <span class="p2-1">{{ item.name }}</span>
          </template>
          <template v-for="sub in item.children" :key="sub.path">
            <el-menu-item
              v-if="sub.show ? sub.show() : true"
              :index="sub.path"
              @click="jump(sub)"
              >{{ sub.name }}</el-menu-item
            >
          </template>
        </el-sub-menu>
        <el-menu-item v-else :index="item.path" @click="jump(item)">
          <template #title>
            <el-icon v-if="item.icon">
              <component :is="item.icon"></component>
            </el-icon>
            <span class="p2-1">{{ item.name }}</span>
          </template>
        </el-menu-item>
      </template>
    </template>
  </el-menu>
</template>
<script setup lang="ts">
import { useRouter, useRoute } from "vue-router";
import {
  SetUp,
  Platform,
  Sell,
  User,
  ChatDotRound,
  Monitor,
  School,
} from "@element-plus/icons-vue";
import { useUser } from "@/hooks/useUser";
import { useHeaderState } from "@/hooks/useHeaderState";
import { watch, computed } from "vue";
import { useRouteHash } from "@vueuse/router";
const search = useRouteHash();
const route = useRoute();
const activeMenu = computed(() => {
  return route.path;
});
const { updateHasBack, updatePageName } = useHeaderState();
const { isSuperAdmin, isCompanyAdmin, isCompanyHr, isCompanyBD } = useUser();
const modules = [
  {
    name: "账号管理",
    path: "/account",
    icon: User,
    show: () => {
      return isCompanyAdmin.value || isSuperAdmin.value;
    },
  },
  {
    name: "共享空间",
    icon: Platform,
    show: () => {
      return isSuperAdmin.value;
    },
    children: [
      {
        name: "空间管理",
        path: "/space-management",
      },
      {
        name: "工区管理",
        path: "/work-area",
      },
    ],
  },
  {
    name: "基础数据",
    icon: SetUp,
    show: () => {
      return isSuperAdmin.value;
    },
    children: [
      {
        name: "公司名称",
        path: "/company",
      },
      {
        name: "行业分类",
        path: "/industry",
      },
      {
        name: "文章分类",
        path: "/article",
      },
      {
        name: "商品分类",
        path: "/goods",
      },
      {
        name: "行政区域",
        path: "/address",
      },
    ],
  },
  {
    name: "平台管理",
    icon: Monitor,
    show: () => {
      return isSuperAdmin.value;
    },
    children: [
      {
        name: "企业管理",
        path: "/company-manage",
      },
      {
        name: "企业入驻申请",
        path: "/company-apply",
      },
      {
        name: "文章管理",
        path: "/article-manage",
      },
      {
        name: "资源位管理",
        path: "/source-manage",
      },
      {
        name: "合作方管理",
        path: "/cooperation-manage",
      },
      {
        name: "证书管理",
        path: "/certificate",
      },
    ],
  },
  {
    name: "项目管理",
    path: "/project-manage",
    icon: Monitor,
    show: () => {
      return isSuperAdmin.value;
    },
  },
  {
    name: "培训管理",
    icon: School,
    show: () => {
      return isSuperAdmin.value;
    },
    children: [
      {
        name: "课程管理",
        path: "/course-manage",
      },
      {
        name: "报名记录",
        path: "/enrollment-record",
      },
    ],
  },
  {
    name: "闲置交易管理",
    icon: Sell,
    show: () => {
      return isSuperAdmin.value;
    },
    children: [
      {
        name: "闲置商品管理",
        path: "/idle-goods",
      },
      {
        name: "举报管理",
        path: "/report-manage",
      },
    ],
  },
  {
    name: "售卖管理",
    icon: Sell,
    show: () => {
      return isSuperAdmin.value || isCompanyAdmin.value || isCompanyBD.value;
    },
    children: [
      {
        name: "店铺装修",
        path: "/shop-decoration",
        show: () => {
          return isCompanyAdmin.value || isCompanyBD.value;
        },
      },
      {
        name: "产品管理",
        path: "/product-manage",
      },
      {
        name: "询价管理",
        path: "/ask-price",
      },
      {
        name: "求购管理",
        path: "/ask-buy",
      },
    ],
  },
  {
    name: "招聘管理",
    icon: ChatDotRound,
    show: () => {
      return isSuperAdmin.value || isCompanyAdmin.value || isCompanyHr.value;
    },
    children: [
      {
        name: "招聘管理",
        path: "/zhaopin",
      },
      {
        name: "求职管理",
        path: "/qiuzhi",
      },
    ],
  },
];
// const defaultOpeneds = modules.map((item) => item.name)
const defaultOpeneds: string[] = [];
const router = useRouter();
const jump = (item: { path: string; name: string }) => {
  router.push({
    path: item.path,
  });
  updateHasBack(false);
  updatePageName(item.name);
};
</script>
