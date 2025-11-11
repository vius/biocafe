<template>
  <el-dialog
    v-model="dialogVisible"
    title="修改报名记录"
    width="500px"
    destroy-on-close
    @closed="handleDialogClosed"
  >
    <el-form :model="form" ref="formRef" label-width="100px">
      <el-form-item label="课程名称" prop="courseId" required>
        <el-select
          v-model="form.courseId"
          placeholder="请选择"
          filterable
          @change="handleCourseChange"
        >
          <el-option
            v-for="item in courseList"
            :key="item.id"
            :label="item.title"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="培训场次" prop="sessionId" required>
        <el-select
          v-model="form.sessionId"
          placeholder="请选择"
          :disabled="!form.courseId || sessionList.length === 0"
        >
          <el-option
            v-for="session in sessionList"
            :key="session.id"
            :label="formatSessionTime(session.startTime, session.stopTime)"
            :value="session.id"
            :disabled="session.disabled"
          ></el-option>
        </el-select>
      </el-form-item>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirm">确认</el-button>
      </div>
    </el-form>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch, defineProps, defineEmits } from "vue";
import { ElMessage } from "element-plus";
import { getCourseDetail, getCourseList } from "@/api/admin/course";
import type { CourseSession } from "@/api/admin/course";

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  record: {
    type: Object as any,
    default: () => ({}),
  },
  showTip: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["update:visible", "confirm", "close"]);

// 表单引用
const formRef = ref();

// 对话框可见状态
const dialogVisible = ref(false);

// 监听props.visible变化
watch(
  () => props.visible,
  (newVal) => {
    dialogVisible.value = newVal;
    // update form
    if (newVal) {
      initFormData();
    }
  }
);

// 监听dialogVisible变化
watch(
  () => dialogVisible.value,
  (newVal) => {
    emit("update:visible", newVal);
  }
);

// 表单数据
const form = reactive({
  id: 0,
  courseId: null as number | null,
  sessionId: null as number | null,
});

// 课程列表
const courseList = ref<Array<any>>([]);

// 场次列表
const sessionList: any = ref<CourseSession[]>([]);

// 初始化课程列表
const initCourseList = async () => {
  try {
    const res = await getCourseList({ pn: 1, rn: 1000 });
    courseList.value = res.list || [];
  } catch (error) {
    console.error("获取课程列表失败:", error);
    ElMessage.error("获取课程列表失败");
  }
};

// 格式化场次时间
const formatSessionTime = (startTime: number, stopTime: number) => {
  const start = new Date(startTime * 1000);
  const stop = new Date(stopTime * 1000);
  return `${start.toLocaleString()} - ${stop.toLocaleString()}`;
};

// 处理课程变更
const handleCourseChange = async (courseId: string) => {
  if (!courseId) return;
  form.sessionId = null;
  sessionList.value = [];
  getCourseDetailAction(courseId);
};
const getCourseDetailAction = async (courseId: string) => {
  try {
    const courseDetail = await getCourseDetail({ id: courseId });
    if (courseDetail.sessionList && courseDetail.sessionList.length > 0) {
      sessionList.value = courseDetail.sessionList.map((item) => ({
        ...item,
        disabled: item.stopTime * 1000 <= Date.now(),
      }));
    }
  } catch (error) {
    console.error("获取课程详情失败:", error);
    ElMessage.error("获取课程详情失败");
  }
};

// 初始化表单数据
const initFormData = () => {
  if (props.record) {
    form.id = props.record.id;
    form.courseId = props.record.courseId
      ? Number(props.record.courseId)
      : null;
    form.sessionId = props.record.sessionId || null;
    // 如果有课程ID，获取场次列表
    if (form.courseId) {
      getCourseDetailAction(String(form.courseId));
    }
  }
};

// 处理对话框关闭
const handleDialogClosed = () => {
  emit("close");
};

// 处理确认
const handleConfirm = async () => {
  if (!form.courseId || !form.sessionId) {
    ElMessage.warning("请选择课程和场次");
    return;
  }

  // 发送确认事件
  emit("confirm", {
    id: form.id,
    courseId: form.courseId,
    sessionId: form.sessionId,
  });
};

// 初始化
initCourseList();
watch(
  () => props.record,
  () => {
    if (props.visible) {
      initFormData();
    }
  },
  { immediate: true, deep: true }
);
</script>

<style scoped>
.dialog-footer {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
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
</style>
