# EduNexus 前端快速启动指南

## 📦 安装 Node.js

如果系统还没有安装 Node.js，需要先安装：

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm -y

# 验证安装
node --version
npm --version
```

## 🚀 启动项目

### 1. 进入项目目录

```bash
cd /home/fit507/project/EduNexus/edunexus-frontend
```

### 2. 安装依赖

```bash
npm install
```

这会安装以下主要依赖：

- Vue 3
- Vue Router
- Pinia
- Element Plus
- Axios
- Vite

### 3. 启动开发服务器

```bash
npm run dev
```

前端将在 **<http://localhost:3000>** 运行

## 🔌 确保后端服务运行

前端需要连接后端服务，确保以下服务正在运行：

```bash
# 检查 Docker 容器状态
sudo docker-compose ps

# 应该看到以下服务运行中：
# - edunexus-mysql (3306)
# - edunexus-user-service (8080)
# - edunexus-notification-service (8081)
# - edunexus-course-service (8082)
# - edunexus-assignment-service (8083)
# - edunexus-nginx (1001)
```

如果服务未运行：

```bash
cd /home/fit507/project/EduNexus
sudo docker-compose up -d
```

## 🎯 访问应用

1. **打开浏览器**访问: <http://localhost:3000>

2. **注册新账号**:
   - 点击"立即注册"
   - 填写用户信息
   - 选择角色（学生/教师）
   - 提交注册

3. **登录系统**:
   - 使用注册的用户名和密码登录
   - 进入课程管理界面

## 📱 主要功能

### 登录/注册

- ✅ 用户注册（带实时验证）
- ✅ 用户登录
- ✅ 记住我功能

### 课程管理

- ✅ 查看所有课程（卡片式布局）
- ✅ 创建新课程（仅教师）
- ✅ 查看课程详情
- ✅ 课程信息展示

### 其他功能

- ✅ 作业管理（待完善）
- ✅ 日历视图
- ✅ 个人资料页

## 🎨 界面特点

### Canvas 风格设计

- 深色侧边栏导航
- 简洁的顶部导航栏
- 卡片式课程展示
- 响应式布局

### 配色方案

- 主色调：紫色渐变
- 侧边栏：深灰色 (#2d3b45)
- 背景：浅灰色 (#f5f5f5)

## 🔧 开发提示

### 热重载

开发模式下，修改代码会自动刷新页面

### API 代理

所有 `/api` 请求会自动转发到 `http://localhost:1001`（Nginx 网关）

### 调试

按 F12 打开浏览器开发者工具查看网络请求和控制台输出

## 📝 常见问题

### Q: npm install 很慢？

A: 可以使用国内镜像：

```bash
npm config set registry https://registry.npmmirror.com
npm install
```

### Q: 端口 3000 被占用？

A: 修改 `vite.config.js` 中的 `server.port`

### Q: 登录后看不到数据？

A: 检查：

1. 后端服务是否运行
2. Nginx 是否正常（访问 <http://localhost:1001/health）>
3. 浏览器控制台是否有错误

### Q: 页面样式错乱？

A: Element Plus 可能未正确加载，检查：

```bash
npm list element-plus
```

## 🌐 生产部署

### 构建生产版本

```bash
npm run build
```

构建产物在 `dist` 目录

### 使用 Nginx 部署

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /path/to/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:1001;
    }
}
```

## 📚 进一步开发

### 添加新页面

1. 在 `src/views` 创建组件
2. 在 `src/router/index.js` 添加路由
3. 在侧边栏添加菜单项

### 添加新 API

1. 在 `src/api` 目录创建新文件
2. 导出 API 函数
3. 在组件中导入使用

### 状态管理

在 `src/stores` 目录创建新的 Pinia store

## 🎓 学习资源

- [Vue 3 文档](https://cn.vuejs.org/)
- [Element Plus 文档](https://element-plus.org/zh-CN/)
- [Vite 文档](https://cn.vitejs.dev/)
- [Pinia 文档](https://pinia.vuejs.org/zh/)

## 💡 下一步

1. 完善作业管理功能
2. 添加文件上传
3. 实现实时通知
4. 添加讨论区
5. 优化移动端体验
