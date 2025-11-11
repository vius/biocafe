<template>
  <div class="layout" v-if="showRouterView">
    <el-container v-if="state.showMenu" class="container">
      <el-aside class="aside flex flex-col overflow-hidden" width="300">
        <div class="flex gap-3 items-center p-2">
          <img class="w-8 rounded-full inline-block" :src="Logo" alt="logo" />
          <span class="">生物咖啡茶</span>
        </div>
        <Menu />
      </el-aside>
      <el-container class="content">
        <Header />
        <div class="main">
          <router-view />
        </div>
      </el-container>
    </el-container>
    <el-container v-else class="container">
      <router-view />
    </el-container>
  </div>
</template>

<script setup>
import Logo from '@/assets/logo.png';
import { reactive, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { onMounted } from 'vue'
import { getUserInfo, useUser } from '@/hooks/useUser'

const { isLogin } = useUser()
const router = useRouter()
const route = useRoute()
const showRouterView = computed(() => {
  const res = isLogin.value || route.path.includes('login')
  return res
})
const noMenu = ['/login']
const state = reactive({
  showMenu: true,
  currentPath: '/',
})

onMounted(() => {
  const pathname = window.location.hash.split('/')[1] || ''
  if (!['login'].includes(pathname)) {
    getUserInfo()
  }
})

router.afterEach((to, from) => {
  state.showMenu = !noMenu.includes(to.path)
})

router.beforeEach((to, from, next) => {
  state.currentPath = to.path
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})
</script>

<style scoped>
.layout {
  min-height: 100vh;
  background-color: #ffffff;
}

.container {
  height: 100vh;
  max-width: 100% !important;
}

.aside {
  width: 200px !important;
  /* background-color: #222832; */
}

.head {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
}

.head>div {
  display: flex;
  align-items: center;
}

.head img {
  width: 50px;
  height: 50px;
  margin-right: 10px;
}

.head span {
  font-size: 20px;
  color: #ffffff;
}

.line {
  border-top: 1px solid hsla(0, 0%, 100%, .05);
  border-bottom: 1px solid rgba(0, 0, 0, .2);
}

.content {
  display: flex;
  flex-direction: column;
  max-height: 100vh;
  overflow: hidden;
}

.main {
  height: calc(100vh - 40px);
  overflow: auto;
  padding: 10px;
  background-color: #eef1f5;
}
</style>

<style>
body {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.el-menu {
  border-right: none !important;
}

.el-submenu {
  border-top: 1px solid hsla(0, 0%, 100%, .05);
  border-bottom: 1px solid rgba(0, 0, 0, .2);
}

.el-submenu:first-child {
  border-top: none;
}

.el-submenu [class^="el-icon-"] {
  vertical-align: -1px !important;
}

a {
  color: #409eff;
  text-decoration: none;
}

.el-pagination {
  text-align: center;
  margin-top: 20px;
}

.el-popper__arrow {
  display: none;
}
</style>