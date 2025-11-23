import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { register, getUserById } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const token = ref(localStorage.getItem('token') || '')

  // 登录（由于后端已移除JWT，这里简化处理）
  const login = async (userData) => {
    try {
      // 由于移除了JWT认证，这里直接模拟登录成功
      // 实际应用中可以根据用户名查询用户信息
      userInfo.value = userData
      localStorage.setItem('userInfo', JSON.stringify(userData))
      ElMessage.success('登录成功')
      return true
    } catch (error) {
      ElMessage.error('登录失败')
      return false
    }
  }

  // 注册
  const registerUser = async (userData) => {
    try {
      const response = await register(userData)
      ElMessage.success('注册成功，请登录')
      return response
    } catch (error) {
      ElMessage.error(error.response?.data?.message || '注册失败')
      throw error
    }
  }

  // 登出
  const logout = () => {
    userInfo.value = null
    token.value = ''
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    ElMessage.success('已退出登录')
  }

  // 从本地存储恢复用户信息
  const restoreUser = () => {
    const savedUserInfo = localStorage.getItem('userInfo')
    if (savedUserInfo) {
      userInfo.value = JSON.parse(savedUserInfo)
    }
  }

  return {
    userInfo,
    token,
    login,
    registerUser,
    logout,
    restoreUser
  }
})
