# 🎵 TikTok Clone

一个使用 React + Vite 构建的 TikTok 克隆应用，具有完整的短视频功能。

## ✨ 功能特性

- 📱 **移动端优先设计** - 完美适配手机屏幕
- 🎬 **全屏视频播放** - 沉浸式观看体验
- 👆 **滑动切换视频** - 流畅的用户交互
- ❤️ **点赞评论分享** - 完整的社交功能
- 👤 **用户个人主页** - 展示个人视频和统计
- 📤 **视频上传功能** - 支持多种视频格式
- 🎨 **现代化UI设计** - 仿TikTok界面风格

## 🚀 快速开始

### 安装依赖
\`\`\`bash
npm install
\`\`\`

### 启动开发服务器
\`\`\`bash
npm run dev
\`\`\`

### 构建生产版本
\`\`\`bash
npm run build
\`\`\`

## 📱 页面结构

- **首页 (/)** - 视频流，支持滑动切换
- **个人页 (/profile)** - 用户信息和视频网格
- **上传页 (/upload)** - 视频上传和编辑

## 🛠️ 技术栈

- **React 18** - 前端框架
- **Vite** - 构建工具
- **React Router** - 路由管理
- **Lucide React** - 图标库
- **CSS3** - 样式和动画

## 📂 项目结构

\`\`\`
src/
├── components/          # 可复用组件
│   ├── Navbar.jsx      # 底部导航栏
│   └── VideoPlayer.jsx # 视频播放器
├── pages/              # 页面组件
│   ├── Home.jsx        # 首页
│   ├── Profile.jsx     # 个人页
│   └── Upload.jsx      # 上传页
├── App.jsx             # 主应用组件
└── main.jsx           # 应用入口
\`\`\`

## 🎯 核心功能

### 视频播放器
- 自动播放/暂停
- 点击切换播放状态
- 循环播放
- 响应式设计

### 社交互动
- 点赞动画效果
- 评论数显示
- 分享功能
- 关注按钮

### 用户界面
- 个人资料展示
- 视频网格布局
- 统计数据显示
- 编辑资料功能

## 🔧 自定义配置

### 添加新视频
在 \`src/pages/Home.jsx\` 中修改 \`mockVideos\` 数组：

\`\`\`javascript
const mockVideos = [
  {
    id: 1,
    videoUrl: '你的视频URL',
    user: {
      username: '用户名',
      avatar: '头像URL'
    },
    description: '视频描述',
    likes: 点赞数,
    comments: 评论数,
    shares: 分享数
  }
]
\`\`\`

### 修改主题色彩
在各个 CSS 文件中修改颜色变量，主要颜色：
- 主色调：\`#ff0050\`
- 背景色：\`#000\`
- 文字色：\`#fff\`

## 📱 移动端适配

- 使用 CSS Grid 和 Flexbox 布局
- 响应式设计，支持各种屏幕尺寸
- 触摸友好的交互设计
- 优化的滚动体验

## 🚀 部署建议

1. 构建项目：\`npm run build\`
2. 将 \`dist\` 目录部署到静态服务器
3. 配置路由重定向到 \`index.html\`

## 📄 许可证

MIT License - 可自由使用和修改