# EduNexus Frontend

基于 Vue 3 + Vite + Element Plus 的教育管理系统前端

## 🚀 功能特性

- ✅ 用户注册和登录
- ✅ 类似 Canvas 的界面设计
- ✅ 课程管理（创建、查看、编辑）
- ✅ 作业管理
- ✅ 日历视图
- ✅ 个人资料管理
- ✅ 响应式设计

## 📦 技术栈

- **框架**: Vue 3
- **构建工具**: Vite
- **UI 组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router
- **HTTP 客户端**: Axios

## 🛠️ 安装和运行

### 前提条件

确保已安装 Node.js (版本 >= 16)

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run dev
```

项目将在 `http://localhost:3000` 运行

### 生产构建

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```plaintext
edunexus-frontend/
├── src/
│   ├── api/              # API 调用
│   │   ├── user.js       # 用户相关 API
│   │   └── course.js     # 课程相关 API
│   ├── assets/           # 静态资源
│   │   └── main.css      # 全局样式
│   ├── layout/           # 布局组件
│   │   └── MainLayout.vue
│   ├── router/           # 路由配置
│   │   └── index.js
│   ├── stores/           # Pinia 状态管理
│   │   └── user.js       # 用户状态
│   ├── utils/            # 工具函数
│   │   └── request.js    # Axios 配置
│   ├── views/            # 页面组件
│   │   ├── Login.vue     # 登录页
│   │   ├── Register.vue  # 注册页
│   │   └── dashboard/    # 主页面
│   │       ├── Courses.vue
│   │       ├── CourseDetail.vue
│   │       ├── Assignments.vue
│   │       ├── Calendar.vue
│   │       └── Profile.vue
│   ├── App.vue           # 根组件
│   └── main.js           # 入口文件
├── index.html
├── vite.config.js        # Vite 配置
└── package.json
```

## 🔌 API 接口

前端通过 Nginx 网关 (<http://localhost:1001>) 访问后端微服务：

### 用户服务 (8080)

- `POST /api/users/auth/register` - 注册
- `GET /api/users/auth/check-username` - 检查用户名
- `GET /api/users/auth/check-email` - 检查邮箱
- `GET /api/users` - 获取所有用户
- `GET /api/users/:id` - 获取用户详情

### 课程服务 (8082)

- `GET /api/courses` - 获取所有课程
- `POST /api/courses` - 创建课程
- `GET /api/courses/:id` - 获取课程详情
- `PUT /api/courses/:id` - 更新课程
- `DELETE /api/courses/:id` - 删除课程

### 作业服务 (8083)

- `GET /api/v1/assignments` - 获取作业列表
- `POST /api/v1/assignments` - 创建作业

### 通知服务 (8081)

- `GET /api/notifications` - 获取通知列表

## 🎨 主要页面

### 登录页面 (`/login`)

- 用户名/邮箱登录
- 记住我功能
- 跳转到注册页

### 注册页面 (`/register`)

- 用户信息填写
- 实时验证用户名和邮箱
- 角色选择（学生/教师）

### 主界面 (`/dashboard`)

- 侧边栏导航
- 顶部用户信息和搜索
- 响应式布局

### 课程页面 (`/dashboard/courses`)

- 课程卡片展示
- 创建课程（教师）
- 点击进入课程详情

### 课程详情 (`/dashboard/courses/:id`)

- 课程信息
- 公告、作业、资料、成绩标签页

## 🔐 路由守卫

- 未登录用户访问需要认证的页面会被重定向到登录页
- 已登录用户访问登录/注册页会被重定向到主页

## 🌐 代理配置

Vite 开发服务器配置了代理，所有 `/api` 请求会被转发到 `http://localhost:1001` (Nginx 网关)

## 📝 注意事项

1. 后端已移除 JWT 认证，前端使用简化的登录逻辑
2. 用户信息存储在 localStorage 中
3. 确保后端服务和 Nginx 网关正常运行
4. 开发时确保端口 3000 未被占用

## 🎯 待完成功能

- [ ] 作业提交和批改
- [ ] 文件上传下载
- [ ] 实时通知
- [ ] 成绩管理
- [ ] 课程公告
- [ ] 课程资料管理
- [ ] 讨论区
- [ ] 权限管理优化

## 📄 许可证

MIT
