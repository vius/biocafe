<template>
  <section class="page flex-col pt-safe pb-3">
    <section class="flex-row flex items-center">
      <nut-avatar size="normal" class="!w-[44px] !h-[44px]">
        <img :src="Logo" class="w-full h-full" />
      </nut-avatar>
      <section class="text-wrapper_1 flex-col justify-between ml-2">
        <span class="text_2 !text-base">生物咖啡茶</span>
        <span class="!text-[10px] !text-opacity-60">生物智链 ▪ 咖聚未来</span>
      </section>
    </section>
    <nut-row class="mt-4 flex" @click="gotoFindProductDetailPage">
      <nut-col
        :span="24"
        class="bg-line rounded-lg relative z-10 py-3 !px-5 flex row-col-item"
      >
        <section class="flex flex-1 flex-col justify-between py-1">
          <span class="text-[17px] leading-5 font-bold text-[#29456F]"
            >找产品</span
          >
          <span class="text-gray-700 text-xs text-[#5B749E]"
            >快速查找产品并询问价格</span
          >
        </section>
        <img :src="ZhaoChanPin" class="!w-[46px] !h-[46px] mr-1" />
      </nut-col>
    </nut-row>
    <section class="mt-2.5 flex justify-between">
      <nut-col
        class="bg-[#E7F2F4] rounded-[4px] h-[40px] !px-5 !w-[110px] flex items-center"
        @click="gotoQiuGouPage"
      >
        <nut-avatar size="normal" class="!w-[26px] !h-[26px] mr-1">
          <img :src="FaQiuGou" />
        </nut-avatar>
        <span
          class="inline-block text-[13px] color-[#333333] leading-6 font-medium"
          >发求购</span
        >
      </nut-col>
      <nut-col
        class="bg-[#E7F2F4] rounded-[4px] h-[40px] !px-5 !w-[110px] flex items-center"
        @click="gotoProjectIndexPage"
      >
        <nut-avatar size="normal" class="!w-[26px] !h-[26px] mr-1">
          <img :src="ZhaoXiangMu" />
        </nut-avatar>
        <span
          class="inline-block text-[13px] color-[#333333] leading-6 font-medium"
          >找项目</span
        >
      </nut-col>
      <nut-col
        class="bg-[#E7F2F4] rounded-[4px] h-[40px] !px-5 !w-[110px] flex items-center"
        @click="gotoXianzhiIndexPage"
      >
        <nut-avatar size="normal" class="!w-[26px] !h-[26px] mr-1">
          <img :src="FaXianZhi" />
        </nut-avatar>
        <span
          class="inline-block text-[13px] color-[#333333] leading-6 font-medium"
          >发闲置</span
        >
      </nut-col>
    </section>
    <nut-row class="mt-2.5 flex">
      <nut-col
        :span="24"
        class="bg-[#AFE5F4] rounded-lg relative z-10 py-3 !px-5 flex row-col-item items-center"
      >
        <section
          class="flex flex-1 flex-col justify-between"
          @click="gotoArticlePage()"
        >
          <span class="text-[17px] leading-5 font-bold text-[#29456F]"
            >去学习</span
          >
          <span class="text-gray-700 mt-1 text-xs text-[#5B749E]"
            >行业内最新报道及原创文章</span
          >
        </section>
        <img :src="QuXueXi" class="!w-[46px] !h-[33px] mr-1" />
      </nut-col>
    </nut-row>
    <nut-row class="mt-2.5 flex" @click="gotoGangweiListPage">
      <nut-col
        :span="24"
        class="bg-line rounded-lg relative z-10 py-3 !px-5 flex row-col-item items-center"
      >
        <section class="flex flex-1 flex-col justify-between">
          <span class="text-[17px] leading-5 font-bold text-[#29456F]"
            >找工作</span
          >
          <span class="text-gray-700 mt-1 text-xs text-[#5B749E]"
            >全网发布求职信息</span
          >
        </section>
        <img :src="ZhaoGongZuo" class="!w-[46px] !h-[33px] mr-1" />
      </nut-col>
    </nut-row>
    <section class="mt-2.5 flex justify-between">
      <nut-col
        class="bg-[#E7F2F4] rounded-[4px] h-[40px] !px-5 !w-[110px] flex items-center"
        @click="gotoQiuZhiPage()"
      >
        <nut-avatar size="normal" class="!w-[26px] !h-[26px] mr-1">
          <img :src="quqiuzhi" />
        </nut-avatar>
        <span
          class="inline-block text-[13px] color-[#333333] leading-6 font-medium"
          >去求职</span
        >
      </nut-col>
      <nut-col
        class="bg-[#E7F2F4] rounded-[4px] h-[40px] !px-5 !w-[110px] flex items-center"
        @click="gotoPeixunIndexPage()"
      >
        <nut-avatar size="normal" class="!w-[26px] !h-[26px] mr-1">
          <img :src="laipeixun" />
        </nut-avatar>
        <span
          class="inline-block text-[13px] color-[#333333] leading-6 font-medium"
          >来培训</span
        >
      </nut-col>
      <nut-col
        class="bg-[#E7F2F4] rounded-[4px] h-[40px] !px-3 !w-[110px] flex items-center"
        @click="gotoSpaceIndexPage"
      >
        <nut-avatar size="normal" class="!w-[26px] !h-[26px] mr-1">
          <img :src="gongxiangkongjian" />
        </nut-avatar>
        <span
          class="inline-block text-[13px] color-[#333333] leading-6 font-medium"
          >共享空间</span
        >
      </nut-col>
    </section>
    <NewProduct></NewProduct>
    <HotProduct></HotProduct>
    <HeZuo :type="1"></HeZuo>
    <HeZuo :type="2"></HeZuo>
  </section>
