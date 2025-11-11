<template>
  <nut-cell center>
    <section class="cell-item flex w-full justify-center items-center">
      <p
        class="w-24 font-bold text-sm text-[#192234] mr-1"
        :class="{ 'show-require-star': !!props.require }"
      >
        {{ props.title }}
      </p>
      <section class="flex-1">
        <slot></slot>
      </section>
      <RectRight size="12" color="#99A2B2" v-if="!props.hideLink" />
    </section>
  </nut-cell>
</template>

<script setup>
import { RectRight } from "@nutui/icons-vue-taro";
const props = defineProps(["title", "hideLink", "require"]);
</script>

<style lang="less">
.cell-item {
  .nut-radio-group {
    position: relative;
    top: 3px;
  }
  .show-require-star {
    &::after {
      margin-left: 4px;
    }
  }
}
</style>
