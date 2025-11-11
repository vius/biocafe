<template>
  <section class="w-full overflow-hidden common-tabs-container">
    <nut-tabs
      v-model="activeTab"
      title-scroll
      title-gutter="5px"
      align="left"
      @change="handleTabChange"
    >
      <nut-tab-pane
        v-for="item in tabList"
        :key="item.value"
        :title="item.label"
        :pane-key="item.value"
      >
      </nut-tab-pane>
    </nut-tabs>
  </section>
</template>

<script setup>
import { ref, onMounted, defineProps, defineEmits } from "vue";

const props = defineProps({
  list: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["change"]);

const activeTab = ref("");
const tabList = ref([]);

onMounted(() => {
  tabList.value = props.list;
  activeTab.value =
    props.defaultTab ||
    (tabList.value.length > 0 ? tabList.value[0].paneKey : "1");
  emit("change", activeTab.value);
});

const handleTabChange = (target) => {
  emit("change", target?.paneKey);
};
</script>

<style lang="less"></style>
