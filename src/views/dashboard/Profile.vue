<template>
  <div class="profile-page">
    <h1>个人资料</h1>
    
    <el-card class="profile-card">
      <div class="profile-header">
        <el-avatar :size="100">
          {{ userStore.userInfo?.fullName?.charAt(0) || 'U' }}
        </el-avatar>
        <div class="profile-info">
          <h2>{{ userStore.userInfo?.fullName }}</h2>
          <p>@{{ userStore.userInfo?.username }}</p>
          <el-tag :type="roleType">
            {{ roleText }}
          </el-tag>
        </div>
      </div>
      
      <el-divider />
      
      <el-descriptions :column="1" border>
        <el-descriptions-item label="用户名">
          {{ userStore.userInfo?.username }}
        </el-descriptions-item>
        <el-descriptions-item label="姓名">
          {{ userStore.userInfo?.fullName }}
        </el-descriptions-item>
        <el-descriptions-item label="邮箱">
          {{ userStore.userInfo?.email }}
        </el-descriptions-item>
        <el-descriptions-item label="角色">
          {{ roleText }}
        </el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const roleType = computed(() => {
  const role = userStore.userInfo?.role
  return role === 'instructor' ? 'success' : role === 'student' ? 'primary' : 'info'
})

const roleText = computed(() => {
  const role = userStore.userInfo?.role
  return role === 'instructor' ? '教师' : role === 'student' ? '学生' : role === 'admin' ? '管理员' : '未知'
})
</script>

<style scoped>
.profile-page {
  max-width: 800px;
  margin: 0 auto;
}

.profile-page h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 30px;
}

.profile-card {
  padding: 20px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 30px;
  margin-bottom: 20px;
}

.profile-info h2 {
  font-size: 24px;
  color: #333;
  margin: 0 0 5px 0;
}

.profile-info p {
  font-size: 14px;
  color: #666;
  margin: 0 0 10px 0;
}
</style>
