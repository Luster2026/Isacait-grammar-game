# TOEFL Junior Grammar Master

这是一个专为 TOEFL Junior 准备的语法练习应用。

## 部署到 Vercel 指南

为了将此项目部署到 Vercel 并确保其正常运行，请按照以下步骤操作：

### 1. 推送到 GitHub
1. 在 GitHub 上创建一个新的代码仓库。
2. 在本地终端中运行以下命令（假设您已经安装了 git）：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <您的仓库URL>
   git push -u origin main
   ```

### 2. 在 Vercel 上部署
1. 登录 [Vercel](https://vercel.com/)。
2. 点击 **"Add New"** -> **"Project"**。
3. 导入您刚刚创建的 GitHub 仓库。
4. 在 **"Environment Variables"** 部分，添加以下变量：
   - `GEMINI_API_KEY`: 您的 Gemini API 密钥。
5. 点击 **"Deploy"**。

### 3. 项目配置
项目已包含 `vercel.json`，用于处理单页应用（SPA）的路由问题。

## 技术栈
- React 19
- Vite
- Tailwind CSS
- Lucide React (图标)
- Motion (动画)
- Gemini API (用于生成题目和解析)
