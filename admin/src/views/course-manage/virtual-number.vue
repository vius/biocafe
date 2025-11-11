<template>
  <div class="virtual-number-form">
    <el-form
      :model="form"
      :rules="rules"
      ref="formRef"
      @submit.prevent="onSubmit"
      label-width="120px"
    >
      <el-form-item label="课程名称">
        <span>{{ form.title }}</span>
      </el-form-item>
      <el-form-item label="虚拟报名人数" prop="virtualRegCount">
        <el-input-number
          v-model="form.virtualRegCount"
          :min="0"
          :step="1"
          :precision="0"
        />
      </el-form-item>
    </el-form>
    <section class="flex justify-end mt-6">
      <el-button @click="close()">取消</el-button>
      <el-button type="primary" @click="onSubmit">保存</el-button>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import axios from "@/utils/axios";
import CourseApi from "@/api/admin/course";

const props = defineProps({
  value: {
    type: Object,
    default: () => ({}),
  },
});

const emits = defineEmits(["close"]);

const formRef = ref(null);

// 初始化表单数据
const form = reactive({
  id: props.value.id || "",
  title: props.value.title || "",
  virtualRegCount: props.value.virtualRegCount || 0,
});

// 表单验证规则
const rules = {
  virtualRegCount: [
    { required: true, message: "请输入虚拟报名人数", trigger: "blur" },
    {
      type: "number",
      min: 0,
      message: "虚拟报名人数不能小于0",
      trigger: "blur",
    },
  ],
};

// 提交表单
const onSubmit = async () => {
  if (!formRef.value) return;
  await formRef.value.validate().catch((error) => {
    console.error("表单验证失败", error);
    ElMessage.error("请填写正确的报名人数");
  });
  // 提交数据
  await axios.post(CourseApi.updatenumber, {
    id: form.id,
    initRegNum: form.virtualRegCount,
  });
  ElMessage.success("报名人数更新成功");
  close(true);
};

// 关闭对话框
const close = (refresh = false) => {
  emits("close", refresh);
};
</script>

<style scoped>
.virtual-number-form {
  padding: 20px;
}
</style>
