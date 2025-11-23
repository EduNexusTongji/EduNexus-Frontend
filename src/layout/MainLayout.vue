<template>
  <div class="main-layout">
    <!-- 顶部导航栏 -->
    <el-header class="top-header">
      <div class="header-left">
        <el-button
          :icon="Expand"
          text
          @click="toggleSidebar"
          class="menu-toggle"
        />
        <h2 class="logo">EduNexus</h2>
      </div>
      
      <div class="header-right">
        <!-- 搜索框 -->
        <el-input
          v-model="searchText"
          placeholder="搜索课程..."
          prefix-icon="Search"
          class="search-input"
          clearable
        />
        
        <!-- 通知 -->
        <el-badge :value="12" class="notification-badge">
          <el-button :icon="Bell" circle />
        </el-badge>
        
        <!-- 用户菜单 -->
        <el-dropdown @command="handleCommand">
          <div class="user-info">
            <el-avatar :size="35">
              {{ userStore.userInfo?.fullName?.charAt(0) || 'U' }}
            </el-avatar>
            <span class="username">{{ userStore.userInfo?.fullName }}</span>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">
                <el-icon><User /></el-icon>
                个人资料
              </el-dropdown-item>
              <el-dropdown-item command="settings">
                <el-icon><Setting /></el-icon>
                设置
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <el-icon><SwitchButton /></el-icon>
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </el-header>
    
    <el-container class="main-container">
      <!-- 侧边栏 -->
      <el-aside :width="isCollapse ? '64px' : '200px'" class="sidebar">
        <el-menu
          :default-active="activeMenu"
          :collapse="isCollapse"
          :collapse-transition="false"
          router
        >
          <el-menu-item index="/dashboard/courses">
            <el-icon><Reading /></el-icon>
            <template #title>课程</template>
          </el-menu-item>
          
          <el-menu-item index="/dashboard/assignments">
            <el-icon><Document /></el-icon>
            <template #title>作业</template>
          </el-menu-item>
          
          <el-menu-item index="/dashboard/calendar">
            <el-icon><Calendar /></el-icon>
            <template #title>日历</template>
          </el-menu-item>
          
          <el-menu-item index="/dashboard/profile">
            <el-icon><User /></el-icon>
            <template #title>个人资料</template>
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <!-- 主内容区 -->
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import {
  Expand,
  Bell,
  User,
  Setting,
  SwitchButton,
  Reading,
  Document,
  Calendar,
  Search
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const isCollapse = ref(false)
const searchText = ref('')

const activeMenu = computed(() => route.path)

const toggleSidebar = () => {
  isCollapse.value = !isCollapse.value
}

const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/dashboard/profile')
      break
    case 'settings':
      // TODO: 打开设置页面
      break
    case 'logout':
      userStore.logout()
      router.push('/login')
      break
  }
}

// 恢复用户信息
userStore.restoreUser()
</script>

<style scoped>
.main-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.top-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  height: 60px !important;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.menu-toggle {
  font-size: 20px;
}

.logo {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-input {
  width: 300px;
}

.notification-badge {
  cursor: pointer;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.user-info:hover {
  background-color: #f5f7fa;
}

.username {
  font-size: 14px;
  color: #333;
}

.main-container {
  flex: 1;
  overflow: hidden;
}

.sidebar {
  background: var(--sidebar-bg);
  transition: width 0.3s;
  overflow-x: hidden;
}

.sidebar :deep(.el-menu) {
  border: none;
  background: var(--sidebar-bg);
}

.sidebar :deep(.el-menu-item) {
  color: #b8c7ce;
}

.sidebar :deep(.el-menu-item:hover) {
  background: var(--sidebar-hover) !important;
  color: #fff;
}

.sidebar :deep(.el-menu-item.is-active) {
  background: var(--sidebar-hover) !important;
  color: #fff;
}

.main-content {
  background: #f5f5f5;
  overflow-y: auto;
  padding: 20px;
}
</style>
