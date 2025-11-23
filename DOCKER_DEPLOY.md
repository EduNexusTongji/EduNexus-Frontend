# EduNexus 前端 Docker 部署指南

## 📦 Docker 配置说明

### 多阶段构建

我们的 Dockerfile 采用多阶段构建策略，分为两个阶段：

#### 第一阶段：构建阶段 (Builder)
- 基础镜像：`node:18-alpine`
- 安装 npm 依赖
- 执行 `npm run build` 构建生产版本
- 生成 `dist` 目录

#### 第二阶段：生产阶段
- 基础镜像：`nginx:alpine`
- 复制构建产物到 Nginx 目录
- 使用自定义 Nginx 配置
- 最终镜像大小约 25MB

### 优势
✅ 最终镜像不包含 Node.js 和源代码  
✅ 镜像体积小，安全性高  
✅ 使用 Nginx 提供高性能静态文件服务  
✅ 支持 SPA 路由和 API 代理  

## 🚀 部署方式

### 方式一：使用 Docker Compose（推荐）

```bash
# 进入项目根目录
cd /home/fit507/project/EduNexus

# 构建并启动前端服务
sudo docker-compose up -d --build frontend

# 查看服务状态
sudo docker-compose ps

# 查看实时日志
sudo docker-compose logs -f frontend
```

### 方式二：单独使用 Docker

```bash
# 进入前端目录
cd /home/fit507/project/EduNexus/edunexus-frontend

# 构建镜像
sudo docker build -t edunexus-frontend:latest .

# 运行容器
sudo docker run -d \
  --name edunexus-frontend \
  --network edunexus-network \
  -p 3000:80 \
  edunexus-frontend:latest

# 查看日志
sudo docker logs -f edunexus-frontend
```

## 🌐 访问应用

部署成功后，访问：

- **前端应用**: http://localhost:3000
- **后端 API**: http://localhost:1001 (通过前端代理)

## ⚙️ Nginx 配置详解

### 核心功能

#### 1. SPA 路由支持
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```
所有非文件请求都返回 `index.html`，支持 Vue Router 的 History 模式

#### 2. API 代理
```nginx
location /api {
    proxy_pass http://nginx:80;
    # ... 代理设置
}
```
将 `/api` 请求转发到后端 Nginx 网关，解决跨域问题

#### 3. Gzip 压缩
```nginx
gzip on;
gzip_types text/plain text/css text/javascript application/javascript;
```
压缩文本资源，减少传输大小

#### 4. 静态资源缓存
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```
静态资源缓存1年，提升加载速度

#### 5. 安全头
```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
```
增强应用安全性

## 🔧 常用操作

### 查看容器状态
```bash
sudo docker-compose ps frontend
```

### 查看日志
```bash
# 查看所有日志
sudo docker-compose logs frontend

# 实时跟踪日志
sudo docker-compose logs -f frontend

# 查看最近50行
sudo docker-compose logs --tail=50 frontend
```

### 重启服务
```bash
sudo docker-compose restart frontend
```

### 停止服务
```bash
sudo docker-compose stop frontend
```

### 删除容器（保留镜像）
```bash
sudo docker-compose rm -f frontend
```

### 删除镜像
```bash
sudo docker rmi edunexus-frontend
```

### 重新构建（不使用缓存）
```bash
sudo docker-compose build --no-cache frontend
```

### 进入容器内部
```bash
sudo docker exec -it edunexus-frontend sh
```

## 📊 健康检查

前端容器配置了健康检查：

```yaml
healthcheck:
  test: ["CMD", "wget", "--no-verbose", "--tries=1", "--spider", "http://localhost/"]
  interval: 30s
  timeout: 3s
  retries: 3
  start_period: 10s
```

检查容器健康状态：
```bash
sudo docker inspect --format='{{.State.Health.Status}}' edunexus-frontend
```

## 🐛 故障排除

### 问题1：构建失败

**症状**: Docker 构建过程中报错

**解决方案**:
```bash
# 清理构建缓存
sudo docker-compose build --no-cache frontend

# 查看详细构建日志
sudo docker-compose build --progress=plain frontend
```

### 问题2：容器启动失败

**症状**: 容器状态显示 `Exited` 或 `Unhealthy`

**解决方案**:
```bash
# 查看容器日志
sudo docker-compose logs frontend

# 检查端口占用
sudo netstat -tlnp | grep 3000

# 检查网络连接
sudo docker network inspect edunexus-network
```

