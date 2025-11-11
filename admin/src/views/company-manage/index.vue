<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="入驻时间">
          <el-date-picker v-model="applyTime" type="datetimerange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="X" />
        </el-form-item>
        <el-form-item label="公司">
          <!-- <SelectShop v-model="state.query.shopId"></SelectShop> -->
          <el-input v-model="state.query.name" placeholder="请输入公司名称"></el-input>
        </el-form-item>
        <el-form-item label="行业">
          <SelectIndustry v-model="state.query.companyCate" :needAll="true"></SelectIndustry>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="state.query.status">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in CompanyStatusMap" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <section class="flex justify-end">
      <el-button type="primary" @click="addItem">新建</el-button>
    </section>
    <el-table :data="state.list">
      <el-table-column type="index" width="50" />
      <el-table-column prop="name" label="公司/店铺名称" width="180" />
      <el-table-column prop="companyName" label="所属行业" />
      <el-table-column prop="scope" label="经营范围" />
      <el-table-column prop="statusName" label="状态" />
      <el-table-column prop="beizhu" label="备注" />
      <el-table-column prop="updateTime" label="入驻时间" width="170" :formatter="timeFormat" />
      <el-table-column fixed="right" label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)" link type="primary">编辑</el-button>
          <el-button size="small" @click="handleDecorate(scope.row)" link type="primary">店铺装修</el-button>
          <el-button size="small" type="primary" v-if="scope.row.status !== 1" link @click="handleStatus(scope.row.id, 1)">启用</el-button>
          <el-button size="small" type="danger" v-else link @click="handleStop(scope.row)">停用</el-button>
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
  <el-dialog v-model="stopDialog.show" :title="stopDialog.title" width="550px" :destroy-on-close="true">
    <stop-use :value="stopDialog.data" @close="closeStopDialog"></stop-use>
  </el-dialog>
</template>

<script setup>
import { reactive, computed } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue';
// import SelectShop from '@/components/search-shop/index.vue'
import SelectIndustry from '@/components/search-industry/index.vue'
import { useList } from './hooks/useList';
import { useCommonData } from '@/hooks/useCommonData'
import Api from '@/api/admin/shop'
import Edit from './edit.vue'
import StopUse from './stop-use.vue'
import { ElMessage } from 'element-plus'
import axios from '@/utils/axios'
import { timeFormat } from '@/utils/index'
import { useRouter } from 'vue-router'
import { useHeaderState } from '@/hooks/useHeaderState'
const { updateHasBack, updatePageName } = useHeaderState()
updateHasBack(false)
updatePageName('企业管理')
const router = useRouter()
const { CompanyStatusMap } = useCommonData()
const { queryList, getList, state, resetQuery } = useList(Api.list, {
  name: '',
  startTime: '',
  stopTime: '',
  companyCate: -1,
  status: -1,
})
const applyTime = computed({
  get() {
    return [state.query.startTime, state.query.stopTime];
  },
  set(val) {
    const times = val || []
    state.query.startTime = times[0]
    state.query.stopTime = times[1]
  }
})
const handleDecorate = (row) => {
  updateHasBack(true)
  updatePageName('店铺装修')
  router.push({
    path: '/shop-decoration',
    query: {
      shopId: row.id
    }
  })
}

const editDialog = reactive({
  title: '',
  data: {},
  show: false
})
const stopDialog = reactive({
  title: '停用确认',
  data: {},
  show: false
})
const closeStopDialog = async (data) => {
  if (!data) {
    stopDialog.show = false
    return
  }
  const { id, type } = data
  await handleStatus(id, type)
  stopDialog.show = false
}
const closeEditDialog = () => {
  queryList()
  editDialog.show = false
}
const addItem = () => {
  editDialog.show = true
  editDialog.data = {}
  editDialog.title = '新建'
}
const handleEdit = (row) => {
  editDialog.show = true
  editDialog.data = {
    ...row
  }
  editDialog.title = '编辑'
}
const handleStop = async (row) => {
  stopDialog.show = true
  stopDialog.data = { ...row }
}
const handleStatus = async (id, status = 1) => {
  await axios.post(Api.add, {
    id,
    status
  })
  ElMessage({
    type: 'success',
    message: status === 1 ? '启用成功' : '停用成功!',
  })
  queryList()
}

</script>

<style></style>