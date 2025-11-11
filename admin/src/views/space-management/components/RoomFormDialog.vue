<template>
  <el-dialog
    :title="title"
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    width="600px"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="100px"
      class="room-form"
    >
      <el-form-item label="空间名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入" />
      </el-form-item>

      <el-form-item label="空间类型" prop="space">
        <el-select v-model="form.space" placeholder="请选择" class="!w-full">
          <el-option
            v-for="item in spaceEnums.space"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="所属工区" prop="roomManageId">
        <el-select
          v-model="form.roomManageId"
          placeholder="请选择"
          class="!w-full"
        >
          <el-option
            v-for="item in roomManageList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="展示定价" prop="price">
        <el-input v-model="form.price" placeholder="请输入定价，如100">
          <template #append>元/时</template>
        </el-input>
      </el-form-item>

      <el-form-item label="容纳人数" prop="nums">
        <el-select v-model="form.nums" placeholder="请选择" class="!w-full">
          <el-option
            v-for="item in spaceEnums.nums"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="介绍说明" prop="info">
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="4"
          placeholder="请输入预定说明等信息"
        />
      </el-form-item>

      <el-form-item label="介绍图片" prop="pic">
        <ImageUpload v-model:url="form.pic" :limit="5"></ImageUpload>
      </el-form-item>
    </el-form>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="$emit('update:modelValue', false)">取消</el-button>
        <el-button type="primary" @click="handleSave" :loading="saving">
          保存
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from "vue";
import type { FormInstance, UploadProps } from "element-plus";
import { ElMessage } from "element-plus";
import {
  getRoomDetail,
  saveRoom,
  type SpaceEnums,
  getWorkAreaList,
} from "@/api/admin/room";
import ImageUpload from "@/components/image-upload/index.vue";

const props = defineProps<{
  modelValue: boolean;
  spaceEnums: SpaceEnums;
  roomId?: number;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  success: [];
}>();

const roomManageList: any = ref([]);
const getRoomManageList = async () => {
  const res = await getWorkAreaList({
    rn: 10000,
    pn: 1,
    status: 1,
  });
  roomManageList.value = res.list.map((item) => ({
    value: item.id,
    label: item.name,
  }));
};
getRoomManageList();
// 标题
const title = computed(() => (props.roomId ? "编辑商品" : "新增商品"));

// 表单ref
const formRef = ref<FormInstance>();

// 表单数据
const form = reactive({
  name: "",
  space: "",
  roomManageId: "",
  price: "",
  nums: "",
  remark: "",
  pic: "",
});

// 保存中状态
const saving = ref(false);

// 表单校验规则
const rules = {
  name: [{ required: true, message: "请输入空间名称", trigger: "blur" }],
  space: [{ required: true, message: "请选择空间类型", trigger: "change" }],
  roomManageId: [
    { required: true, message: "请选择所属工区", trigger: "change" },
  ],
  price: [{ required: true, message: "请输入展示定价", trigger: "blur" }],
  nums: [{ required: true, message: "请选择容纳人数", trigger: "change" }],
  pic: [{ required: true, message: "请上传介绍图片", trigger: "change" }],
};

// 获取详情
const getDetail = async () => {
  try {
    // biome-ignore lint/style/noNonNullAssertion: <explanation>
    const data = await getRoomDetail(props.roomId!);
    Object.assign(form, data);
  } catch (error) {
    console.error("获取详情失败：", error);
    ElMessage.error("获取详情失败");
  }
};

// 保存
const handleSave = async () => {
  if (!formRef.value) return;
  try {
    await formRef.value.validate();
    saving.value = true;
    const data: any = {
      ...form,
    };
    if (props.roomId) {
      data.id = props.roomId;
    }
    await saveRoom({
      ...data,
    });

    ElMessage.success(`${props.roomId ? "编辑" : "新增"}成功`);
    emit("success");
    emit("update:modelValue", false);
  } catch (error) {
    console.error("保存失败：", error);
    ElMessage.error("保存失败");
  } finally {
    saving.value = false;
  }
};

// 监听弹窗打开，获取详情
watch(
  () => props.modelValue,
  (val) => {
    if (val && props.roomId) {
      getDetail();
    } else if (!val) {
      // 关闭弹窗时重置表单
      formRef.value?.resetFields();
      form.pic = "";
      form.remark = "";
    }
  }
);
</script>

<style scoped>
.room-form {
  :deep(.el-upload-list) {
    width: 100%;
  }
}
</style>
