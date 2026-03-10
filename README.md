# Todo List API

一个基于 Node.js + Express + SQLite + JWT 的 Todo List REST API 项目。

## 功能特性

- 用户注册与登录（JWT 认证）
- Todo 增删改查（CRUD）
- 请求验证
- 错误处理
- 单元测试

## 技术栈

| 技术 | 用途 |
|------|------|
| Node.js | 运行时环境 |
| Express | Web 框架 |
| sql.js | SQLite 数据库（纯 JS 实现） |
| JWT | 身份认证 |
| bcryptjs | 密码哈希 |
| express-validator | 请求验证 |
| Jest | 测试框架 |

## 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，配置你的 JWT 密钥：

```
JWT_SECRET=your-super-secret-key
```

### 启动服务

```bash
# 开发模式（带热重载）
npm run dev

# 生产模式
npm start
```

服务启动后访问：http://localhost:3000

## API 文档

### 认证 API

#### 注册用户

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

#### 登录

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

#### 获取当前用户

```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Todo API

所有 Todo API 需要在请求头中携带 JWT Token：

```
Authorization: Bearer <token>
```

#### 获取所有 Todo

```http
GET /api/todos
Authorization: Bearer <token>
```

查询参数：
- `completed` - 过滤已完成/未完成（true/false）

#### 获取单个 Todo

```http
GET /api/todos/:id
Authorization: Bearer <token>
```

#### 创建 Todo

```http
POST /api/todos
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

#### 更新 Todo

```http
PUT /api/todos/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true
}
```

#### 删除 Todo

```http
DELETE /api/todos/:id
Authorization: Bearer <token>
```

#### 切换完成状态

```http
PATCH /api/todos/:id/toggle
Authorization: Bearer <token>
```

## 运行测试

```bash
npm test
```

测试覆盖率报告将输出到 `coverage/` 目录。

## 项目结构

```
src/
├── config/
│   └── database.js      # 数据库配置
├── middleware/
│   ├── auth.js          # JWT 认证中间件
│   └── validate.js      # 请求验证中间件
├── routes/
│   ├── auth.js          # 认证路由
│   └── todos.js         # Todo 路由
├── controllers/
│   ├── authController.js
│   └── todoController.js
├── services/
│   ├── authService.js
│   └── todoService.js
├── models/
│   ├── userModel.js
│   └── todoModel.js
├── utils/
│   ├── response.js      # 响应工具
│   └── errors.js        # 自定义错误
└── app.js               # 应用入口
```

## 响应格式

### 成功响应

```json
{
  "success": true,
  "data": { ... },
  "message": "Success"
}
```

### 错误响应

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

## License

MIT