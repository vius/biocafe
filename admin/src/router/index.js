import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(), // hash模式：createWebHashHistory，history模式：createWebHistory
  routes: [
    {
      path: '/',
      redirect: '/dashboard'
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import(/* webpackChunkName: "dashboard" */ '../views/dashboard/index.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import(/* webpackChunkName: "login" */ '../views/login/index.vue')
    },
    {
      // 账号管理
      path: '/account',
      name: 'account',
      component: () => import(/* webpackChunkName: "account" */ '../views/account/index.vue')
    },
    // 空间管理
    {
      path: '/space-management',
      name: 'SpaceManagement',
      component: () => import(/* webpackChunkName: "shared" */ '../views/space-management/index.vue')
    },
    {
      path: '/work-area',
      name: 'WorkArea',
      component: () => import(/* webpackChunkName: "shared" */ '../views/work-area/index.vue')
    },
    // 闲置交易管理
    {
      path: '/idle-goods',
      name: 'IdleGoods',
      component: () => import(/* webpackChunkName: "idle" */ '../views/idle-goods/index.vue')
    },
    {
      path: '/report-manage',
      name: 'ReportManage',
      component: () => import(/* webpackChunkName: "idle" */ '../views/report-manage/index.vue')
    },
    {
      path: '/project-manage',
      name: 'ProjectManage',
      component: () => import(/* webpackChunkName: "idle" */ '../views/project-manage/index.vue')
    },
    {
      // 课程管理
      path: '/course-manage',
      name: 'CourseManage',
      component: () => import(/* webpackChunkName: "course" */ '../views/course-manage/index.vue')
    },
    {
      // 报名记录
      path: '/enrollment-record',
      name: 'EnrollmentRecord',
      component: () => import(/* webpackChunkName: "course" */ '../views/enrollment-record/index.vue')
    },
    {
      // 公司分类
      path: '/company',
      name: 'company',
      component: () => import(/* webpackChunkName: "account" */ '../views/company/index.vue')
    },
    {
      // 行业分类
      path: '/industry',
      name: 'industry',
      component: () => import(/* webpackChunkName: "account" */ '../views/industry/index.vue')
    },
    {
      // 文章分类
      path: '/article',
      name: 'article',
      component: () => import(/* webpackChunkName: "account" */ '../views/article/index.vue')
    },
    {
      // 文章分类
      path: '/address',
      name: 'address',
      component: () => import(/* webpackChunkName: "account" */ '../views/address/index.vue')
    },
    {
      // 商品分类
      path: '/goods',
      name: 'goods',
      component: () => import(/* webpackChunkName: "account" */ '../views/goods/index.vue')
    },
    {
      // 资源位管理
      path: '/source-manage',
      name: 'SourceManage',
      component: () => import(/* webpackChunkName: "account" */ '../views/source-manage/index.vue')
    },
    {
      // 合作方管理
      path: '/cooperation-manage',
      name: 'CooperationManage',
      component: () => import(/* webpackChunkName: "account" */ '../views/cooperation-manage/index.vue')
    },
    {
      // 企业管理
      path: '/company-manage',
      name: 'CompanyManage',
      component: () => import(/* webpackChunkName: "account" */ '../views/company-manage/index.vue')
    },
    {
      // 店铺装修
      path: '/shop-decoration',
      name: 'ShopDecoration',
      component: () => import(/* webpackChunkName: "account" */ '../views/shop-decoration/index.vue')
    },
    {
      // 企业入住
      path: '/company-apply',
      name: 'CompanyApply',
      component: () => import(/* webpackChunkName: "account" */ '../views/company-apply/index.vue')
    },
    {
      // 文章管理
      path: '/article-manage',
      name: 'ArticleManage',
      component: () => import(/* webpackChunkName: "account" */ '../views/article-manage/index.vue')
    },
    {
      // 产品管理
      path: '/product-manage',
      name: 'ProductManage',
      component: () => import(/* webpackChunkName: "account" */ '../views/product-manage/index.vue')
    },
    {
      // 产品新建和编辑
      path: '/product-manage/add',
      name: 'ProductManageAdd',
      component: () => import(/* webpackChunkName: "account" */ '../views/product-manage/add.vue')
    },
    {
      // 询价管理
      path: '/ask-price',
      name: 'AskPrice',
      component: () => import(/* webpackChunkName: "account" */ '../views/ask-price/index.vue')
    },
    {
      // 求购管理
      path: '/ask-buy',
      name: 'AskBuy',
      component: () => import(/* webpackChunkName: "account" */ '../views/ask-buy/index.vue')
    },
    {
      // 招聘管理
      path: '/zhaopin',
      name: 'zhaopin',
      component: () => import(/* webpackChunkName: "account" */ '../views/zhaopin/index.vue')
    },
    {
      // 求职管理
      path: '/qiuzhi',
      name: 'JobMarket',
      component: () => import(/* webpackChunkName: "account" */ '../views/qiuzhi/index.vue')
    },
    {
      // 证书管理
      path: '/certificate',
      name: 'certificate',
      component: () => import(/* webpackChunkName: "certificate" */ '../views/certificate/index.vue')
    }
  ]
})

export default router