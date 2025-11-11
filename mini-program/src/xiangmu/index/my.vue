<template>
  <section class="flex-1 flex flex-col v2-theme p-0 pt-3">
    <nut-tabs
      v-model="activeTab"
      title-scroll
      title-gutter="5px"
      align="left"
      class="common-tabs-container flex-1"
    >
      <nut-tab-pane title="在线" :pane-key="1">
        <MyProjectList :status="1" v-if="activeTab === '1'" />
      </nut-tab-pane>
      <nut-tab-pane title="已下架" :pane-key="2">
        <MyProjectList :status="2" v-if="activeTab === '2'" />
      </nut-tab-pane>
    </nut-tabs>
  </section>
</template>

<script setup>
import { ref, watch } from "vue";
import MyProjectList from "./components/MyProjectList.vue";
const activeTab = ref("1");
</script>

<style lang="less">
.nut-tabs__content {
  height: 100%;
  .nut-tab-pane {
    height: 100%;
  }
}
.nut-tabs__list {
  padding: 0 12px;
  box-sizing: border-box;
}
</style>
