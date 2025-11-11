<template>
  <section class="page-container">
    <div class="header">
      <el-form inline class="base-form">
        <el-form-item label="公司" v-if="isSuperAdmin">
          <SelectShop v-model="state.query.shopId"></SelectShop>
        </el-form-item>
        <el-form-item label="求购时间">
          <el-date-picker v-model="applyTime" type="datetimerange" range-separator="至" start-placeholder="开始日期"
            end-placeholder="结束日期" value-format="X" />
        </el-form-item>
        <el-form-item label="求购产品">
          <el-input v-model="state.query.spuName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="求购人">
          <el-input v-model="state.query.nickName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="state.query.phone" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="状态" v-if="isSuperAdmin">
          <el-select v-model="state.query.status">
            <el-option label="全部" :value="-1"></el-option>
            <el-option v-for="item in NeedBuyStatusMap" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryList">搜索</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <el-table :data="state.list" :fit="true">
      <el-table-column type="index" width="50" />
      <el-table-column prop="createTime" label="询价时间" width="160" :formatter="timeFormat" />
      <el-table-column prop="nickName" label="发起人" width="100" />
      <el-table-column prop="phone" label="手机号" width="160">
        <template #default="scope">
          <SecretPhone :phoneNumber="scope.row.phone"></SecretPhone>
        </template>
      </el-table-column>
      <el-table-column prop="spuName" label="询价产品" width="180" />
      <el-table-column prop="cnt" label="需求数量" />
      <el-table-column prop="statusText" label="状态" width="100" />
      <el-table-column prop="remark" label="备注" width="100" />
      <el-table-column prop="pics" label="附件" min-width="240">
        <template #default="scope">
          <section class="overflow-auto whitespace-nowrap">
            <el-image v-for="url, index in scope.row.pics" class="mx-1 inline-block w-16 !h-auto flex-shrink-0"
              :key="url" :src="url" :zoom-rate="1.2" :max-scale="7" :min-scale="0.5" :preview-teleported="true"
              :preview-src-list="[url]" :initial-index="4" fit="fill" />
          </section>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作" width="80">
        <template #default="scope">
          <el-button size="small" type="danger" link @click="handleStop(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <section class="flex justify-end">
      <TemplatePagination v-model:pageNum="state.pageInfo.pn" v-model:page-size="state.pageInfo.rn"
        :total="state.pageInfo.total" @refresh="getList">
      </TemplatePagination>
    </section>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import TemplatePagination from '@/components/pagination/index.vue'
import { useList } from './hooks/useList'
import { timeFormat } from '@/utils/index'
import { useUser } from '@/hooks/useUser'
import SelectShop from '@/components/search-shop/index.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import Api from '@/api/admin/askbuy'
import SecretPhone from '@/components/secret-phone/index.vue'
import { useCommonData } from '@/hooks/useCommonData'
import axios from '@/utils/axios'

const { NeedBuyStatusMap } = useCommonData()

const { isSuperAdmin } = useUser()
const { queryList, getList, state, resetQuery } = useList({
  shopId: '',
  startTime: '',
  stopTime: '',
  spuName: '',
  phone: '',
  nickName: '',
  status: isSuperAdmin.value ? -1 : 1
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

const handleStop = async (row) => {
  await ElMessageBox.confirm(
    `<section class='content'>
      <p><span>1.</span> 删除后无法恢复</p>
      <p><span>2.</span> 删除后供应商将看不到此消息</p>
      <p><span>3.</span> 直接修改用户数据，请谨慎</p>
      </section>`,
    '删除确认',
    {
      type: 'warning',
      dangerouslyUseHTMLString: true,
      customClass: 'stop-article-message-box'
    }
  )
  await axios.post(Api.del, {
    id: row.id
  })
  ElMessage({
    type: 'success',
    message: '删除成功!',
  })
  queryList()
}
</script>

<style></style>