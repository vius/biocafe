<template>
  <div class="work-area-container page-container">
    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-form :inline="true" :model="searchForm">
        <el-form-item label="工区名称">
          <el-input v-model="searchForm.name" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="城市">
          <SelectRoomEnum
            v-model="searchForm.area"
            name="area"
            placeholder="全部"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.status"
            placeholder="全部"
            class="!w-40"
          >
            <el-option label="全部" :value="-1" />
            <el-option label="启用" :value="1" />
            <el-option label="停用" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="operation-bar flex justify-end">
      <el-button type="primary" @click="handleAdd">
        <el-icon><Plus /></el-icon>新增
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="tableData" style="width: 100%" v-loading="loading">
      <el-table-column type="index" label="编号" width="80" />
      <el-table-column prop="name" label="工区名称" />
      <el-table-column prop="areaName" label="城市" />
      <el-table-column prop="address" label="具体地址" />
      <el-table-column prop="contact" label="负责人" />
      <el-table-column prop="phone" label="手机号" width="140" />
      <el-table-column prop="statusName" label="状态" />
      <el-table-column
        prop="updateTime"
        label="更新时间"
        :formatter="timeFormat"
        width="180"
      />
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button link type="primary" @click="handleEdit(row)"
            >编辑</el-button
          >
          <el-button
            link
            :type="row.status === 1 ? 'danger' : 'primary'"
            @click="handleStatusChange(row)"
          >
            {{ row.status === 1 ? "停用" : "启用" }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination">
      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        :page-sizes="[10, 20, 30, 50]"
        layout="total, sizes, prev, pager, next"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <el-dialog
      v-model="formVisible"
      :title="currentId ? '编辑工区' : '新增工区'"
      width="500px"
      :destroy-on-close="true"
    >
      <work-area-form
        :id="currentId"
        @success="handleFormSuccess"
        @close="() => (formVisible = false)"
      />
    </el-dialog>

    <!-- 停用确认弹窗 -->
    <el-dialog v-model="confirmDialogVisible" title="停用确认" width="400px">
      <p>工区停用：工区对应的工位、办公室、会议室均会停用</p>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="confirmDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmStatusChange"
            >确认</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { Plus } from "@element-plus/icons-vue";
import { ElMessage } from "element-plus";
import WorkAreaForm from "./components/WorkAreaForm.vue";
import { getWorkAreaList, saveWorkArea } from "@/api/admin/room";
import type { WorkAreaItem, WorkAreaListParams } from "@/api/admin/room";
import SelectRoomEnum from "@/components/select-room-enum/index.vue";
import { timeFormat } from "@/utils";

// 加载状态
const loading = ref(false);

// 搜索表单
const searchForm = reactive({
  name: "",
  area: "",
  status: -1,
});

// 表格数据
const tableData = ref<WorkAreaItem[]>([]);

// 分页
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0,
});

// 表单控制
const formVisible = ref(false);
const currentId = ref<string | number>("");
const confirmDialogVisible = ref(false);
const currentRow = ref<WorkAreaItem | null>(null);

// 获取表格数据
const fetchData = async () => {
  try {
    loading.value = true;
    const params: WorkAreaListParams = {
      pn: pagination.currentPage,
      rn: pagination.pageSize,
      ...searchForm,
    };

    const res = await getWorkAreaList(params);
    tableData.value = res.list;
    pagination.total = res.total;
  } catch (error) {
    console.error("获取数据失败：", error);
    ElMessage.error("获取数据失败");
  } finally {
    loading.value = false;
  }
};

// 搜索方法
const handleSearch = () => {
  pagination.currentPage = 1;
  fetchData();
};

// 重置搜索
const resetSearch = () => {
  searchForm.name = "";
  searchForm.area = "";
  searchForm.status = -1;
  handleSearch();
};

// 新增按钮
const handleAdd = () => {
  currentId.value = "";
  formVisible.value = true;
};

// 编辑按钮
const handleEdit = (row: any) => {
  currentId.value = row.id;
  formVisible.value = true;
};

// 表单保存成功
const handleFormSuccess = () => {
  handleSearch();
};

// 状态变更
const handleStatusChange = (row: any) => {
  currentRow.value = row;
  if (row.status === 1) {
    confirmDialogVisible.value = true;
  } else {
    // 直接启用
    confirmStatusChange();
  }
};

// 确认状态变更
const confirmStatusChange = async () => {
  if (!currentRow.value) return;

  try {
    loading.value = true;
    // TODO: 调用接口更新状态
    await saveWorkArea({
      ...currentRow.value,
      status: currentRow.value.status === 1 ? 2 : 1,
    });

    // 模拟更新
    currentRow.value.status = currentRow.value.status === 1 ? 2 : 1;
    ElMessage.success("操作成功");
    confirmDialogVisible.value = false;
    fetchData();
  } catch (error) {
    console.error("状态更新失败：", error);
    ElMessage.error("状态更新失败");
  } finally {
    loading.value = false;
  }
};

// 分页方法
const handleSizeChange = (val: number) => {
  pagination.pageSize = val;
  fetchData();
};

const handleCurrentChange = (val: number) => {
  pagination.currentPage = val;
  fetchData();
};

// 页面加载时获取数据
onMounted(() => {
  fetchData();
});
</script>

<style scoped>
.work-area-container {
  padding: 20px;
}

.search-bar {
  background-color: #fff;
  border-radius: 4px;
}

.operation-bar {
  margin-bottom: 20px;
}

.pagination {
  margin-top: 10px;
  display: flex;
  justify-content: flex-end;
}

.dialog-footer {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
