<template>
  <view class="h-screen overflow-hidden flex flex-col bg-gray">
    <section class="flex-1 flex flex-col overflow-hidden">
      <Market v-if="navigationRef?.activeTab === 'marketplace'" />
      <My v-if="navigationRef?.activeTab === 'profile'" />
    </section>
    <BottomNavigation ref="navigationRef" />
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import BottomNavigation from "./components/BottomNavigation.vue";
import Market from "./market.vue";
import My from "./my.vue";

const navigationRef = ref(null);
</script>
<style></style>
