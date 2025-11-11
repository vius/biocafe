<template>
  <section class="message-detail-page-container">
    <section v-for="item, index in list" :title="item.name" :key="item.id" class="message-row" :id="'message-' + index"
      :class="{ 'user-row': isUserType(item.type) }">
      <template v-if="showImage(item.type)">
        <img :src="isSystemType(item.type) ? SystemPng : item.avatar" alt=""
          class="w-10 h-10 rounded-full flex-shrink-0">
        <section class="row-main">
          {{ item.content }}
          <template v-if="isQiuzhiType(item.type)">
            <span class="inline-block ml-1 text-[#4AC4D0] font-medium text-[15px]"
              @click="gotoQiuzhiDetailPage(item.rid)">查看详情</span>
          </template>
        </section>
      </template>
      <template v-if="isQiugouType(item.type) || isXunjiaType(item.type)">
        <section class="bg-white rounded-xl p-3 max-w-[295px] overflow-hidden">
          <p class="title-2 text-center mb-1.5">{{ isXunjiaType(item.type) ? '询价申请' : '求购申请' }}</p>
          <section class="flex">
            <img :src="item.pics && item.pics[0]" alt="" class="w-[100px] h-[66px] rounded-lg">
            <section class="flex flex-col flex-1 overflow-hidden py-1.5 px-2.5 opacity-85">
              <TextEllipsis class="title-2 leading-6 font-normal mb-1.5">
                {{ item.spuName }}
              </TextEllipsis>
              <TextEllipsis class="title-4 text-ellipsis mb-1">数量：{{ item.cnt }}</TextEllipsis>
              <TextEllipsis class="title-4 text-ellipsis">备注：{{ item.remark }}</TextEllipsis>
            </section>
          </section>
          <section class="flex overflow-auto items-center mt-2">
            <TextEllipsis class="title-2 flex-1">{{ isXunjiaType(item.type) ? item.shopName : '' }}</TextEllipsis>
            <span class="button-1-primary button-2 flex-shrink-0" @click="gotoDetailPage(item)">查看详情</span>
          </section>
        </section>
      </template>
    </section>
  </section>
</template>

<script setup>
import { gotoXunjiaPage, gotoQiuGouDetailPage, gotoQiuzhiDetailPage } from '@/hooks/navigate'
import SystemPng from '@/images/message/system.png'
import TextEllipsis from '@/components/text-ellipsis/index.vue'
import { Button } from '@nutui/nutui-taro'
import { refreshUnreadMessageNum } from '@/utils/message'
import request from '@/utils/request'
import { useRouter } from '@tarojs/taro'
const { params = {} } = useRouter()
const id = +params.id
console.log(id)

const list = ref([])
const getMessageDetail = async () => {
  const data = await request({
    url: 'getnoticedetail',
    data: {
      noticeId: id
    }
  })
  list.value = data.list || []
  refreshUnreadMessageNum()
}
getMessageDetail()

const isUserType = (type) => {
  return ['text', 'companyApplyCard', 'qiuzhiCard'].includes(type)
}
const isSystemType = (type) => {
  return type === 'reply'
}
const isXunjiaType = (type) => {
  return type === 'askPriceCard'
}
const isQiugouType = (type) => {
  return type === 'needCard'
}
const isQiuzhiType = (type) => {
  return type === 'qiuzhiCard'
}
const showImage = (type) => {
  return isUserType(type) || isSystemType(type)
}
const gotoCompany = (tab = 1) => {
  gotoCompanyPage(detail.value.shopId, tab)
}
const gotoDetailPage = (item) => {
  const { type, ...rest } = item
  if (isQiugouType(type)) {
    gotoQiuGouDetailPage({
      id: item.rid
    })
  }
  if (isXunjiaType(type)) {
    gotoXunjiaPage({
      id: item.rid
    })
  }
}
</script>

<style lang="less">
page {
  background-color: #F4F7F7;
}

.message-detail-page-container {
  padding: 12px 16px;

  .message-row {
    display: flex;
    flex-direction: row-reverse;
    justify-content: flex-start;
    padding-left: 48px;
    padding-right: 0;
    margin: 6px 0 12px 0;

    image,
    img {
      margin: 0;
      margin-left: 10px;
    }

    .row-main {
      text-align: left;
      color: rgba(56, 57, 60, 1);
      padding: 10px 20px;
      line-height: 24px;
      min-width: 36px;
      font-size: 15px;
      font-weight: 500;
      color: #333333;
      display: inline-block;
      background: linear-gradient(90deg, #E0EFF1 0%, #E0EFF1 100%);
      border-radius: 12px 4px 12px 12px;
    }

    &.user-row {
      text-align: left;
      flex-direction: row;
      padding-left: 0;
      padding-right: 48px;

      image,
      img {
        margin: 0;
        margin-right: 10px;
      }

      .row-main {
        background: white;
        border-radius: 4px 12px 12px 12px;
      }
    }
  }
}
</style>