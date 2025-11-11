<template>
  <section class="page-container">
    <div class="header pt-5">
      <el-form inline class="base-form">
        <el-form-item label="发布人">
          <el-input
            v-model="state.query.userName"
            placeholder="请输入"
            clearable
          />
        </el-form-item>
        <el-form-item label="发布手机号">
          <el-input
            v-model="state.query.phone"
            placeholder="请输入"
            clearable
          />
        </el-form-item>
        <el-form-item label="项目名称">
          <el-input
            v-model="state.query.content"
            placeholder="请输入"
            clearable
          />
        </el-form-item>
        <el-form-item label="分类">
          <SelectCommonClass
            v-model="state.query.cateId"
            name="ProjectCate"
            :needAll="true"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="state.query.status" placeholder="全部" clearable>
            <el-option label="全部" :value="0" />
            <el-option label="上架" :value="1" />
            <el-option label="下架" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">查询</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-table :data="state.list" style="width: 100%" v-loading="loading">
      <el-table-column prop="id" label="编号" width="80" />
      <el-table-column prop="title" label="项目名称" width="150" />
      <el-table-column prop="cateText" label="分类" width="100" />
      <el-table-column
        prop="content"
        label="项目介绍"
        min-width="180"
        :show-overflow-tooltip="true"
      />
      <el-table-column label="项目图片" width="120">
        <template #default="{ row }">
          <el-image
            v-if="row.pics && row.pics.length > 0"
            :src="row.pics[0]"
            style="width: 60px; height: 60px"
            :preview-src-list="row.pics"
            :preview-teleported="true"
            :z-index="3000"
          >
          </el-image>
          <span v-else>无图片</span>
        </template>
      </el-table-column>
      <el-table-column prop="userName" label="发布人" width="120" />
      <el-table-column prop="phone" label="发布人手机号" width="140" />
      <el-table-column prop="statuText" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'">
            {{ row.statuText || (row.status === 1 ? "上架" : "下架") }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" width="180">
        <template #default="{ row }">
          {{ timeFormat(null, null, row.updateTime || row.createTime) }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }">
          <el-button
            v-if="row.status === 2"
            type="primary"
            size="small"
            @click="handleStatusChange(row.id, 1)"
            class="up-btn"
          >
            上架
          </el-button>
          <el-button
            v-if="row.status === 1"
            type="primary"
            size="small"
            @click="handleStatusChange(row.id, 2)"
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

    <div class="flex justify-end mb-5">
      <el-pagination
        v-model:current-page="state.pageInfo.pn"
        v-model:page-size="state.pageInfo.rn"
        :page-sizes="[10, 20, 50, 100]"
        layout="total,sizes, prev, pager, next, jumper"
        :total="state.pageInfo.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      >
      </el-pagination>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {
  getProjectList,
  updateProjectStatus,
  type ProjectItem,
  type ProjectListParams,
} from "@/api/admin/project";
import { timeFormat } from "@/utils";
import SelectCommonClass from "@/components/select-common-class/index.vue";

// 加载状态
const loading = ref(false);

// 状态管理
const state = reactive({
  query: {
    userName: "",
    phone: "",
    content: "",
    cateId: undefined,
    status: undefined,
  },
  pageInfo: {
    pn: 1,
    rn: 10,
    total: 0,
  },
  list: [] as ProjectItem[],
});

// 获取列表数据
const getList = async () => {
  loading.value = true;
  try {
    const params: ProjectListParams = {
      ...state.query,
      pn: state.pageInfo.pn,
      rn: state.pageInfo.rn,
    };
    const res = await getProjectList(params);
    state.list = res.list;
    state.pageInfo.total = res.total;
  } catch (error) {
    console.error("获取项目列表失败:", error);
    ElMessage.error("获取项目列表失败");
  } finally {
    loading.value = false;
  }
};

// 查询
const queryList = () => {
  state.pageInfo.pn = 1;
  getList();
};

// 重置查询
const resetQuery = () => {
  state.query = {
    userName: "",
    phone: "",
    content: "",
    cateId: undefined,
    status: undefined,
  };
  state.pageInfo.pn = 1;
  getList();
};

// 分页大小变化
const handleSizeChange = (val: number) => {
  state.pageInfo.rn = val;
  getList();
};

// 页码变化
const handleCurrentChange = (val: number) => {
  state.pageInfo.pn = val;
  getList();
};

// 状态变更（上下架）
const handleStatusChange = async (id: string, status: number) => {
  try {
    const actionText = status === 1 ? "上架" : "下架";
    await ElMessageBox.confirm(`确定要${actionText}该项目吗？`, "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    });

    await updateProjectStatus(id, status);
    ElMessage.success(`${actionText}成功`);

    // 刷新列表
    getList();
  } catch (error) {
    console.error("操作失败:", error);
    if (error !== "cancel") {
      ElMessage.error("操作失败");
    }
  }
};

// 初始加载
getList();
</script>

<style scoped>
.page-container {
  padding: 0 20px;
}

.header {
  margin-bottom: 20px;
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
