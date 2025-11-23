<template>
  <div class="courses-page">
    <div class="page-header">
      <h1>我的课程</h1>
      <el-button
        v-if="isInstructor"
        type="primary"
        :icon="Plus"
        @click="showCreateDialog = true"
      >
        创建课程
      </el-button>
    </div>
    
    <!-- 课程列表 -->
    <div v-loading="loading" class="courses-grid">
      <el-empty
        v-if="!loading && courses.length === 0"
        description="暂无课程"
      />
      
      <el-card
        v-for="course in courses"
        :key="course.id"
        class="course-card"
        shadow="hover"
        @click="goToCourse(course.id)"
      >
        <div class="course-cover">
          <img
            :src="course.coverImage || defaultCoverImage"
            :alt="course.courseName"
          />
        </div>
        
        <div class="course-info">
          <h3>{{ course.courseName }}</h3>
          <p class="course-code">{{ course.courseCode }}</p>
          <p class="course-description">
            {{ course.description || '暂无描述' }}
          </p>
          
          <div class="course-meta">
            <el-tag size="small">
              {{ course.semester }}
            </el-tag>
            <span class="instructor">
              教师: {{ course.instructorName || '未指定' }}
            </span>
          </div>
        </div>
      </el-card>
    </div>
    
    <!-- 创建课程对话框 -->
    <el-dialog
      v-model="showCreateDialog"
      title="创建新课程"
      width="600px"
    >
      <el-form
        ref="courseFormRef"
        :model="courseForm"
        :rules="courseRules"
        label-width="100px"
      >
        <el-form-item label="课程名称" prop="courseName">
          <el-input
            v-model="courseForm.courseName"
            placeholder="请输入课程名称"
          />
        </el-form-item>
        
        <el-form-item label="课程代码" prop="courseCode">
          <el-input
            v-model="courseForm.courseCode"
            placeholder="如: CS101"
          />
        </el-form-item>
        
        <el-form-item label="学期" prop="semester">
          <el-input
            v-model="courseForm.semester"
            placeholder="如: 2024春季"
          />
        </el-form-item>
        
        <el-form-item label="学分" prop="credits">
          <el-input-number
            v-model="courseForm.credits"
            :min="1"
            :max="10"
          />
        </el-form-item>
        
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="courseForm.description"
            type="textarea"
            :rows="4"
            placeholder="请输入课程描述"
          />
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button
          type="primary"
          :loading="creating"
          @click="handleCreateCourse"
        >
          创建
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getAllCourses, createCourse } from '@/api/course'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const creating = ref(false)
const courses = ref([])
const showCreateDialog = ref(false)
const courseFormRef = ref(null)

const defaultCoverImage = 'https://via.placeholder.com/400x200?text=Course+Cover'

const isInstructor = computed(() => {
  return userStore.userInfo?.role === 'instructor'
})

const courseForm = reactive({
  courseName: '',
  courseCode: '',
  semester: '',
  credits: 3,
  description: ''
})

const courseRules = {
  courseName: [
    { required: true, message: '请输入课程名称', trigger: 'blur' }
  ],
  courseCode: [
    { required: true, message: '请输入课程代码', trigger: 'blur' }
  ],
  semester: [
    { required: true, message: '请输入学期', trigger: 'blur' }
  ]
}

const fetchCourses = async () => {
  loading.value = true
  try {
    const response = await getAllCourses()
    courses.value = response || []
  } catch (error) {
    console.error('获取课程列表失败:', error)
    ElMessage.error('获取课程列表失败')
  } finally {
    loading.value = false
  }
}

const handleCreateCourse = async () => {
  if (!courseFormRef.value) return
  
  await courseFormRef.value.validate(async (valid) => {
    if (valid) {
      creating.value = true
      try {
        await createCourse({
          ...courseForm,
          instructorId: userStore.userInfo.id
        })
        
        ElMessage.success('课程创建成功')
        showCreateDialog.value = false
        
        // 重置表单
        courseFormRef.value.resetFields()
        
        // 刷新课程列表
        await fetchCourses()
      } catch (error) {
        console.error('创建课程失败:', error)
        ElMessage.error('创建课程失败')
      } finally {
        creating.value = false
      }
    }
  })
}

const goToCourse = (courseId) => {
  router.push(`/dashboard/courses/${courseId}`)
}

onMounted(() => {
  fetchCourses()
})
</script>

<style scoped>
.courses-page {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.page-header h1 {
  font-size: 28px;
  color: #333;
  margin: 0;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.course-card {
  cursor: pointer;
  transition: transform 0.3s;
}

.course-card:hover {
  transform: translateY(-5px);
}

.course-cover {
  width: 100%;
  height: 160px;
  overflow: hidden;
  border-radius: 4px 4px 0 0;
  margin: -20px -20px 15px;
}

.course-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.course-info h3 {
  font-size: 18px;
  color: #333;
  margin: 0 0 8px 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.course-code {
  font-size: 12px;
  color: #999;
  margin: 0 0 10px 0;
}

.course-description {
  font-size: 14px;
  color: #666;
  margin: 0 0 15px 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.course-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.instructor {
  font-size: 13px;
  color: #666;
}
</style>
