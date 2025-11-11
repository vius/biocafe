<template>
  <div class="enrollment-record-container page-container">
    <!-- 搜索区域 -->
    <div class="search-area">
      <div class="search-item">
        <span class="label">姓名</span>
        <el-input
          v-model="searchForm.userName"
          placeholder="请输入"
          class="input-with-select"
        ></el-input>
      </div>
      <div class="search-item">
        <span class="label">手机号</span>
        <el-input
          v-model="searchForm.phone"
          placeholder="请输入"
          class="input-with-select"
        ></el-input>
      </div>
      <div class="search-item">
        <span class="label">课程名称</span>
        <el-select
          v-model="searchForm.courseId"
          filterable
          placeholder="请输入课程名称搜索"
          class="input-with-select"
        >
          <el-option
            v-for="item in courseList"
            :key="item.id"
            :label="item.title"
            :value="item.id"
          >
            <span>{{ item.title }}</span>
          </el-option>
        </el-select>
      </div>
      <div class="search-item">
        <span class="label">报名时间</span>
        <el-date-picker
          v-model="searchForm.regStartTime"
          type="date"
          placeholder="开始时间"
          format="YYYY/MM/DD"
          class="date-picker"
        ></el-date-picker>
      </div>
      <!-- <div class="search-item">
        <span class="label">至</span>
        <el-date-picker
          v-model="searchForm.regStopTime"
          type="date"
          placeholder="结束时间"
          format="YYYY/MM/DD"
          class="date-picker"
        ></el-date-picker>
      </div> -->
      <el-button type="primary" @click="searchRecords">查询</el-button>
      <el-button @click="resetSearch">重置</el-button>
    </div>

    <!-- 表格区域 -->
    <el-table :data="tableData" style="width: 100%" v-loading="loading">
      <el-table-column
        label="编号"
        type="index"
        width="70"
        align="center"
      ></el-table-column>
      <el-table-column label="报名时间" min-width="130">
        <template #default="scope">
          {{ new Date(scope.row.createTime * 1000).toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column
        prop="userName"
        label="姓名"
        min-width="100"
      ></el-table-column>
      <el-table-column
        prop="phone"
        label="手机号"
        min-width="120"
      ></el-table-column>
      <el-table-column
        prop="courseTitle"
        label="课程名称"
        min-width="150"
      ></el-table-column>
      <el-table-column label="报名培训场次" min-width="150">
        <template #default="scope">
          <p v-if="scope.row.sessionId">
            {{ timeFormat(null, null, scope.row.sessionStartTime) }}
            -
            {{ timeFormat(null, null, scope.row.sessionStopTime) }}
          </p>
        </template>
      </el-table-column>
      <el-table-column
        prop="cityText"
        label="培训地点"
        min-width="100"
      ></el-table-column>
      <el-table-column
        prop="address"
        label="具体地址"
        min-width="200"
      ></el-table-column>
      <el-table-column
        prop="payStatusText"
        label="状态"
        width="100"
        align="center"
      >
      </el-table-column>
      <el-table-column label="操作" min-width="160" fixed="right">
        <template #default="scope">
          <div class="operation-buttons">
            <el-button type="primary" link @click="editRecord(scope.row)"
              >编辑</el-button
            >
            <el-button
              type="primary"
              v-if="scope.row.payStatus !== 2"
              link
              @click="cancelRecord(scope.row)"
              >取消</el-button
            >
            <el-button
              type="primary"
              link
              v-if="scope.row.payStatus === 1"
              @click="payRecord(scope.row)"
              >缴费</el-button
            >
          </div>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页区域 -->
    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        background
      >
      </el-pagination>
    </div>

    <!-- 修改报名记录弹窗 -->
    <EditEnrollmentDialog
      v-model:visible="editDialogVisible"
      :record="currentRecord"
      @confirm="handleEditConfirm"
    />

    <!-- 取消确认弹窗 -->
    <el-dialog
      v-model="cancelDialogVisible"
      title="取消确认"
      width="500px"
      destroy-on-close
    >
      <div class="confirm-content">
        <p>取消之后则会在小程序展示用户课程报名已取消，请二次确认</p>
      </div>
      <div class="dialog-footer">
        <el-button @click="cancelDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmCancel">确认</el-button>
      </div>
    </el-dialog>

    <!-- 缴费确认弹窗 -->
    <el-dialog
      v-model="payDialogVisible"
      title="缴费确认"
      width="400px"
      destroy-on-close
    >
      <div class="confirm-content">
        <p>请确认用户已缴费</p>
      </div>
      <div class="dialog-footer">
        <el-button @click="payDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmPay">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage } from "element-plus";
import {
  getRegistrationList,
  updateRegistrationPayment,
  saveRegistration,
  getCourseList,
} from "@/api/admin/course";
import EditEnrollmentDialog from "./components/EditEnrollmentDialog.vue";

// 使用从 API 导出的 Registration 类型
import type { Registration } from "@/api/admin/course";
import { timeFormat } from "@/utils";

interface SearchFormType {
  userName: string;
  phone: string;
  courseId: number | null;
  regStartTime: string | null;
  regStopTime?: string | null;
}

// 搜索表单
const searchForm = reactive<SearchFormType>({
  userName: "",
  phone: "",
  courseId: null,
  regStartTime: null,
  regStopTime: null,
});

// 表格数据
const tableData = ref<Registration[]>([]);

// 分页相关
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);

