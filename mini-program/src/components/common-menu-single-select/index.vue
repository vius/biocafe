<template>
  <scroll-view
    :scroll-y="true"
    class="flex overflow-auto min-h-[64px] max-h-[50vh] !w-full bg-[#f6f7f8]"
  >
    <div class="grid grid-cols-3 gap-2 p-3">
      <p
        v-for="item in props.list"
        :key="item.id"
        @click="toggleSelection(item)"
        :class="[
          'p-2 rounded text-xs flex items-center justify-center w-full box-border bg-[#EBECEE] text-[var(--text-color)]',
          selected === item.id ? '!text-white bg-[var(--theme-color)]' : '',
        ]"
      >
        {{ item.value }}
      </p>
    </div>
  </scroll-view>
</template>

<script setup>
import { reactive, toRefs, onMounted, ref, computed } from "vue";
const emit = defineEmits(["close"]);
const props = defineProps({
  value: {
    type: Number,
    default: 0,
  },
  list: {
    type: Array,
    default: () => [],
  },
});

const selected = ref(props.value);

const close = (data) => {
  emit("close", data);
};

const toggleSelection = (item) => {
  selected.value = item.id;
  setTimeout(() => {
    close(item);
  }, 300);
};
</script>
<style lang="less"></style>
