<template>
  <div class="course-form">
    <el-form
      :model="form"
      :rules="rules"
      ref="formRef"
      @submit.prevent="onSubmit"
      label-width="100px"
    >
      <el-form-item label="课程名称" prop="title">
        <el-input v-model="form.title" placeholder="请输入课程名称"></el-input>
      </el-form-item>
      <el-form-item label="课程分类" prop="cateId">
        <el-select v-model="form.cateId" placeholder="请选择课程分类">
          <el-option
            v-for="item in CourseCategoryMap"
            :key="item.id"
            :label="item.value"
            :value="item.id"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="培训地点" prop="cityId">
        <el-select v-model="form.cityId" placeholder="请选择培训地点">
          <el-option
            v-for="item in CityMap"
            :key="item.id"
            :label="item.value"
            :value="item.id"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="具体地址" prop="address">
        <el-input
          v-model="form.address"
          placeholder="请输入具体地址"
        ></el-input>
      </el-form-item>
      <el-form-item label="课程简介" prop="info">
        <el-input
          v-model="form.info"
          type="textarea"
          :rows="3"
          placeholder="请输入课程简介"
        ></el-input>
      </el-form-item>
      <el-form-item label="内容介绍" prop="content">
        <el-input
          v-model="form.content"
          type="textarea"
          :rows="5"
          placeholder="请输入内容介绍"
        ></el-input>
      </el-form-item>
      <el-form-item label="课程亮点" prop="feature">
        <el-input
          v-model="form.feature"
          type="textarea"
          :rows="3"
          placeholder="请输入课程亮点"
        ></el-input>
      </el-form-item>
      <el-form-item label="联系人" prop="userName">
        <el-input
          v-model="form.userName"
          placeholder="请输入联系人姓名"
        ></el-input>
      </el-form-item>
      <el-form-item label="联系电话" prop="phone">
        <el-input v-model="form.phone" placeholder="请输入联系电话"></el-input>
      </el-form-item>
      <el-form-item label="微信" prop="weixin">
        <el-input v-model="form.weixin" placeholder="请输入微信号"></el-input>
      </el-form-item>
      <el-form-item label="详情图" prop="pics">
        <ImageUpload v-model:url="form.pics"></ImageUpload>
      </el-form-item>
      <el-form-item label="项目头图" prop="headPics">
        <ImageUpload v-model:url="form.headPics"></ImageUpload>
      </el-form-item>
      <el-form-item label="培训场次" prop="sessionList">
        <div class="sessions-container">
          <div
            v-for="(session, index) in form.sessionList"
            :key="index"
            class="session-item"
          >
            <div class="session-header">
              <span>场次 {{ index + 1 }}</span>
              <el-button
                type="danger"
                size="small"
                @click="removeSession(index)"
                v-if="form.sessionList.length > 1"
              >
                删除
              </el-button>
            </div>
            <div class="session-content">
              <el-form-item
                :label="'开始时间'"
                :prop="'sessionList.' + index + '.startTime'"
                :rules="[
                  {
                    required: true,
                    message: '请选择开始时间',
                    trigger: 'change',
                  },
                ]"
              >
                <el-date-picker
                  v-model="session.startTime"
                  type="datetime"
                  placeholder="选择开始时间"
                  format="YYYY/MM/DD HH:mm"
                />
              </el-form-item>
              <el-form-item
                :label="'结束时间'"
                :prop="'sessionList.' + index + '.stopTime'"
                :rules="[
                  {
                    required: true,
                    message: '请选择结束时间',
                    trigger: 'change',
                  },
                ]"
              >
                <el-date-picker
                  v-model="session.stopTime"
                  type="datetime"
                  placeholder="选择结束时间"
                  format="YYYY/MM/DD HH:mm"
                />
              </el-form-item>
            </div>
          </div>
          <el-button type="primary" @click="addSession">添加场次</el-button>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">保存</el-button>
        <el-button @click="close">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import axios from "@/utils/axios";
import CourseApi, {
  getCourseDetail,
  checkSessionCanDelete,
} from "@/api/admin/course";
import ConfigApi from "@/api/config";

const props = defineProps({
  id: {
    type: String,
    default: "",
  },
});

const emits = defineEmits(["close"]);

const CourseCategoryMap = ref([]);
const getCourseCateList = async () => {
  const res = await axios.get(ConfigApi.list, {
    name: "CourseCate",
  });
  CourseCategoryMap.value = res.list || [];
};
getCourseCateList();

const CityMap = ref([]);
const getCityList = async () => {
  const res = await axios.get(ConfigApi.list, {
    name: "CourseCity",
  });
  CityMap.value = res.list || [];
};
getCityList();

const formRef = ref(null);

const detailImagesList = ref([]);
const coverImagesList = ref([]);

// 初始化表单数据
const form = reactive({
  title: "",
  cateId: "",
  cityId: "",
  cateText: "",
  cityText: "",
  address: "",
  info: "",
  content: "",
  feature: "",
  pics: "",
  headPics: "",
  userName: "",
  phone: "",
  weixin: "",
  createTime: 0,
  updateTime: 0,
  sessionList: [
    {
      id: 0,
      startTime: "",
      stopTime: "",
    },
  ],
  id: props.id,
});

// 判断是否为编辑模式
const isEdit = computed(() => !!form.id);

