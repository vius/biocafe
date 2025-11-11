<template>
  <nut-dialog
    v-model:visible="show"
    teleport="#app"
    :close-on-click-overlay="false"
    :no-footer="true"
    custom-class="confirm-dialog"
    pop-class="confirm-dialog-popup"
  >
    <template #header>
      <div class="font-bold text-base">{{ props.title }}</div>
    </template>
    <div class="text-sm text-[#192234]">
      {{ props.content }}
    </div>
    <div class="flex justify-between mt-5 px-4 gap-3">
      <nut-button
        shape="square"
        @click="handleCancel"
        class="flex-1 !rounded text-sm"
        >取消</nut-button
      >
      <nut-button
        shape="square"
        @click="handleConfirm"
        class="flex-1 !rounded text-sm"
        type="primary"
        color="#5C92FF"
        >确定</nut-button
      >
    </div>
  </nut-dialog>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  // Dialog title
  title: {
    type: String,
    default: "确认",
  },
  // Dialog content
  content: {
    type: String,
    default: "",
  },
  // Control visibility from parent
  visible: {
    type: Boolean,
    default: false,
  },
});

const emits = defineEmits(["update:visible", "confirm", "cancel"]);

// Local visibility state
const show = ref(props.visible);

// Watch for changes in the visible prop
watch(
  () => props.visible,
  (newVal) => {
    show.value = newVal;
  }
);

// Watch for changes in the local show state
watch(
  () => show.value,
  (newVal) => {
    emits("update:visible", newVal);
  }
);

// Handle confirm button click
const handleConfirm = () => {
  emits("confirm");
};

// Handle cancel button click
const handleCancel = () => {
  emits("cancel");
  show.value = false;
};
</script>

<style lang="less">
.confirm-dialog-content {
  padding: 8px 0;
  text-align: center;
  font-size: 14px;
  color: #333;
  line-height: 1.5;
}
.confirm-dialog-popup {
  --nut-popup-border-radius: 8px !important;
  z-index: 1000;
}
.confirm-dialog {
  .nut-dialog__content {
    margin-bottom: 0;
  }
}
</style>
