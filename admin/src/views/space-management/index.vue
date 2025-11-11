<template>
  <div class="space-management-container page-container">
    <!-- 搜索区域 -->
    <div class="search-area">
      <el-form :inline="true" :model="searchForm" class="demo-form-inline">
        <el-form-item label="空间名称">
          <el-input v-model="searchForm.name" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="类型">
          <el-select
            v-model="searchForm.space"
            placeholder="全部"
            class="!w-32"
            clearable
          >
            <el-option
              v-for="item in spaceEnums.space"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.status"
            placeholder="全部"
            class="!w-32"
          >
            <el-option label="全部" :value="-1" />
            <el-option label="上架" :value="1" />
            <el-option label="下架" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="operation-area flex justify-end">
      <el-button type="primary" @click="handleAdd">新增空间</el-button>
    </div>

    <!-- 表格区域 -->
    <el-table :data="tableData" style="width: 100%" v-loading="loading">
      <el-table-column type="index" label="编号" width="80" />
      <el-table-column prop="name" label="空间名称" />
      <el-table-column prop="spaceName" label="分类" />
      <el-table-column prop="roomManageInfo.name" label="所属工区" />
      <el-table-column prop="roomManageInfo.address" label="具体地址" />
      <el-table-column prop="price" label="金额" />
      <el-table-column prop="numsName" label="容纳人数" />
      <el-table-column prop="statusName" label="状态">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'">
            {{ row.status === 1 ? "上架" : "下架" }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="updateTime" label="更新时间">
        <template #default="{ row }">
          {{ formatTime(row.updateTime) }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="{ row }">
          <el-button type="primary" link @click="handlePreview(row)"
            >预约</el-button
          >
          <el-button type="primary" link @click="handleEdit(row)"
            >编辑</el-button
          >
          <el-button type="primary" link @click="handleStatus(row)">
            {{ row.status === 1 ? "下架" : "上架" }}
          </el-button>
          <el-button type="danger" link @click="handleDelete(row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页区域 -->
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

    <!-- 预约管理弹窗 -->
    <room-reservation-dialog
      v-model="showReservationDialog"
      :room="currentRoom"
    />

    <!-- 新增/编辑弹窗 -->
    <room-form-dialog
      v-model="showFormDialog"
      :room-id="currentRoom?.id"
      :space-enums="spaceEnums"
      @success="handleFormSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import RoomReservationDialog from "./components/RoomReservationDialog.vue";
import RoomFormDialog from "./components/RoomFormDialog.vue";
import {
  getRoomList,
  getRoomEnums,
  saveRoom,
  deleteRoom,
  type RoomItem,
  type SpaceEnums,
} from "@/api/admin/room";
import dayjs from "dayjs";

// 搜索表单数据
const searchForm = reactive({
  name: "",
  space: "",
  status: -1,
});

// 表格数据
const tableData = ref<RoomItem[]>([]);
const loading = ref(false);

// 分页数据
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
});

// 空间相关枚举值
const spaceEnums = reactive<SpaceEnums>({
  area: [],
  nums: [],
  space: [],
});

// 预约管理相关
const showReservationDialog = ref(false);
const currentRoom = ref<RoomItem>();

// 新增/编辑相关
const showFormDialog = ref(false);

// 获取表格数据
const getTableData = async () => {
  loading.value = true;
  try {
    const params = {
      name: searchForm.name || undefined,
      space: searchForm.space || undefined,
      status: searchForm.status,
      pn: pagination.page,
      rn: pagination.pageSize,
    };
    const res = await getRoomList(params);
    tableData.value = res.list;
    pagination.total = res.total;
  } catch (error) {
    console.error("获取数据失败：", error);
    ElMessage.error("获取数据失败");
  } finally {
    loading.value = false;
  }
};

// 获取枚举值
const getEnums = async () => {
  try {
    const res = await getRoomEnums();
    Object.assign(spaceEnums, res);
  } catch (error) {
    console.error("获取枚举值失败：", error);
    ElMessage.error("获取枚举值失败");
  }
};

// 搜索
const handleSearch = () => {
  pagination.page = 1;
  getTableData();
};

// 重置
const handleReset = () => {
  searchForm.name = "";
  searchForm.space = "";
  searchForm.status = -1;
  pagination.page = 1;
  getTableData();
};

// 新增
const handleAdd = () => {
  currentRoom.value = undefined;
  showFormDialog.value = true;
};

// 预约
const handlePreview = (row: RoomItem) => {
  currentRoom.value = row;
  showReservationDialog.value = true;
};

// 编辑
const handleEdit = (row: RoomItem) => {
  currentRoom.value = row;
  showFormDialog.value = true;
};

// 上下架
const handleStatus = async (row: RoomItem) => {
  try {
    const newStatus = row.status === 1 ? 2 : 1;
    const data: any = {
      ...row,
      status: newStatus,
    };
    const actionText = newStatus === 1 ? "上架" : "下架";
    if (newStatus === 2) {
      await ElMessageBox.confirm("下架将无法在小程序展示?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      });
    }
    await saveRoom(data);
    ElMessage.success(`${actionText}成功`);
    getTableData();
  } catch (error) {
    if (error !== "cancel") {
      console.error("操作失败：", error);
      ElMessage.error("操作失败");
    }
  }
};

// 删除
const handleDelete = async (row: RoomItem) => {
  try {
    await ElMessageBox.confirm("删除后将无法在小程序展示？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    });

    await deleteRoom(row.id);
    ElMessage.success("删除成功");
    getTableData();
  } catch (error) {
    if (error !== "cancel") {
      console.error("删除失败：", error);
      ElMessage.error("删除失败");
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

// 表单提交成功
const handleFormSuccess = () => {
  getTableData();
};

// 页面加载时获取数据
onMounted(() => {
  getEnums();
  getTableData();
});
</script>

<style scoped>
.space-management-container {
  padding: 20px;
}

.search-area {
  background-color: #fff;
  border-radius: 4px;
}

.operation-area {
  margin-bottom: 20px;
}

.pagination-area {
  display: flex;
  justify-content: flex-end;
}
</style>
