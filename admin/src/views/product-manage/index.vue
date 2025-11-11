<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="公司" v-if="isSuperAdmin">
          <SelectShop v-model="state.query.shopId"></SelectShop>
        </el-form-item>
        <el-form-item label="产品名称">
          <el-input v-model="state.query.name" placeholder="请输入产品名称" clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="产品ID">
          <el-input v-model="state.query.spuId" placeholder="请输入产品ID" clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="分类">
          <SelectProductClass v-model="state.query.classId"></SelectProductClass>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="state.query.status">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in ProductStatusMap" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <section class="flex justify-end">
      <el-button type="primary" @click="go2AddPage()">新增</el-button>
    </section>
    <el-table :data="state.list">
      <el-table-column type="index" width="50" />
      <el-table-column prop="name" label="产品名称" width="120" />
      <el-table-column prop="spuId" label="产品ID" width="100" />
      <el-table-column prop="className" label="分类" />
      <el-table-column prop="shopName" label="所属公司" />
      <!-- <el-table-column prop="role" label="点击量" width="120" /> -->
      <el-table-column prop="statusName" label="状态" width="120" />
      <el-table-column prop="updateTime" label="最近修改时间" width="160" :formatter="timeFormat" />
      <el-table-column fixed="right" label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="go2AddPage(scope.row.spuId || scope.row.spuId)" link type="primary">编辑</el-button>
          <el-button size="small" type="primary" v-if="scope.row.status === 2" link @click="handleStatus(scope.row.spuId, 1)">上架</el-button>
          <el-button size="small" type="danger" v-else link @click="handleStop(scope.row)">下架</el-button>
          <el-button size="small" @click="handleDelete(scope.row)" link type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn" :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination>
    </section>
  </section>
</template>

<script setup>
import { useList } from './hooks/useList';
import { useCommonData } from '@/hooks/useCommonData'
import { useUser } from '@/hooks/useUser'
import { useRouter } from 'vue-router'
import { timeFormat } from '@/utils/index'
import TemplatePagination from '@/components/pagination/index.vue';
import SelectProductClass from '@/components/select-product-class/index.vue';
import SelectShop from '@/components/search-shop/index.vue'
import Api from '@/api/admin/goods'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from '@/utils/axios'
import { useHeaderState } from '@/hooks/useHeaderState'
const { updateHasBack, updatePageName } = useHeaderState()
updateHasBack(false)
updatePageName('产品管理')
const { isSuperAdmin } = useUser()
const { ProductStatusMap } = useCommonData()
const { queryList, getList, state, resetQuery } = useList({
  shopId: '',
  classId: -1,
  name: '',
  spuId: '',
  status: -1
})
const router = useRouter()
const go2AddPage = (spuId) => {
  router.push({
    path: '/product-manage/add',
    query: {
      spuId
    }
  })
}
const handleStop = async (row) => {
  await ElMessageBox.confirm(
    '下架之后，用户在小程序无法查看该商品详情',
    '下架确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.spuId, 2)
}
const handleDelete = async (row) => {
  await ElMessageBox.confirm(
    '删除后在小程序无法展示，且无法搜索到;删除后无法恢复',
    '删除确认',
    {
      type: 'warning',
    }
  )
  await handleStatus(row.spuId, 3)
}
const handleStatus = async (spuId, status = 1) => {
  await axios.post(Api.updatestatus, {
    spuId,
    status
  })
  const statusMap = {
    1: '上架',
    2: '下架',
    3: '删除'
  }
  ElMessage({
    type: 'success',
    message: `${statusMap[status]}成功`
  })
  queryList()
}
</script>

<style></style>