// 获取课程详情
const fetchCourseDetail = async (id) => {
  try {
    const courseDetail = await getCourseDetail({ id });

    // 直接将API返回的数据赋值给表单
    form.title = courseDetail.title || "";
    form.cateId = courseDetail.cateId || "";
    form.cityId = courseDetail.cityId || "";
    form.cateText = courseDetail.cateText || "";
    form.cityText = courseDetail.cityText || "";
    form.address = courseDetail.address || "";
    form.info = courseDetail.info || "";
    form.content = courseDetail.content || "";
    form.feature = courseDetail.feature || "";
    form.pics = courseDetail.pics ? courseDetail.pics.join(",") : "";
    form.headPics = courseDetail.headPics
      ? courseDetail.headPics.join(",")
      : "";
    form.userName = courseDetail.userName || "";
    form.phone = courseDetail.phone || "";
    form.weixin = courseDetail.weixin || "";
    form.createTime = courseDetail.createTime || 0;
    form.updateTime = courseDetail.updateTime || 0;
    form.id = courseDetail.id;

    // 处理场次信息 - 保持与时间选择器兼容
    if (courseDetail.sessionList && courseDetail.sessionList.length > 0) {
      // 将秒级时间戳转换为毫秒时间戳供时间选择器使用
      form.sessionList = courseDetail.sessionList.map((session) => ({
        id: session.id,
        startTime: session.startTime * 1000,
        stopTime: session.stopTime * 1000,
      }));
    } else {
      form.sessionList = [{ id: 0, startTime: "", stopTime: "" }];
    }
  } catch (error) {
    console.error("获取课程详情失败", error);
    ElMessage.error("获取课程详情失败");
  }
};

// 如果有ID参数，获取课程详情
if (props.id) {
  fetchCourseDetail(props.id);
}

// 表单验证规则
const rules = {
  title: [{ required: true, message: "请输入课程名称", trigger: "blur" }],
  cateId: [{ required: true, message: "请选择课程分类", trigger: "change" }],
  cityId: [{ required: true, message: "请选择培训地点", trigger: "change" }],
  address: [{ required: true, message: "请输入具体地址", trigger: "blur" }],
  info: [{ required: true, message: "请输入课程简介", trigger: "blur" }],
  content: [{ required: true, message: "请输入内容介绍", trigger: "blur" }],
  feature: [{ required: true, message: "请输入课程亮点", trigger: "blur" }],
  headPics: [{ required: true, message: "请上传封面图", trigger: "change" }],
  userName: [{ required: true, message: "请输入联系人姓名", trigger: "blur" }],
  phone: [{ required: true, message: "请输入联系电话", trigger: "blur" }],
};

// 添加培训场次
const addSession = () => {
  form.sessionList.push({
    id: 0,
    startTime: "",
    stopTime: "",
  });
};

// 删除培训场次
const removeSession = async (index) => {
  const session = form.sessionList[index];

  // 如果是新增的场次（没有ID或ID为0），直接删除
  if (!session.id || session.id === 0) {
    form.sessionList.splice(index, 1);
    return;
  }

  try {
    // 调用API检查场次是否可以删除
    const { canDel } = await checkSessionCanDelete(String(session.id));

    if (canDel) {
      form.sessionList.splice(index, 1);
      ElMessage.success("场次删除成功");
    } else {
      // 如果不能删除，显示提示信息
      ElMessageBox.alert("该场次已有用户报名，无法删除", "提示", {
        confirmButtonText: "确定",
        type: "warning",
      });
    }
  } catch (error) {
    console.error("检查场次是否可删除失败", error);
    ElMessage.error("操作失败，请重试");
  }
};

// 提交表单
const onSubmit = async () => {
  if (!formRef.value) return;

  try {
    await formRef.value.validate();
  } catch (error) {
    console.error("表单验证失败", error);
    ElMessage.error("请填写所有必填字段");
    return;
  }
  // 格式化场次数据 - 将毫秒时间戳转换回秒级时间戳
  const formattedSessionList = form.sessionList.map((session) => ({
    id: session.id,
    startTime: Math.floor(
      (session.startTime instanceof Date
        ? session.startTime.getTime()
        : session.startTime) / 1000
    ),
    stopTime: Math.floor(
      (session.stopTime instanceof Date
        ? session.stopTime.getTime()
        : session.stopTime) / 1000
    ),
  }));

  // 构建提交数据 - 直接使用与API定义一致的字段
  const submitData = {
    title: form.title,
    cateId: form.cateId,
    cityId: form.cityId,
    address: form.address,
    info: form.info,
    content: form.content,
    feature: form.feature,
    pics: form.pics,
    headPics: form.headPics,
    userName: form.userName,
    phone: form.phone,
    weixin: form.weixin,
    sessionList: formattedSessionList,
  };

  // 如果是编辑模式，添加ID
  if (isEdit.value) {
    submitData.id = form.id;
  }
  submitData.headPics = submitData.headPics
    ? submitData.headPics.split(",")
    : [];
  submitData.pics = submitData.pics ? submitData.pics.split(",") : [];

  // 提交数据
  await axios.post(CourseApi.save, submitData);

  ElMessage.success(isEdit.value ? "课程更新成功" : "课程创建成功");
  close(true);
};

// 关闭对话框
const close = (refresh = false) => {
  emits("close", refresh);
};
</script>

<style scoped>
.course-form {
  padding: 20px;
}

.sessions-container {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 15px;
  margin-bottom: 15px;
}

.session-item {
  margin-bottom: 15px;
  padding: 15px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
}

.session-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  font-weight: bold;
}

.session-content {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.session-content .el-form-item {
  margin-bottom: 0;
  width: 45%;
}
</style>