### 问题3：无法访问前端

**症状**: 浏览器无法打开 http://localhost:3000

**检查步骤**:
```bash
# 1. 检查容器是否运行
sudo docker-compose ps frontend

# 2. 检查端口映射
sudo docker port edunexus-frontend

# 3. 测试容器内部
sudo docker exec edunexus-frontend wget -O- http://localhost/

# 4. 检查防火墙
sudo ufw status
```

### 问题4：API 请求失败

**症状**: 前端页面加载正常，但 API 调用失败

**检查步骤**:
```bash
# 1. 检查后端网关
curl http://localhost:1001/health

# 2. 检查网络连接
sudo docker exec edunexus-frontend ping nginx

# 3. 查看 Nginx 日志
sudo docker-compose logs nginx

# 4. 测试 API 端点
curl http://localhost:1001/api/users
```

### 问题5：页面样式错乱

**症状**: 页面显示但样式不正确

**原因**: 静态资源加载失败

**解决方案**:
```bash
# 检查构建产物
sudo docker exec edunexus-frontend ls -la /usr/share/nginx/html

# 检查 Nginx 配置
sudo docker exec edunexus-frontend cat /etc/nginx/conf.d/default.conf

# 查看浏览器控制台错误
# 按 F12 → Console 标签
```

## 🔍 调试技巧

### 查看构建产物
```bash
sudo docker exec edunexus-frontend ls -la /usr/share/nginx/html
```

### 测试 Nginx 配置
```bash
sudo docker exec edunexus-frontend nginx -t
```

### 重新加载 Nginx 配置
```bash
sudo docker exec edunexus-frontend nginx -s reload
```

### 查看网络连接
```bash
# 查看前端可以访问的服务
sudo docker exec edunexus-frontend ping nginx
sudo docker exec edunexus-frontend ping user-service
```

### 使用 curl 测试
```bash
# 测试容器内的服务
sudo docker exec edunexus-frontend curl http://localhost/
sudo docker exec edunexus-frontend curl http://nginx:80/health
```

## 📈 性能优化

### 已实施
- ✅ 多阶段构建（减小镜像体积）
- ✅ Gzip 压缩（减少传输大小）
- ✅ 静态资源缓存（提升加载速度）
- ✅ Alpine 基础镜像（更小更安全）

### 可选优化
- 🔲 使用 CDN 加速静态资源
- 🔲 启用 HTTP/2
- 🔲 配置 Service Worker
- 🔲 实现服务端渲染 (SSR)

## 🔒 安全建议

### 生产环境建议
1. 使用 HTTPS
2. 配置 CSP (Content Security Policy)
3. 定期更新基础镜像
4. 限制容器资源使用
5. 使用非 root 用户运行 Nginx
6. 扫描镜像漏洞

### 配置示例
```yaml
# docker-compose.yml
frontend:
  # ... 其他配置
  deploy:
    resources:
      limits:
        cpus: '0.5'
        memory: 256M
      reservations:
        cpus: '0.25'
        memory: 128M
```

## 📝 环境变量

如需配置环境变量，可以：

### 方式一：在 Dockerfile 中设置
```dockerfile
ENV API_BASE_URL=http://nginx:80
```

### 方式二：在 docker-compose.yml 中设置
```yaml
frontend:
  environment:
    - API_BASE_URL=http://nginx:80
    - NODE_ENV=production
```

### 方式三：使用 .env 文件
```bash
# .env.production
VITE_API_BASE_URL=/api
```

## 🚀 生产部署清单

- [ ] 配置 HTTPS/SSL
- [ ] 设置域名和 DNS
- [ ] 配置 CDN
- [ ] 启用日志收集
- [ ] 配置监控和告警
- [ ] 设置自动备份
- [ ] 配置负载均衡
- [ ] 实施 CI/CD
- [ ] 性能测试
- [ ] 安全扫描

## 📞 技术支持

遇到问题？

1. 查看日志：`sudo docker-compose logs frontend`
2. 检查容器状态：`sudo docker-compose ps`
3. 验证网络连接：`sudo docker network inspect edunexus-network`
4. 查看本文档的故障排除部分

## 📚 相关文档

- [前端 README](./README.md)
- [项目整体概览](../PROJECT_OVERVIEW.md)
- [快速启动指南](./QUICKSTART.md)

---

**最后更新**: 2025-11-22
