# Forma UI Studio (`frontend-ui-sets`)

基于 React、Vite、TypeScript、Tailwind CSS 与 shadcn/ui（New York + Radix UI）沉淀的跨端设计系统资产库与本地浏览器评审台，同时支持桌面 H5 与 iOS 风格界面对照预览。

> 本仓库为**公开仓库**，所有示例均采用虚构数据，不包含任何私密信息。

## 快速启动

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
```

## 评审台入口

| 左侧导航 | 说明 |
| --- | --- |
| 场景预览 | 双端并排或单端（桌面 H5 / iOS）预览 12 个示例页，可切换 6 种页面状态与 3 套潘通配色 + 深浅模式 |
| 页面地图 | 按「进入与账户 / 核心业务 / 交易与结果」组织的 12 个示例页导航与模式标签 |
| 基础规范 | 3 套潘通语义色板（点击复制 CSS 变量）、排版字阶、4px 间距与胶囊圆角规范 |
| 组件库 | 操作、输入、导航、展示、反馈、浮层 6 类组件变体与交互状态演示 |
| 交互动效 | 8 项核心过渡与手势（支持重播、3 倍慢速、减少动态效果切换） |

## 仓库结构

```text
├── AGENTS.md                 # AI Agent 阅读路由、安全红线与协作规则
├── README.md                 # 项目总览与运行入口
├── docs/                     # 结构化设计规范与复用手册
│   ├── STATUS.md             # 验收状态台账（已验收 / 评审中 / 仅示例）
│   ├── themes-and-surfaces.md# 3 套潘通主题、波点渐变背景与磨砂质感
│   ├── components.md         # 组件规范、变体状态与跨端差异
│   ├── motion-and-gestures.md# 动效参数表与手势规范
│   └── reuse-guide.md        # 面向其他项目的按需复用配方
└── src/
    ├── components/ui/        # shadcn/ui 基础组件（兼容 shadcn CLI）
    ├── design-system/        # ★ 可直接复用的设计令牌、样式与组合组件
    │   ├── index.css         # 设计系统样式统一入口
    │   ├── tokens/           # themes / motion / base / surfaces
    │   └── patterns/         # GlassTabBar / PreviewDialog / OrbitArtwork 等
    ├── lib/utils.ts          # 通用工具（cn）
    └── studio/               # 本地评审台外壳、模拟设备帧与实验面板（仅展示）
```

## 文档导航

- 查看各项设计的验收进度：[docs/STATUS.md](docs/STATUS.md)
- 查看 3 套潘通配色与材质规范：[docs/themes-and-surfaces.md](docs/themes-and-surfaces.md)
- 查看组件清单与跨端差异：[docs/components.md](docs/components.md)
- 查看动效参数与手势交互：[docs/motion-and-gestures.md](docs/motion-and-gestures.md)
- 将部分或全部设计复用至新项目：[docs/reuse-guide.md](docs/reuse-guide.md)

评审偏好（配色 `forma-palette`、背景样式 `forma-backdrop`、深浅 `forma-theme`、减少动态 `forma-reduced`）仅保存在本地浏览器 `localStorage`。验收沉淀完成后可进一步固化为可复用技能。
