<template>
  <section class="flex-1 flex flex-col v2-theme p-0 pt-3">
    <nut-tabs
      v-model="activeTab"
      title-scroll
      title-gutter="5px"
      align="left"
      class="common-tabs-container flex-1"
    >
      <nut-tab-pane title="在售" pane-key="1">
        <MyProjectList :status="1" v-if="activeTab === '1'" />
      </nut-tab-pane>
      <nut-tab-pane title="已下架" pane-key="2">
        <MyProjectList :status="2" v-if="activeTab === '2'" />
      </nut-tab-pane>
    </nut-tabs>
  </section>
</template>

<script setup>
import { ref } from "vue";
import MyProjectList from "./components/MyProjectList.vue";

const activeTab = ref("1");
</script>

<style lang="less">
.btn-action {
  padding: 4px 12px;
  font-size: 14px;
  color: #666;
  background-color: #f5f5f5;
  border: none;
  border-radius: 4px;
}

.btn-action-primary {
  padding: 4px 12px;
  font-size: 14px;
  color: #fff;
  background-color: #5c92ff;
  border: none;
  border-radius: 4px;
}
.common-tabs-container {
  .nut-tabs__list {
    padding: 0 12px;
    box-sizing: border-box;
  }
}
</style>