// 加载状态
const loading = ref(false);

// 编辑弹窗
const editDialogVisible = ref(false);
const currentRecord = ref<Registration | null>(null);

// 取消弹窗
const cancelDialogVisible = ref(false);

// 缴费弹窗
const payDialogVisible = ref(false);

// 课程列表
const courseList = ref<Array<{ id: number; title: string }>>([]);

const initCourseList = async () => {
  try {
    const res = await getCourseList({ pn: 1, rn: 1000 });
    courseList.value = res.list.map((item) => ({
      id: item.id,
      title: item.title,
    }));
  } catch (error) {
    console.error("获取课程列表失败:", error);
    ElMessage.error("获取课程列表失败");
  }
};
initCourseList();
// 查询记录
const searchRecords = async () => {
  loading.value = true;
  try {
    // 构建查询参数
    const params: any = {
      ...searchForm,
      pn: currentPage.value,
      rn: pageSize.value,
    };

    const res = await getRegistrationList(params);
    total.value = res.total;

    // 处理返回的数据，添加前端显示所需的字段
    tableData.value = res.list || [];
    // ElMessage.success("查询成功");
  } catch (error) {
    console.error("查询报名记录失败:", error);
    ElMessage.error("查询报名记录失败");
  } finally {
    loading.value = false;
  }
};

// 重置搜索
const resetSearch = () => {
  searchForm.userName = "";
  searchForm.phone = "";
  searchForm.courseId = null;
  searchForm.regStartTime = null;
  // searchForm.regStopTime = null;
  searchRecords();
};

// 编辑记录
const editRecord = (row: Registration) => {
  currentRecord.value = row;
  editDialogVisible.value = true;
};

// 处理编辑确认
const handleEditConfirm = async (formData: any) => {
  if (!currentRecord.value) return;

  try {
    // 需要保存的数据
    const saveData = {
      id: currentRecord.value.id,
      courseId: formData.courseId,
      sessionId: formData.sessionId,
    };

    await saveRegistration(saveData);

    // 更新本地数据
    if (currentRecord.value) {
      currentRecord.value.courseTitle = formData.courseName;
      currentRecord.value.courseId = formData.courseId;
      if (currentRecord.value.session) {
        currentRecord.value.session = formData.session;
      } else {
        currentRecord.value.session = formData.session;
      }
      ElMessage.success("编辑成功");
    }

    editDialogVisible.value = false;
    // 刷新数据
    searchRecords();
  } catch (error) {
    console.error("编辑报名记录失败:", error);
    ElMessage.error("编辑报名记录失败");
  }
};

// 取消记录
const cancelRecord = (row: Registration) => {
  currentRecord.value = row;
  cancelDialogVisible.value = true;
};

// 确认取消
const confirmCancel = async () => {
  if (!currentRecord.value) return;

  await updateRegistrationPayment(currentRecord.value.id, 2);
  ElMessage.success("取消成功");
  cancelDialogVisible.value = false;
  searchRecords();
};

// 缴费记录
const payRecord = (row: Registration) => {
  currentRecord.value = row;
  payDialogVisible.value = true;
};

// 确认缴费
const confirmPay = async () => {
  if (!currentRecord.value) return;
  await updateRegistrationPayment(currentRecord.value.id, 10);
  ElMessage.success("缴费成功");
  payDialogVisible.value = false;
  searchRecords();
};

// 分页事件处理
const handleSizeChange = (val: number) => {
  pageSize.value = val;
  searchRecords();
};

const handleCurrentChange = (val: number) => {
  currentPage.value = val;
  searchRecords();
};

searchRecords();
</script>

<style scoped>
.enrollment-record-container {
  padding: 20px;
}

.search-area {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 10px;
}

.search-item {
  display: flex;
  align-items: center;
  margin-right: 15px;
}

.label {
  margin-right: 8px;
  white-space: nowrap;
}

.input-with-select,
.date-picker {
  width: 180px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.status-pending {
  color: #e6a23c;
}

.status-not-started {
  color: #409eff;
}

.status-canceled {
  color: #f56c6c;
}

.status-finished {
  color: #909399;
}

.operation-buttons {
  display: flex;
  gap: 5px;
}

.dialog-footer {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.confirm-content {
  padding: 20px 0;
}

.dialog-tip {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20px;
  background-color: #fef9e7;
  padding: 10px;
  border-radius: 4px;
}

.tip-number {
  display: inline-block;
  width: 20px;
  height: 20px;
  background-color: #fdce4d;
  color: #fff;
  text-align: center;
  line-height: 20px;
  border-radius: 50%;
  margin-right: 10px;
}

.tip-content {
  flex: 1;
}

.status-tip-trigger,
.sort-tip-trigger {
  position: absolute;
  cursor: pointer;
  z-index: 10;
}

.status-tip-trigger {
  right: 200px;
  bottom: 400px;
}

.sort-tip-trigger {
  left: 150px;
  bottom: 100px;
}

.status-tip-content,
.sort-tip-content {
  padding: 10px;
}

.tip-title {
  font-weight: bold;
  margin-bottom: 8px;
}

.tip-item {
  margin-bottom: 5px;
}

@media screen and (max-width: 768px) {
  .search-area {
    flex-direction: column;
    align-items: flex-start;
  }

  .search-item {
    width: 100%;
    margin-bottom: 10px;
  }

  .input-with-select,
  .date-picker {
    width: 100%;
  }
}
</style>
