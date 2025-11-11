<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="申请时间">
          <el-date-picker v-model="applyTime" type="datetimerange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="X" />
        </el-form-item>
        <el-form-item label="公司">
          <!-- <SelectShop v-model="state.query.shopId"></SelectShop> -->
          <el-input v-model="state.query.companyName" placeholder="请输入公司名称"></el-input>
        </el-form-item>
        <el-form-item label="是否处理">
          <el-select v-model="state.query.status">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in CompanyAllyStatusMap" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <el-table :data="state.list">
      <el-table-column type="index" width="50" />
      <el-table-column prop="createAt" label="申请时间" width="170" :formatter="timeFormat" />
      <el-table-column prop="companyName" label="公司名称" width="180" />
      <el-table-column prop="hangyeName" label="所属行业" />
      <el-table-column prop="jingyingDesc" label="经营范围" />
      <el-table-column prop="applyName" label="企业负责人" width="120" />
      <el-table-column prop="phone" label="手机号" />
      <el-table-column prop="beizhu" label="备注" />
      <el-table-column prop="genjinDesc" label="跟进结果" />
      <el-table-column fixed="right" label="操作" width="80">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)" link type="primary">跟进</el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn" :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination>
    </section>
  </section>
  <el-dialog v-model="editDialog.show" :title="editDialog.title" width="550px" :destroy-on-close="true">
    <Edit :value="editDialog.data" @close="closeEditDialog"></Edit>
  </el-dialog>
</template>

<script setup>
import { reactive, computed } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue';
import { useList } from './hooks/useList';
import { useCommonData } from '@/hooks/useCommonData'
import companyApi from '@/api/company'
import Edit from './edit.vue'
import { timeFormat } from '@/utils/index'
const { CompanyAllyStatusMap } = useCommonData()
const { queryList, getList, state, resetQuery } = useList(companyApi.ApplyList, {
  companyName: '',
  startTime: '',
  endTime: '',
  status: -1,
})
const applyTime = computed({
  get() {
    return [state.query.startTime, state.query.endTime];
  },
  set(val) {
    const times = val || []
    state.query.startTime = times[0]
    state.query.endTime = times[1]
  }
})

const editDialog = reactive({
  title: '',
  data: {},
  show: false
})
const closeEditDialog = () => {
  queryList()
  editDialog.show = false
}
const handleEdit = (row) => {
  editDialog.show = true
  editDialog.data = {
    ...row
  }
  editDialog.title = '跟进结果'
}

</script>

<style></style>