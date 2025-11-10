# VietArt AI 🎨

> 专为越南用户打造的AI图像生成平台 - Khơi dậy sức sáng tạo Việt Nam với AI

## 🌟 特色功能

- 🇻🇳 **越南语优化**: 深度理解越南文化和语言
- 🎨 **多样风格**: 50+ 艺术风格，从传统到现代
- ⚡ **快速生成**: 基于DeepSeek AI，秒级出图
- 📱 **响应式设计**: 完美适配移动端和桌面端
- 🔒 **安全可靠**: 严格的数据保护和隐私政策

## 🚀 技术栈

- **前端**: Next.js 14 + TypeScript + Tailwind CSS
- **UI库**: Framer Motion + Lucide React
- **AI引擎**: DeepSeek API
- **部署**: Vercel (自动CI/CD)
- **设计**: 苹果风格设计系统

## 🛠️ 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 环境变量配置
创建 `.env.local` 文件：
```env
DEEPSEEK_API_KEY=your_deepseek_api_key_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 启动开发服务器
```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 📁 项目结构

```
vietart-ai/
├── src/
│   ├── app/                 # Next.js App Router
│   ├── components/
│   │   ├── ui/             # 基础UI组件
│   │   ├── layout/         # 布局组件
│   │   └── features/       # 功能组件
│   ├── lib/                # 工具函数
│   ├── types/              # TypeScript类型定义
│   ├── styles/             # 全局样式
│   └── constants/          # 常量定义
├── public/                 # 静态资源
└── ...
```

## 🎨 设计系统

项目采用苹果风格设计理念：
- **极简主义**: 大量留白，单一焦点
- **毛玻璃效果**: Glassmorphism视觉层次
- **系统字体**: SF Pro字体栈
- **深色模式**: 默认支持暗黑主题
- **8px网格**: 统一的间距系统

## 🌐 部署

### 自动部署到Vercel
1. 推送代码到GitHub
2. 连接Vercel账户
3. 自动构建和部署

### 手动部署
```bash
npm run build
npm run start
```

## 📝 开发指南

### 代码规范
- 使用TypeScript严格模式
- 遵循ESLint和Prettier配置
- 组件命名采用PascalCase
- 文件命名采用kebab-case

### 提交规范
```
feat: 添加新功能
fix: 修复bug
style: 样式调整
docs: 文档更新
refactor: 代码重构
```

## 🔗 相关链接

- [产品网站](https://vietart.ai)
- [API文档](https://docs.vietart.ai)
- [设计指南](https://design.vietart.ai)
- [用户反馈](https://github.com/vietart-ai/feedback)

## 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE) 文件

## 👥 贡献

欢迎提交 Issue 和 Pull Request！

---

**© 2024 VietArt AI Team** - Tạo ra với ❤️ cho cộng đồng Việt Nam