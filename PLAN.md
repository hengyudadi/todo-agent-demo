# Todo List API 项目开发计划

## 一、技术选型分析

### 核心技术栈

| 层级 | 技术 | 选择理由 |
|------|------|----------|
| **运行时** | Node.js 18+ | LTS 版本，稳定可靠，生态丰富 |
| **Web 框架** | Express.js | 轻量灵活，中间件生态成熟，社区支持广泛 |
| **数据库** | SQLite + sql.js | 零配置、单文件存储、适合小型项目，sql.js 是纯 JavaScript 实现，无需编译 |
| **认证** | jsonwebtoken + bcryptjs | JWT 无状态认证，bcryptjs 用于密码哈希 |
| **验证** | express-validator | 声明式验证，与 Express 无缝集成 |
| **日志** | pino | 高性能 JSON 日志库 |

### 技术决策说明

#### 为什么选择 SQLite？
- ✅ 零配置，无需安装数据库服务
- ✅ 单文件存储，便于备份和迁移
- ✅ 适合小型项目和学习场景
- ✅ sql.js 纯 JavaScript 实现，无需编译工具

#### 为什么选择 JWT？
- ✅ 无状态，服务端不存储会话
- ✅ 适合 RESTful API 设计
- ✅ 跨服务易于扩展

---

## 二、项目目录结构

```
todo-agent-demo/
├── src/
│   ├── config/
│   │   └── database.js          # 数据库配置与初始化
│   │
│   ├── middleware/
│   │   ├── auth.js              # JWT 验证中间件
│   │   └── validate.js          # 请求验证中间件
│   │
│   ├── routes/
│   │   ├── auth.js              # 认证路由 (注册/登录)
│   │   └── todos.js             # Todo CRUD 路由
│   │
│   ├── controllers/
│   │   ├── authController.js    # 认证控制器
│   │   └── todoController.js    # Todo 控制器
│   │
│   ├── services/
│   │   ├── authService.js       # 认证业务逻辑
│   │   └── todoService.js       # Todo 业务逻辑
│   │
│   ├── models/
│   │   ├── userModel.js         # 用户数据访问层
│   │   └── todoModel.js         # Todo 数据访问层
│   │
│   ├── utils/
│   │   ├── response.js          # 统一响应格式
│   │   └── errors.js            # 自定义错误类
│   │
│   └── app.js                   # Express 应用入口
│
├── tests/
│   ├── auth.test.js             # 认证模块测试
│   └── todos.test.js            # Todo 模块测试
│
├── .env.example                 # 环境变量模板
├── .gitignore
├── package.json
└── README.md
```

### 分层架构说明

```
请求 → 路由(Routes) → 验证中间件 → 控制器(Controllers) → 服务(Services) → 模型(Models) → 数据库
                                              ↓
                                        响应工具(Response)
```

---

## 三、数据库设计

### users 表
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### todos 表
```sql
CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  completed INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

---

## 四、API 设计

### 认证 API

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| POST | /api/auth/register | 用户注册 | ❌ |
| POST | /api/auth/login | 用户登录 | ❌ |

### Todo API

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | /api/todos | 获取当前用户所有 Todo | ✅ |
| GET | /api/todos/:id | 获取单个 Todo | ✅ |
| POST | /api/todos | 创建 Todo | ✅ |
| PUT | /api/todos/:id | 更新 Todo | ✅ |
| DELETE | /api/todos/:id | 删除 Todo | ✅ |

### 统一响应格式

```json
// 成功
{
  "success": true,
  "data": { ... },
  "message": "操作成功"
}

// 失败
{
  "success": false,
  "error": "错误信息",
  "code": "ERROR_CODE"
}
```

---

## 五、分步开发计划

### 阶段 1：项目初始化
- [x] 初始化 npm 项目 (package.json)
- [x] 安装依赖包
- [x] 创建目录结构
- [x] 配置 .env 和 .gitignore
- [x] 创建 Express 应用骨架

### 阶段 2：基础设施层
- [x] 实现数据库初始化 (config/database.js)
- [x] 创建统一响应工具 (utils/response.js)
- [x] 创建自定义错误类 (utils/errors.js)

### 阶段 3：认证模块
- [x] 实现用户模型 (models/userModel.js)
- [x] 实现认证服务 (services/authService.js)
- [x] 实现认证控制器 (controllers/authController.js)
- [x] 实现 JWT 验证中间件 (middleware/auth.js)
- [x] 实现认证路由 (routes/auth.js)

### 阶段 4：Todo 模块
- [x] 实现 Todo 模型 (models/todoModel.js)
- [x] 实现 Todo 服务 (services/todoService.js)
- [x] 实现 Todo 控制器 (controllers/todoController.js)
- [x] 实现请求验证中间件 (middleware/validate.js)
- [x] 实现 Todo 路由 (routes/todos.js)

### 阶段 5：集成与测试
- [x] 集成所有路由到 app.js
- [x] 编写认证模块单元测试
- [x] 编写 Todo 模块单元测试
- [x] 手动测试所有 API 端点
- [x] 编写 README 文档

### 阶段 6：优化与完善
- [x] 添加请求日志
- [x] 添加错误处理中间件
- [ ] 添加请求限流 (可选)
- [x] 代码审查与重构

---

## 六、验证方案

### 测试命令
```bash
# 安装依赖
npm install

# 启动服务
npm start

# 运行测试
npm test
```

### API 测试流程
1. 注册用户: `POST /api/auth/register`
2. 登录获取 Token: `POST /api/auth/login`
3. 使用 Token 创建 Todo: `POST /api/todos` (Header: Authorization: Bearer <token>)
4. 查询 Todo 列表: `GET /api/todos`
5. 更新 Todo: `PUT /api/todos/:id`
6. 删除 Todo: `DELETE /api/todos/:id`

---

## 七、依赖清单

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "sql.js": "^1.10.3",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "express-validator": "^7.0.1",
    "dotenv": "^16.4.1",
    "pino": "^8.18.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.3",
    "jest": "^29.7.0",
    "supertest": "^6.3.4"
  }
}
```