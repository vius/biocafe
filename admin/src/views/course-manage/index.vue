<template>
  <section class="course-manage page-container">
    <section class="search-area">
      <el-form :inline="true" :model="state.query" class="demo-form-inline">
        <el-form-item label="课程名称">
          <el-input
            v-model="state.query.title"
            placeholder="请输入课程名称"
            clearable
          />
        </el-form-item>
        <el-form-item label="分类">
          <SelectCommonClass
            v-model="state.query.cateId"
            name="CourseCate"
            :needAll="true"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            class="!w-24"
            v-model="state.query.status"
            placeholder="请选择状态"
            clearable
          >
            <el-option label="全部" :value="0" />
            <el-option
              v-for="item in CourseStatusMap"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">查询</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </section>
    <section class="table-area">
      <section class="flex justify-end mb-4">
        <el-button type="primary" @click="addItem">新增课程</el-button>
      </section>
      <el-table :data="state.list" style="width: 100%">
        <el-table-column type="index" label="编号" width="60" />
        <el-table-column prop="title" label="课程名称" min-width="150" />
        <el-table-column prop="sessionList" label="培训场次" min-width="320">
          <template #default="scope">
            <div
              v-for="(session, index) in scope.row.sessionList"
              :key="index"
              class="text-[13px] leading-5"
            >
              {{ formatSessionTime(session.startTime, session.stopTime) }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="cateText" label="分类" width="100">
        </el-table-column>
        <el-table-column prop="initRegNum" label="虚拟报名" width="100" />
        <el-table-column prop="cityText" label="培训地点" width="100" />
        <el-table-column prop="address" label="具体地址" min-width="180" />
        <el-table-column prop="statusText" label="状态" width="80">
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" width="180">
          <template #default="scope">
            {{ timeFormat(null, null, scope.row.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button
              type="primary"
              size="small"
              text
              @click="editItem(scope.row)"
              >编辑</el-button
            >
            <el-button
              type="primary"
              size="small"
              text
              @click="updateVirtualNumber(scope.row)"
              >虚拟报名</el-button
            >
            <el-button
              v-if="scope.row.status === 2"
              type="success"
              size="small"
              text
              @click="updateStatus(scope.row, 1)"
              >上架</el-button
            >
            <el-button
              v-if="scope.row.status === 1"
              type="warning"
              size="small"
              text
              @click="updateStatus(scope.row, 2)"
              >下架</el-button
            >
            <el-button
              type="danger"
              text
              size="small"
              @click="deleteItem(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <section class="pagination-container">
        <TemplatePagination
          v-model:pageNum="state.pageInfo.pn"
          v-model:page-size="state.pageInfo.rn"
          :total="state.pageInfo.total"
          @refresh="getList"
        >
        </TemplatePagination>
      </section>
    </section>
  </section>
  <el-dialog
    v-model="editDialog.show"
    :title="editDialog.title"
    width="900px"
    :destroy-on-close="true"
  >
    <Edit :id="editDialog.data.id" @close="closeEditDialog"></Edit>
  </el-dialog>
  <el-dialog
    v-model="virtualNumberDialog.show"
    :title="virtualNumberDialog.title"
    width="500px"
    :destroy-on-close="true"
  >
    <VirtualNumber
      :value="virtualNumberDialog.data"
      @close="closeVirtualNumberDialog"
    ></VirtualNumber>
  </el-dialog>
</template>

<script setup>
import { reactive } from "vue";
import TemplatePagination from "@/components/pagination/index.vue";
import { useList } from "./hooks/useList";
import { useCommonData } from "@/hooks/useCommonData";
import CourseApi from "@/api/admin/course";
import Edit from "./edit.vue";
import VirtualNumber from "./virtual-number.vue";
import { ElMessage, ElMessageBox } from "element-plus";
import axios from "@/utils/axios";
import { timeFormat } from "@/utils/index";
import { useHeaderState } from "@/hooks/useHeaderState";
import SelectCommonClass from "@/components/select-common-class/index.vue";

const { updateHasBack, updatePageName } = useHeaderState();
updateHasBack(false);
updatePageName("课程管理");

const { CourseStatusMap, CourseCategoryMap } = useCommonData();

// 初始化列表数据
const { queryList, getList, state, resetQuery } = useList(CourseApi.list, {
  title: "",
  status: 0,
  cateId: 0,
});

// 编辑对话框
const editDialog = reactive({
  title: "",
  data: {},
  show: false,
});

// 虚拟报名人数对话框
const virtualNumberDialog = reactive({
  title: "设置虚拟报名人数",
  data: {},
  show: false,
});

// 关闭编辑对话框
const closeEditDialog = (refresh = false) => {
  if (refresh) {
    queryList();
  }
  editDialog.show = false;
};

// 关闭虚拟报名人数对话框
const closeVirtualNumberDialog = (refresh = false) => {
  if (refresh) {
    queryList();
  }
  virtualNumberDialog.show = false;
};

// 新增课程
const addItem = () => {
  editDialog.title = "新增课程";
  editDialog.data = {};
  editDialog.show = true;
};

// 编辑课程
const editItem = (row) => {
  editDialog.title = "编辑课程";
  editDialog.data = { ...row };
  editDialog.show = true;
};

// 更新虚拟报名人数
const updateVirtualNumber = (row) => {
  virtualNumberDialog.data = { ...row };
  virtualNumberDialog.show = true;
};

// 更新课程状态
const updateStatus = async (row, status) => {
  try {
    // 使用不同的确认文案，根据上架/下架状态
    let confirmMessage;
    let title = "提示";

    if (status === 1) {
      // 上架确认
      confirmMessage = "确定要上架该课程吗？";
    } else {
      // 下架确认
      confirmMessage =
        "1.课程下架将无法在小程序展示<br>2.请确保已处理完已报名此课程的用户";
      title = "课程下架";
    }

    await ElMessageBox.confirm(confirmMessage, title, {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
      dangerouslyUseHTMLString: status !== 1, // 允许HTML格式以支持换行
    });

    await axios.post(CourseApi.updatestatus, { id: row.id, status });
    ElMessage.success(`${status === 1 ? "上架" : "下架"}成功`);
    queryList();
  } catch (error) {
    if (error !== "cancel") {
      console.error("更新状态失败", error);
      ElMessage.error("操作失败");
    }
  }
};

// 删除课程
const deleteItem = async (row) => {
  try {
    await ElMessageBox.confirm("删除后无法恢复，确定要删除该课程吗？", "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    });

    await axios.post(CourseApi.delete, { id: row.id });
    ElMessage.success("删除成功");
    queryList();
  } catch (error) {
    if (error !== "cancel") {
      console.error("删除失败", error);
      ElMessage.error("删除失败");
    }
  }
};

// 格式化培训场次时间
const formatSessionTime = (startTime, endTime) => {
  if (!startTime || !endTime) return "";

  const start = timeFormat(null, null, startTime);
  const end = timeFormat(null, null, endTime);

  return `${start} - ${end}`;
};

// 获取分类标签
const getCategoryLabel = (categoryValue) => {
  const category = CourseCategoryMap.find(
    (item) => item.value === categoryValue
  );
  return category ? category.label : "未知";
};
</script>

<style scoped lang="less">
.course-manage {
  padding: 20px;
}

.search-area {
  background-color: #fff;
  border-radius: 4px;
}

.operation-area {
  margin-bottom: 20px;
}

.table-area {
  background-color: #fff;
  border-radius: 4px;
  .el-table {
    .el-button {
      margin: 0 !important;
      padding: 5px !important;
    }
  }
}

.pagination-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
