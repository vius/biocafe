<template>
  <section
    class="flex flex-col v2-theme h-screen box-border space-page-container"
  >
    <nut-tabs
      v-model="activeTab"
      title-scroll
      title-gutter="5px"
      align="left"
      :animated-time="0"
    >
      <nut-tab-pane
        :pane-key="item.value"
        v-for="item in spaceList"
        :key="item.value"
        :title="item.label"
      >
        <ListComponent :space="item.value" :key="item.value"></ListComponent>
      </nut-tab-pane>
    </nut-tabs>
  </section>
</template>

<script setup>
import ListComponent from "./components/List.vue";
const spaceList = [
  {
    label: "会议室",
    value: "room",
  },
  {
    label: "办公区",
    value: "office",
  },
  {
    label: "开放工位",
    value: "openwork",
  },
];
const activeTab = ref("room");
provide("containerHeight", 120);
</script>
<style lang="less">
.space-page-container {
  --nut-tabs-horizontal-tab-line-color: #3f72ff !important;
  --nut-tabs-titles-item-active-color: black !important;
  --nut-tabs-horizontal-titles-item-active-line-width: 17px;
  --nut-tabs-titles-item-color: #737b8c;
  --nut-tabs-titles-item-font-size: 16px !important;
  .nut-tabs {
    height: 100% !important;
    background-color: #f1f2f3;
  }
  .nut-tabs__titles-item {
    width: auto !important;
  }
  .nut-tabs__titles-item__text {
    font-size: 16px !important;
  }
  .nut-tab-pane {
    padding: 0 !important;
    background-color: transparent;
  }
  .nut-tabs__content {
    flex: 1;
    // overflow: hidden;
    background-color: #f7f7f7;
  }
}
</style>
