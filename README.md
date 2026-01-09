# Solar Storage Charging UniApp

本项目是一个基于 UniApp + Vue 3 + TypeScript 开发的光储充一体化管理系统移动端应用。支持多端发布（H5、微信小程序等），旨在提供便捷的电站监控、工单管理与财务分析功能。

## ✨ 主要特性

- **⚡️ 电站监控**: 实时查看电站运行状态、能量流向与关键指标。
- **📊 财务分析**: 提供详细的收益、支出与利润趋势分析，支持多维度数据查看。
- **📋 工单管理**: 完整的工单处理流程，支持状态筛选、详情查看与处理。
- **🗺 地图集成**: 集成地图组件 (AMapView)，支持站点可视化定位与导航。
- **🔐 用户认证**: 基于 Pinia 的用户状态管理，支持登录鉴权与权限控制。
- **🎨 现代化 UI**: 采用现代化设计风格（Glassmorphism），配合 uni-ui 组件库提供极致体验。

## 🛠 技术栈

- **核心框架**: [UniApp](https://uniapp.dcloud.net.cn/) + [Vue 3](https://vuejs.org/)
- **开发语言**: [TypeScript](https://www.typescriptlang.org/)
- **构建工具**: [Vite](https://vitejs.dev/)
- **状态管理**: [Pinia](https://pinia.vuejs.org/)
- **UI 组件库**: [uni-ui](https://uniapp.dcloud.net.cn/component/uniui/uni-ui.html)
- **CSS 预处理**: SCSS

## 📂 目录结构

```bash
├── src
│   ├── components   # 通用组件 (WorkOrderCard, AMapView, LoginModal 等)
│   ├── composables  # 组合式函数 (useWorkOrder 等业务逻辑封装)
│   ├── pages        # 页面视图
│   │   ├── home     # 首页
│   │   ├── station  # 电站详情/分析页面
│   │   └── me       # 个人中心
│   ├── stores       # Pinia 状态管理
│   ├── types        # TypeScript 类型定义
│   ├── utils        # 工具函数
│   └── mockData.ts  # 模拟数据源
├── docs             # 项目文档
├── static           # 静态资源
└── package.json     # 项目配置与依赖
```

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发环境

```bash
# H5 端 (浏览器预览)
npm run dev:h5

# 微信小程序端
npm run dev:mp-weixin
```

### 3. 主要脚本说明

| 脚本 | 描述 |
| --- | --- |
| `dev:h5` | 启动 H5 开发服务器 |
| `dev:mp-weixin` | 启动微信小程序开发模式 |
| `build:h5` | 构建 H5 生产包 |
| `build:mp-weixin` | 构建微信小程序生产包 |
| `type-check` | 运行 TypeScript 类型检查 |

## ⚠️ 注意事项

- **环境要求**: Node.js >= 16.0.0
- **地图配置**: 使用地图相关功能时，请确保已正确配置地图服务商的 API Key。
- **小程序开发**: 开发微信小程序时，请在 `manifest.json` 中配置正确的 AppID，并使用微信开发者工具打开 `dist/dev/mp-weixin` 目录。
