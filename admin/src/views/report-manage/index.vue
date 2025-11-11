<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="发布人">
          <el-input
            v-model="state.query.ugcUserName"
            placeholder="请输入发布人"
            clearable
          />
        </el-form-item>
        <el-form-item label="发布人手机号">
          <el-input
            v-model="state.query.ugcUserPhone"
            placeholder="请输入发布人手机号"
            clearable
          />
        </el-form-item>
        <el-form-item label="商品名称">
          <el-input
            v-model="state.query.ugcTitle"
            placeholder="请输入商品名称"
            clearable
          />
        </el-form-item>
        <el-form-item label="举报状态">
          <el-select v-model="state.query.replyStatus" placeholder="请选择状态">
            <el-option label="全部" :value="0" />
            <el-option label="未处理" :value="1" />
            <el-option label="已处理" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-table
      :data="state.list"
      style="width: 100%"
      :show-overflow-tooltip="false"
    >
      <el-table-column label="举报时间" width="180">
        <template #default="{ row }">
          {{ timeFormat(null, null, row.createTime) }}
        </template>
      </el-table-column>
      <el-table-column prop="content" label="举报内容" />
      <el-table-column prop="ugcTitle" label="商品名称" />
      <el-table-column prop="userName" label="举报人" />
      <el-table-column prop="userPhone" label="举报人手机号" />
      <el-table-column prop="ugcUserName" label="发布人" />
      <el-table-column prop="ugcUserPhone" label="发布人手机号" />
      <el-table-column prop="replyText" label="处理状态" />
      <el-table-column label="处理时间" width="180">
        <template #default="{ row }">
          {{ row.replyTime ? timeFormat(null, null, row.replyTime) : "-" }}
        </template>
      </el-table-column>
      <el-table-column label="处理结果" width="180" prop="reply">
      </el-table-column>
      <el-table-column label="操作" width="90" fixed="right">
        <template #default="{ row }">
          <el-button
            type="primary"
            v-if="row.replyStatus === 1"
            link
            @click="handleProcess(row)"
          >
            处理
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <template-pagination
        v-model:current-page="state.pageInfo.pn"
        v-model:page-size="state.pageInfo.rn"
        :total="state.pageInfo.total"
        @current-change="getList"
      />
    </section>

    <el-dialog v-model="processDialog.show" title="处理结果" width="500px">
      <el-form>
        <el-form-item label="">
          <el-input
            v-model="processDialog.reply"
            type="textarea"
            rows="4"
            placeholder="请输入处理结果"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="processDialog.show = false">取消</el-button>
        <el-button type="primary" @click="submitProcess">确定</el-button>
      </template>
    </el-dialog>
  </section>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import TemplatePagination from "@/components/pagination/index.vue";
import { useList } from "./hooks/useList";
import { ElMessage } from "element-plus";
import * as ReportApi from "@/api/admin/report";
import { timeFormat } from "@/utils/index";

const { queryList, getList, state, resetQuery } = useList(
  ReportApi.getReportList,
  {
    type: "idle",
    ugcTitle: "",
    ugcUserPhone: "",
    ugcUserName: "",
    replyStatus: 0,
  }
);

const processDialog = reactive({
  show: false,
  reply: "",
  currentRow: null as any,
});

const handleProcess = (row: any) => {
  processDialog.show = true;
  processDialog.reply = "";
  processDialog.currentRow = row;
};

const submitProcess = async () => {
  if (!processDialog.reply.trim()) {
    ElMessage.warning("请输入处理结果");
    return;
  }

  try {
    await ReportApi.handleReport(
      processDialog.currentRow.id,
      processDialog.reply
    );
    ElMessage.success("处理成功");
    processDialog.show = false;
    queryList();
  } catch (error) {
    ElMessage.error("处理失败");
  }
};
</script>

<style scoped>
.page-container {
  padding: 20px;
}

.header {
  margin-bottom: 20px;
}
</style>
