import request from '@/utils/request'

// 获取所有课程
export const getAllCourses = () => {
  return request({
    url: '/courses',
    method: 'get'
  })
}

// 根据ID获取课程
export const getCourseById = (id) => {
  return request({
    url: `/courses/${id}`,
    method: 'get'
  })
}

// 创建课程
export const createCourse = (data) => {
  return request({
    url: '/courses',
    method: 'post',
    data
  })
}

// 更新课程
export const updateCourse = (id, data) => {
  return request({
    url: `/courses/${id}`,
    method: 'put',
    data
  })
}

// 删除课程
export const deleteCourse = (id) => {
  return request({
    url: `/courses/${id}`,
    method: 'delete'
  })
}

// 获取教师的课程
export const getCoursesByInstructor = (instructorId) => {
  return request({
    url: `/courses/instructor/${instructorId}`,
    method: 'get'
  })
}

// 获取学生的课程
export const getCoursesByStudent = (studentId) => {
  return request({
    url: `/courses/student/${studentId}`,
    method: 'get'
  })
}

// 学生选课
export const enrollCourse = (courseId, studentId) => {
  return request({
    url: `/courses/${courseId}/enroll`,
    method: 'post',
    data: { studentId }
  })
}
