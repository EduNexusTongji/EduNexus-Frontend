import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/Register.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/layout/MainLayout.vue'),
      meta: { requiresAuth: true },
      redirect: '/dashboard/courses',
      children: [
        {
          path: 'courses',
          name: 'Courses',
          component: () => import('@/views/dashboard/Courses.vue'),
          meta: { title: '我的课程' }
        },
        {
          path: 'courses/:id',
          name: 'CourseDetail',
          component: () => import('@/views/dashboard/CourseDetail.vue'),
          meta: { title: '课程详情' }
        },
        {
          path: 'assignments',
          name: 'Assignments',
          component: () => import('@/views/dashboard/Assignments.vue'),
          meta: { title: '作业' }
        },
        {
          path: 'calendar',
          name: 'Calendar',
          component: () => import('@/views/dashboard/Calendar.vue'),
          meta: { title: '日历' }
        },
        {
          path: 'profile',
          name: 'Profile',
          component: () => import('@/views/dashboard/Profile.vue'),
          meta: { title: '个人资料' }
        }
      ]
    }
  ]
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  if (to.meta.requiresAuth) {
    // 需要登录的页面
    if (userStore.userInfo || localStorage.getItem('userInfo')) {
      next()
    } else {
      next('/login')
    }
  } else {
    // 不需要登录的页面
    if ((to.path === '/login' || to.path === '/register') && userStore.userInfo) {
      next('/dashboard')
    } else {
      next()
    }
  }
})

export default router
