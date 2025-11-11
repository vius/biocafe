<template>
  <div class="container">
    <el-form :model="form" @submit.prevent="onSubmit" label-width="80px">
      <el-form-item label="公司名称" prop="type" required>
        <el-radio-group v-model="type">
          <el-radio :label="1">暂停歇业</el-radio>
          <el-radio :label="2">彻底关闭</el-radio>
        </el-radio-group>
      </el-form-item>
      <section class="leading-6">
        <p class="font-bold">说明：</p>
        <p class="my-2">暂停歇业：店铺和商品在小程序可继续展示，但企业不可登录后台进行任何
          操作（包含更新/发布商品/企业/店铺/岗位信息等）</p>
        <p>彻底关闭：小程序不再展示/无法搜索到店铺/商品等信息，且企业无法登录
          后台进行任何操作</p>
      </section>
      <section class="mt-8 flex justify-end">
        <el-button @click="close()">取消</el-button>
        <el-button type="primary" native-type="submit">确认</el-button>
      </section>
    </el-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emits = defineEmits(['close'])
const props = defineProps({
  value: {
    type: Object,
    default: () => ({})
  }
})
const type = ref(1)


const onSubmit = async () => {
  close({
    type: type.value,
    id: props.value.id
  })
}
const close = (data = null) => {
  emits('close', data)
}
</script>

<style lang="less" scoped>
.container {
  max-width: 450px;
  margin: 0 auto;
  padding: 20px 0;

}
</style>