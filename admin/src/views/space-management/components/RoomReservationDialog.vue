<template>
  <el-dialog
    title="预约管理"
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    width="800px"
  >
    <div class="room-reservation-dialog">
      <div class="room-name">会议室名称：{{ room?.name }}</div>
      <section class="flex justify-between mb-4">
        <el-date-picker
          v-model="searchTime"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="X"
          @change="handleTimeChange"
          class="!max-w-[400px]"
        />
        <el-button type="primary" @click="handleAdd">新增预约</el-button>
      </section>
      <!-- 预约列表 -->
      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="beginTime" label="预约时间" min-width="180">
          <template #default="{ row }">
            {{ formatTime(row.beginTime) }} - {{ formatTime(row.endTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="name" label="预约人" />
        <el-table-column prop="phone" label="手机号" width="120" />
        <el-table-column prop="updateTime" label="更新时间" width="180">
          <template #default="{ row }">
            {{ formatTime(row.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="danger" link @click="handleDelete(row)"
              >取消预约</el-button
            >
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-area">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 30, 50]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </el-dialog>

  <!-- 新增预约弹窗 -->
  <el-dialog
    title="新增预约"
    v-model="showEditDialog"
    width="500px"
    append-to-body
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="100px"
      class="reservation-form"
    >
      <el-form-item label="预约人" prop="name">
        <el-input v-model="form.name" placeholder="请输入姓名" />
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="form.phone" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="预约时间" prop="time">
        <el-date-picker
          v-model="form.time"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="X"
          :disabled-date="disabledDate"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="showEditDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch } from "vue";
import type { FormInstance } from "element-plus";
import { ElMessage, ElMessageBox } from "element-plus";
import dayjs from "dayjs";
import {
  getRoomReservationList,
  addRoomReservation,
  deleteRoomReservation,
  type RoomReservation,
  type RoomItem,
} from "@/api/admin/room";

const props = defineProps<{
  modelValue: boolean;
  room?: RoomItem;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

// 表格数据
const tableData = ref<RoomReservation[]>([]);
const loading = ref(false);

// 分页数据
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
});

// 搜索时间范围
const searchTime = ref<Array<any>>([]);

// 时间范围改变
const handleTimeChange = () => {
  pagination.page = 1;
  getTableData();
};

// 获取预约列表
const getTableData = async () => {
  if (!props.room?.id) return;
  loading.value = true;
  try {
    const res = await getRoomReservationList({
      roomId: props.room.id,
      pn: pagination.page,
      rn: pagination.pageSize,
      beginTime:
        Array.isArray(searchTime.value) && searchTime.value.length
          ? Number(searchTime.value[0])
          : undefined,
      endTime:
        Array.isArray(searchTime.value) && searchTime.value.length
          ? Number(searchTime.value[1])
          : undefined,
    });
    tableData.value = res.list || [];
    pagination.total = res.total || 0;
  } catch (error) {
    console.error("获取预约列表失败：", error);
    ElMessage.error("获取预约列表失败");
  } finally {
    loading.value = false;
  }
};

// 编辑弹窗相关
const showEditDialog = ref(false);
const formRef = ref<FormInstance>();
const form = reactive({
  name: "",
  phone: "",
  time: [] as string[],
});

// 表单校验规则
const rules = {
  name: [{ required: true, message: "请输入预约人姓名", trigger: "blur" }],
  phone: [
    { required: true, message: "请输入手机号", trigger: "blur" },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: "请输入正确的手机号",
      trigger: "blur",
    },
  ],
  time: [{ required: true, message: "请选择预约时间", trigger: "change" }],
};

// 禁用的日期（今天之前的日期不可选）
const disabledDate = (time: Date) => {
  return time.getTime() < Date.now() - 8.64e7;
};

// 新增预约
const handleAdd = () => {
  form.name = "";
  form.phone = "";
  form.time = [];
  showEditDialog.value = true;
};

// 删除预约
const handleDelete = async (row: RoomReservation) => {
  try {
    await ElMessageBox.confirm("确定要取消该预约吗？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    });
    await deleteRoomReservation(row.id);
    ElMessage.success("取消成功");
    getTableData();
  } catch (error) {
    if (error !== "cancel") {
      console.error("取消失败：", error);
      ElMessage.error("取消失败");
    }
  }
};

// 保存预约
const handleSave = async () => {
  if (!formRef.value || !props.room?.id) return;
  try {
    await formRef.value.validate();
    const [beginTime, endTime] = form.time;

    await addRoomReservation({
      name: form.name,
      phone: form.phone,
      roomId: props.room.id,
      beginTime: Number(beginTime),
      endTime: Number(endTime),
    });

    ElMessage.success("预约成功");
    showEditDialog.value = false;
    getTableData();
  } catch (error) {
    if (error !== "cancel") {
      console.error("保存失败：", error);
      ElMessage.error("保存失败");
    }
  }
};

// 分页大小改变
const handleSizeChange = (val: number) => {
  pagination.pageSize = val;
  getTableData();
};

// 页码改变
const handleCurrentChange = (val: number) => {
  pagination.page = val;
  getTableData();
};

// 格式化时间
const formatTime = (timestamp: number) => {
  return dayjs(timestamp * 1000).format("YYYY-MM-DD HH:mm:ss");
};

// 监听弹窗打开，获取数据
watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      pagination.page = 1;
      pagination.pageSize = 10;
      pagination.total = 0;
      searchTime.value = [];
      getTableData();
    }
  }
);
</script>

<style scoped>
.room-reservation-dialog {
  .room-name {
    margin-bottom: 20px;
    font-size: 16px;
    font-weight: bold;
  }
}

.pagination-area {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.reservation-form {
  :deep(.el-date-editor) {
    width: 100%;
  }
}
</style>
