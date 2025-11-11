<template>
  <section>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
    >
      <el-form-item label="工区名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入工区名称" />
      </el-form-item>
      <el-form-item label="所属城市" prop="area">
        <selectRoomEnum v-model="formData.area" name="area" />
      </el-form-item>
      <el-form-item label="详细地址" prop="address">
        <el-input
          v-model="formData.address"
          type="textarea"
          placeholder="请输入详细地址"
        />
      </el-form-item>
      <el-form-item label="经度" prop="longitude">
        <el-input-number
          :min="-180"
          :max="180"
          v-model="formData.longitude"
          placeholder="请输入经度"
          :precision="6"
          class="!w-full"
        />
      </el-form-item>
      <el-form-item label="纬度" prop="latitude">
        <el-input-number
          class="!w-full"
          :min="-180"
          :max="180"
          :precision="6"
          v-model="formData.latitude"
          placeholder="请输入纬度"
        />
      </el-form-item>
      <el-form-item label="负责人" prop="contact">
        <el-input v-model="formData.contact" placeholder="请输入负责人姓名" />
      </el-form-item>
      <el-form-item label="联系方式" prop="phone">
        <el-input v-model="formData.phone" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="微信" prop="wechat">
        <el-input v-model="formData.wechat" placeholder="请输入微信" />
      </el-form-item>
    </el-form>
    <span class="dialog-footer">
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit">保存</el-button>
    </span>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, defineProps, defineEmits } from "vue";
import { ElMessage } from "element-plus";
import type { FormInstance, FormRules } from "element-plus";
import { getWorkAreaDetail, saveWorkArea } from "@/api/admin/room";
import selectRoomEnum from "@/components/select-room-enum/index.vue";

const props = defineProps<{
  id?: string | number | undefined;
}>();

const emit = defineEmits(["close", "success"]);

// 表单ref
const formRef = ref<FormInstance>();
// 表单ID
const formId = ref<string | number | undefined>(props.id);

// 表单数据
const formData: any = reactive({
  name: "",
  area: "",
  address: "",
  contact: "",
  phone: "",
  longitude: null,
  latitude: null,
});

// 表单规则
const formRules = reactive<FormRules>({
  name: [{ required: true, message: "请输入工区名称", trigger: "blur" }],
  area: [{ required: true, message: "请选择所属城市", trigger: "change" }],
  address: [{ required: true, message: "请输入详细地址", trigger: "blur" }],
  latitude: [{ required: true, message: "请输入纬度", trigger: "blur" }],
  longitude: [{ required: true, message: "请输入经度", trigger: "blur" }],
  contact: [{ required: true, message: "请输入负责人姓名", trigger: "blur" }],
  phone: [
    { required: true, message: "请输入手机号", trigger: "blur" },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: "请输入正确的手机号",
      trigger: "blur",
    },
  ],
});
const getDetail = async (id: any) => {
  const res: any = await getWorkAreaDetail(id);
  Object.assign(formData, res);
  if (res.mapInfo) {
    const mapInfo = JSON.parse(res.mapInfo);
    formData.latitude = mapInfo.latitude;
    formData.longitude = mapInfo.longitude;
  }
};
if (props.id) {
  formId.value = props.id;
  getDetail(props.id);
}

// 关闭弹窗
const handleClose = () => {
  emit("close");
};

// 表单提交
const handleSubmit = async () => {
  if (!formRef.value) return;

  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        formData.mapInfo = JSON.stringify({
          latitude: formData.latitude,
          longitude: formData.longitude,
        });
        await saveWorkArea(formData);

        ElMessage.success("保存成功");
        emit("success");
        handleClose();
      } catch (error) {
        console.error("保存失败：", error);
      }
    }
  });
};
</script>

<style scoped>
.dialog-footer {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

:deep(.el-dialog__body) {
  padding-top: 10px;
}
</style>
