<template>
  <section class="upload-container" :class="{ 'hidenUploadTrigger': fileList.length >= props.limit }">
    <el-upload v-model:file-list="fileList" :before-upload="handleBeforeUpload" action="/gotea/common/uploadimg"
      list-type="picture-card" accept=".jpg,.jpeg,.png,.webp" :on-success="uploadSuccess" :limit="props.limit"
      :on-remove="handleRemove" :on-preview="handlePictureCardPreview">
      <el-icon>
        <Plus />
      </el-icon>
      <template #tip>
        <div class="el-upload__tip">
          {{ props.tips }}
        </div>
      </template>
    </el-upload>
  </section>
  <el-dialog v-model="dialogVisible" width="65%">
    <img w-full :src="dialogImageUrl" alt="Preview Image" class="mt-4 w-full" />
  </el-dialog>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const emits = defineEmits(['update:url'])
const props = defineProps({
  url: {
    type: String,
    default: ''
  },
  limit: {
    type: Number,
    default: 1
  },
  limitSize: {
    type: Number,
    default: 2048000
  },
  tips: {
    type: String,
    default: '说明：图片最佳尺寸为500像素*500/素，格式jpg、png，大小不超过2M；只能上传1张'
  },
})
const fileList = computed({
  get() {
    let res = []
    const url = props.url
    if (url) {
      const urls = url.split(',')
      urls.forEach(url => {
        res.push({
          url,
          status: "success"
        })
      })
    }
    return res
  },
  set(val) {
    console.log('val', val)
  }
})
const handleRemove = (data) => {
  const { uid } = data
  const list = fileList.value
  const urls = []
  list.forEach(item => {
    if (item.uid !== uid) {
      urls.push(item.url)
    }
  })
  emits('update:url', urls.join(','))
}
const handleBeforeUpload = (file) => {
  const size = file.size
  const sizeText = props.limitSize / 1000 / 1024
  if (size > props.limitSize) {
    ElMessage.error(`图片大小不能超过${sizeText}M！`)
    return false
  }
  return true
}
const uploadSuccess = (res) => {
  const { errNo = 0, data = {}, errMsg = '上传图片失败' } = res
  if (errNo !== 0) {
    ElMessage.error(errMsg)
  }
  const limit = props.limit
  if (limit === 1) {
    emits('update:url', data.url)
  } else {
    const urls = fileList.value.map(item => item.url)
    urls.push(data.url)
    const url = urls.join(',')
    console.log('image urls', url)
    emits('update:url', url)
  }
}

const dialogImageUrl = ref('')
const dialogVisible = ref(false)
const handlePictureCardPreview = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url
  dialogVisible.value = true
}

</script>
<style lang="less" scoped>
.upload-container {
  &.hidenUploadTrigger {
    :deep(.el-upload--picture-card) {
      display: none;
    }
  }

  .el-upload {
    max-width: 450px;
    margin: 0 auto;
    padding: 6px 12px 16px 12px;

    :deep(.el-input-number) {
      width: 100%;
    }
  }

  :deep(.el-upload__tip) {
    line-height: 16px !important;
    margin-top: 5px;
  }
}
</style>