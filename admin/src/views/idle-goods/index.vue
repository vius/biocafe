<template>
  <div class="idle-goods-container page-container">
    <div class="header">
      <div class="search-container">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="发布人">
            <el-input
              v-model="searchForm.userName"
              placeholder="请输入"
              clearable
            ></el-input>
          </el-form-item>
          <el-form-item label="发布手机号">
            <el-input
              v-model="searchForm.phone"
              placeholder="请输入"
              clearable
            ></el-input>
          </el-form-item>
          <el-form-item label="商品名称">
            <el-input
              v-model="searchForm.content"
              placeholder="请输入"
              clearable
            ></el-input>
          </el-form-item>
          <el-form-item label="分类">
            <SelectProductClass v-model="searchForm.cateId" />
          </el-form-item>
          <el-form-item label="状态">
            <el-select
              v-model="searchForm.status"
              placeholder="全部"
              clearable
              style="width: 120px"
            >
              <el-option label="全部" :value="0"></el-option>
              <el-option :label="'上架'" :value="1"></el-option>
              <el-option :label="'下架'" :value="2"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <el-table
      :data="tableData"
      style="width: 100%"
      v-loading="loading"
      :show-overflow-tooltip="true"
    >
      <el-table-column prop="id" label="编号" width="80"></el-table-column>
      <el-table-column
        prop="content"
        label="商品名称"
        min-width="120"
      ></el-table-column>
      <el-table-column label="商品图" width="120">
        <template #default="scope">
          <el-image
            v-if="scope.row.pics && scope.row.pics.length > 0"
            :src="scope.row.pics[0]"
            style="width: 60px; height: 60px"
            :preview-src-list="scope.row.pics"
            :preview-teleported="true"
            :z-index="3000"
          >
          </el-image>
          <span v-else>无图片</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="cateText"
        label="分类"
        width="100"
      ></el-table-column>
      <el-table-column prop="price" label="价格" width="100">
        <template #default="scope">
          <span>{{ scope.row.price || "面议" }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="userName"
        label="发布人"
        width="120"
      ></el-table-column>
      <el-table-column
        prop="phone"
        label="发布人手机号"
        width="140"
      ></el-table-column>
      <el-table-column prop="statusText" label="状态" width="100">
      </el-table-column>
      <el-table-column
        prop="updateTime"
        label="更新时间"
        width="180"
        :formatter="timeFormat"
      ></el-table-column>
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="scope">
          <el-button
            v-if="scope.row.status === 2"
            type="primary"
            size="small"
            @click="handleStatusChange(scope.row.id, 1)"
            class="up-btn"
          >
            上架
          </el-button>
          <el-button
            v-if="scope.row.status === 1"
            type="primary"
            size="small"
            @click="handleStatusChange(scope.row.id, 2)"
            class="down-btn"
            style="
              color: #409eff;
              background-color: #fff;
              border-color: #409eff;
            "
          >
            下架
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {
  getIdleList,
  updateIdleStatus,
  type IdleItem,
  type IdleListParams,
} from "@/api/admin/idle";
import SelectProductClass from "@/components/select-product-class/index.vue";
import { timeFormat } from "@/utils/index";

// 搜索表单
const searchForm: any = reactive<IdleListParams>({
  userName: "",
  phone: "",
  content: "",
  cateId: undefined,
  status: 0,
});

// 分类选项（需要从配置接口获取，这里先模拟数据）
const categoryOptions = ref([
  { value: 1, label: "电子产品" },
  { value: 2, label: "家居用品" },
  { value: 3, label: "服装鞋帽" },
  { value: 4, label: "图书音像" },
  { value: 5, label: "其他" },
]);

// 表格数据
const tableData = ref<IdleItem[]>([]);
const loading = ref(false);
const total = ref(0);
const currentPage = ref(1);
const pageSize = ref(10);

// 获取列表数据
const fetchData = async () => {
  loading.value = true;
  try {
    const params: IdleListParams = {
      ...searchForm,
      pn: currentPage.value,
      rn: pageSize.value,
    };
    const res = await getIdleList(params);
    tableData.value = res.list;
    total.value = res.total;
  } catch (error) {
    console.error("获取闲置商品列表失败:", error);
    ElMessage.error("获取闲置商品列表失败");
  } finally {
    loading.value = false;
  }
};

// 搜索
const handleSearch = () => {
  currentPage.value = 1;
  fetchData();
};

// 重置搜索
const resetSearch = () => {
  // biome-ignore lint/complexity/noForEach: <explanation>
  Object.keys(searchForm).forEach((key) => {
    searchForm[key as keyof IdleListParams] = "";
  });
  searchForm.cateId = undefined;
  searchForm.status = 0;
  currentPage.value = 1;
  fetchData();
};

// 分页大小变化
const handleSizeChange = (val: number) => {
  pageSize.value = val;
  fetchData();
};

// 页码变化
const handleCurrentChange = (val: number) => {
  currentPage.value = val;
  fetchData();
};

// 状态变更（上下架）
const handleStatusChange = async (id: string, status: number) => {
  try {
    const actionText = status === 1 ? "上架" : "下架";
    await ElMessageBox.confirm(`确定要${actionText}该闲置商品吗？`, "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    });

    await updateIdleStatus(id, status);
    ElMessage.success(`${actionText}成功`);

    // 刷新列表
    fetchData();
  } catch (error) {
    console.error("操作失败:", error);
    if (error !== "cancel") {
      ElMessage.error("操作失败");
    }
  }
};

onMounted(() => {
  fetchData();
});
</script>

<style scoped>
.idle-goods-container {
  padding: 0 20px;
}

.header {
  margin-bottom: 20px;
}

.search-container {
  margin-top: 20px;
  padding: 15px;
  /* background-color: #f5f7fa; */
  border-radius: 4px;
}

.pagination-container {
  margin-bottom: 20px;
  display: flex;
  justify-content: flex-end;
}

/* 上下架按钮样式 */
.up-btn {
  color: #fff;
  background-color: #409eff;
  border-color: #409eff;
}

.down-btn {
  color: #409eff;
  background-color: #fff;
  border-color: #409eff;
}
</style>

<style>
/* 确保图片预览层级足够高 */
/* .el-image-viewer__wrapper {
  z-index: 3000 !important;
}

.el-image-viewer__mask {
  z-index: 2999 !important;
} */
</style>
