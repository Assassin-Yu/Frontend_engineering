该仓库用于前端项目工程化的实践，以下为vue3项目工程化示例：
# Vue3 Admin Project

基于 Vue 3 + Vite + TypeScript 的后台管理系统项目。

## 技术栈

- Vue 3
- Vite
- TypeScript
- Vue Router
- Pinia
- Axios
- ESLint
- Prettier
- Husky
- lint-staged
- pnpm

## 环境要求

建议使用：

- Node.js >= 20
- pnpm >= 9

查看版本：

````bash
node -v
pnpm -v
安装依赖
pnpm install
本地开发
pnpm run dev
生产构建
pnpm run build
本地预览构建产物
pnpm run preview
代码检查
pnpm run lint
格式化代码
pnpm run format
检查格式
pnpm run format:check
完整检查
提交或发布前建议执行：
pnpm run check
check 会依次执行：
ESLint 检查
Prettier 格式检查
TypeScript 类型检查
Vite 生产构建
目录结构
src
├─ api          # 接口请求
├─ assets       # 静态资源
├─ components   # 通用组件
├─ composables  # 组合式函数
├─ layouts      # 页面布局
├─ router       # 路由配置
├─ stores       # Pinia 状态管理
├─ styles       # 全局样式
├─ types        # TypeScript 类型
├─ utils        # 工具函数
├─ views        # 页面组件
├─ App.vue
└─ main.ts
环境变量
项目使用 Vite 环境变量，变量名必须以 VITE_ 开头。
常用文件：
.env
.env.development
.env.production
.env.example
示例：
VITE_APP_TITLE=Vue3 Admin Project
VITE_API_BASE_URL=/api
代码中读取：
import.meta.env.VITE_APP_TITLE
import.meta.env.VITE_API_BASE_URL
路径别名
项目已配置：
@ -> src
示例：
import request from '@/utils/request'
import HomeView from '@/views/HomeView.vue'
Git 提交前检查
项目使用 Husky + lint-staged。
执行：
git commit
时会自动检查本次暂存文件：
Prettier 自动格式化
ESLint 检查代码
如果提交失败，按提示修复后重新提交即可。
推荐开发流程
pnpm install
pnpm run dev
开发完成后：
pnpm run format
pnpm run check
git add .
git commit -m "feat: your message"
提交信息建议
常用类型：
feat: 新功能
fix: 修复问题
docs: 文档修改
style: 代码格式修改
refactor: 重构
chore: 工程化或杂项
示例：
git commit -m "feat: add user login page"
git commit -m "fix: resolve route guard issue"
git commit -m "chore: setup project engineering"

写完后执行：

```bash
pnpm run format
pnpm run check
然后提交：
git add .
git commit -m "docs: update project readme"
````
