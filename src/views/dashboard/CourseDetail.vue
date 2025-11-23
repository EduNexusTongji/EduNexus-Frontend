<template>
  <div class="course-detail-page">
    <el-page-header @back="goBack" :content="course.courseName || '课程详情'" />
    
    <div v-loading="loading" class="course-content">
      <el-card class="course-info-card">
        <template #header>
          <div class="card-header">
            <span>课程信息</span>
            <el-button
              v-if="isInstructor"
              type="primary"
              size="small"
              :icon="Edit"
            >
              编辑
            </el-button>
          </div>
        </template>
        
        <el-descriptions :column="2" border>
          <el-descriptions-item label="课程代码">
            {{ course.courseCode }}
          </el-descriptions-item>
          <el-descriptions-item label="学期">
            {{ course.semester }}
          </el-descriptions-item>
          <el-descriptions-item label="学分">
            {{ course.credits }}
          </el-descriptions-item>
          <el-descriptions-item label="教师">
            {{ course.instructorName }}
          </el-descriptions-item>
          <el-descriptions-item label="描述" :span="2">
            {{ course.description || '暂无描述' }}
          </el-descriptions-item>
        </el-descriptions>
      </el-card>
      
      <el-tabs v-model="activeTab" class="course-tabs">
        <el-tab-pane label="公告" name="announcements">
          <el-empty description="暂无公告" />
        </el-tab-pane>
        
        <el-tab-pane label="作业" name="assignments">
          <el-empty description="暂无作业" />
        </el-tab-pane>
        
        <el-tab-pane label="资料" name="materials">
          <el-empty description="暂无资料" />
        </el-tab-pane>
        
        <el-tab-pane label="成绩" name="grades">
          <el-empty description="暂无成绩" />
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getCourseById } from '@/api/course'
import { ElMessage } from 'element-plus'
import { Edit } from '@element-plus/icons-vue'
import { computed } from 'vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const loading = ref(false)
const course = ref({})
const activeTab = ref('announcements')

const isInstructor = computed(() => {
  return userStore.userInfo?.role === 'instructor'
})

const fetchCourseDetail = async () => {
  loading.value = true
  try {
    const courseId = route.params.id
    const response = await getCourseById(courseId)
    course.value = response || {}
  } catch (error) {
    console.error('获取课程详情失败:', error)
    ElMessage.error('获取课程详情失败')
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  fetchCourseDetail()
})
</script>

<style scoped>
.course-detail-page {
  max-width: 1200px;
  margin: 0 auto;
}

.course-content {
  margin-top: 20px;
}

.course-info-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.course-tabs {
  background: white;
  padding: 20px;
  border-radius: 4px;
}
</style>
