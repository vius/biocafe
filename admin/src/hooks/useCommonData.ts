const AccountStatusMap = [{
  label: "启用",
  value: 1
}, {
  label: "停用",
  value: 2
}, {
  label: "注销",
  value: 3
}]
const CompanyRoleMap = [{
  label: "企业管理员",
  value: 3
}, {
  label: "店铺运营",
  value: 4
}, {
  label: "HR",
  value: 5
}]
const PlateformRoleMap = [
  {
    label: "平台管理员",
    value: 1
  }, {
    label: "平台运营",
    value: 2
  }
]

const StopOrUseStatusMap = [
  {
    label: "启用",
    value: 1
  }, {
    label: "停用",
    value: 2
  }
]

const CompanyStatusMap = [
  {
    label: "使用中",
    value: 1
  }, {
    label: "暂停歇业",
    value: 2
  }, {
    label: "彻底关闭",
    value: 3
  }
]

const SourceTypeMap = [
  {
    label: "新产品",
    value: 1
  }, {
    label: "热门产品",
    value: 2
  }
]

const CooperationTypeMap = [
  {
    label: "合作品牌",
    value: 4
  }, {
    label: "合作高校",
    value: 3
  }
]

const CompanyAllyStatusMap = [
  {
    label: "已申请",
    value: 10
  }, {
    label: "已跟进",
    value: 20
  }
]

const ArticleStatusMap = [
  {
    label: "上架",
    value: 1
  }, {
    label: "下架",
    value: 2
  }
]
const ProductStatusMap = [
  {
    label: "上架",
    value: 1
  }, {
    label: "下架",
    value: 2
  }
]

const NeedBuyStatusMap = [
  {
    label: "求购中",
    value: 1
  }, {
    label: "已停止",
    value: 3
  }
]

const ZhaopinStatusMap = [
  {
    label: "招聘中",
    value: 10
  }, {
    label: "停止招聘",
    value: 20
  }
]

const SearchJobStatusMap = [
  {
    label: "求职中",
    value: 10
  }, {
    label: "停止求职",
    value: 20
  }
]

const CourseStatusMap = [
  {
    label: "上架",
    value: 1
  }, {
    label: "下架",
    value: 2
  }
]

const CourseCategoryMap = [
  {
    label: "职业培训",
    value: 1
  }, {
    label: "技能提升",
    value: 2
  }, {
    label: "产品工艺",
    value: 3
  }
]

export const useCommonData = () => {
  return {
    AccountStatusMap,
    CompanyRoleMap,
    PlateformRoleMap,
    CompanyStatusMap,
    SourceTypeMap,
    CooperationTypeMap,
    CompanyAllyStatusMap,
    ArticleStatusMap,
    ProductStatusMap,
    NeedBuyStatusMap,
    ZhaopinStatusMap,
    SearchJobStatusMap,
    StopOrUseStatusMap,
    CourseStatusMap,
    CourseCategoryMap
  }
}