</template>
<script setup>
import Logo from "@/images/logo.png";
import ZhaoChanPin from "@/images/home/zhaochanpin.png";
import FaQiuGou from "@/images/home/faqiugou.png";
import ZhaoXiangMu from "@/images/home/zhaoxiangmu.png";
import FaXianZhi from "@/images/home/faxianzhi.png";
import QuXueXi from "@/images/home/quxuexi.png";
import ZhaoGongZuo from "@/images/home/zhaogongzuo.png";
import gongxiangkongjian from "@/images/home/gongxiangkongjian.png";
import laipeixun from "@/images/home/laipeixun.png";
import quqiuzhi from "@/images/home/quqiuzhi.png";
import NewProduct from "./components/new-product.vue";
import HotProduct from "./components/hot-product.vue";
import HeZuo from "./components/hezuo.vue";
import {
  gotoArticlePage,
  gotoFindProductDetailPage,
  gotoQiuGouPage,
  gotoGangweiListPage,
  gotoQiuZhiPage,
  gotoXianzhiIndexPage,
  gotoProjectIndexPage,
  gotoPeixunIndexPage,
  gotoSpaceIndexPage,
} from "@/hooks/navigate";
import {
  usePullDownRefresh,
  stopPullDownRefresh,
  eventCenter,
  showToast,
} from "@tarojs/taro";
usePullDownRefresh(() => {
  eventCenter.trigger("indexPullDownRefresh");
  setTimeout(() => {
    stopPullDownRefresh();
    showToast({
      title: "刷新成功",
      icon: "success",
    });
  }, 500);
});
</script>

<style>
.page {
  padding-left: 10px;
  padding-right: 10px;
  /* padding-top: 45px; */
  padding-top: max(env(safe-area-inset-top), 45px);
  /* background-color: #F7F7F7; */
  /* min-height: 100vh; */
}

.row-col-item {
  height: 70px;
}

.text_2 {
  width: 75px;
  height: 25px;
  overflow-wrap: break-word;
  color: rgba(39, 66, 108, 1);
  font-size: 15px;
  font-family: PingFang SC-Semibold;
  font-weight: 600;
  text-align: left;
  white-space: nowrap;
  line-height: 25px;
}

.text_3 {
  width: 48px;
  height: 17px;
  overflow-wrap: break-word;
  color: rgba(39, 66, 108, 1);
  font-size: 12px;
  font-family: PingFang SC-Medium;
  font-weight: 500;
  text-align: left;
  white-space: nowrap;
  line-height: 17px;
  margin-top: -3px;
}

.bg-line {
  background: linear-gradient(45deg, #57d3df, #31a8b5);
}
</style>
