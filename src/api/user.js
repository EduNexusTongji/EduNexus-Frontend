import request from '@/utils/request'

// 用户注册
export const register = (data) => {
  return request({
    url: '/users/auth/register',
    method: 'post',
    data
  })
}

// 检查用户名是否可用
export const checkUsername = (username) => {
  return request({
    url: '/users/auth/check-username',
    method: 'get',
    params: { username }
  })
}

// 检查邮箱是否可用
export const checkEmail = (email) => {
  return request({
    url: '/users/auth/check-email',
    method: 'get',
    params: { email }
  })
}

// 获取所有用户
export const getAllUsers = () => {
  return request({
    url: '/users',
    method: 'get'
  })
}

// 分页获取用户
export const getUsersWithPagination = (page, size) => {
  return request({
    url: '/users/page',
    method: 'get',
    params: { page, size }
  })
}

// 根据ID获取用户
export const getUserById = (id) => {
  return request({
    url: `/users/${id}`,
    method: 'get'
  })
}

// 获取所有教师
export const getInstructors = () => {
  return request({
    url: '/users/instructors',
    method: 'get'
  })
}

// 获取所有学生
export const getStudents = () => {
  return request({
    url: '/users/students',
    method: 'get'
  })
}

// 更新用户信息
export const updateUser = (id, data) => {
  return request({
    url: `/users/${id}`,
    method: 'put',
    data
  })
}

// 删除用户
export const deleteUser = (id) => {
  return request({
    url: `/users/${id}`,
    method: 'delete'
  })
}
