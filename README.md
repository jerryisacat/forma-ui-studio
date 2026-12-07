# Forma UI Studio

基于 React、Vite、TypeScript、Tailwind CSS 与 shadcn/ui（New York + Radix UI）沉淀的跨端设计系统资产库、AI Agent 技能包与多场景本地评审台，支持桌面 H5 与 iOS 风格并排对照预览。

> 本仓库为**公开仓库**，所有示例均采用虚构数据，不包含任何私密信息。

## 直接复制给 AI Agent 的 Prompt

在**其他前端项目**中想让 AI Agent 直接复用本仓库的审美规范与设计系统源码时，可直接复制下面这段提示词（按需替换括号内的路径或配色偏好）：

```text
请先阅读我的设计系统仓库 [forma-ui-studio](https://github.com/jerryisacat/forma-ui-studio) 中的技能文件 `.agents/skills/forma-ui-studio/SKILL.md`，再按其中的指引依次查阅 `docs/STATUS.md`、`docs/reuse-guide.md` 与对应规范文档。  
请遵循其中标记为「已验收」的设计规范，从该仓库的 `src/design-system/` 与 `src/components/ui/` 中按需复用源码（不要整包复制 `src/studio/`）：  

- 默认配色方案：静谧云蓝（blue） / 云舞摩卡（mocha） / 暮光虹彩（iris）【请按需保留 1 套或全部 3 套】  
- 默认背景样式：波点渐变（dots） / 纯白背景（solid） / 渐变背景（gradient）  
- 目标产品形态：To B（data-profile="b2b"） / To C（data-profile="b2c"）  
- 按钮统一采用胶囊毛玻璃样式（无表面斜向渐变），保留舒展的卡片与列表留白。

先列出你计划复用的文件清单与接入方案，确认后再开始改代码。
```

## 快速启动

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
```

## 评审台入口

| 左侧导航 | 说明 |
| --- | --- |
| 基础规范 | 3 套潘通语义色板（点击复制 CSS 变量）、排版字阶、4px 间距与胶囊圆角规范（默认入口） |
| 组件库 | 操作、输入、下拉选单、导航、展示、反馈（含图片加载进度）、浮层、社交模块、流程图、幻灯片、滑动卡片、搜索 12 类组件一页平铺全览，桌面端配顶部吸顶毛玻璃快速跳转栏（移动端自动吸底） |
| 交互动效 | 9 项核心过渡与手势（含消息发送纸飞机起飞、支持重播、3 倍慢速、减少动态效果切换） |
| 场景预览 | 通过左侧二级菜单切换 To B / To C / Deck / Search 场景，支持双端并排或单端（桌面 H5 / iOS）预览、6 种页面状态、3 套潘通配色、3 档背景样式与深浅模式 |
| 页面地图 | 通过左侧二级菜单切换场景，按业务旅程分组展示当前场景套件的全部页面与交互模式标签 |

## 仓库结构

```text
├── AGENTS.md                            # AI Agent 入口规则、安全红线与工作流约定
├── README.md                            # 项目总览、可复制 Prompt 与启动入口
├── .agents/skills/forma-ui-studio/
│   └── SKILL.md                         # ★ 固化后的 Forma UI Studio Agent 技能文件
├── .github/
│   └── pull_request_template.md         # PR 规范模板（变更 / 文件 / 验证 / 自检）
├── docs/                                # 结构化规范、治理与多场景文档
│   ├── STATUS.md                        # 验收状态台账（已验收 / 评审中 / 仅示例）
│   ├── governance.md                    # Worktree 开发流、提交与 PR 规范、场景准入清单
│   ├── themes-and-surfaces.md           # 3 套潘通主题、3 档背景与磨砂质感
│   ├── components.md                    # 组件规范、变体状态与跨端差异
│   ├── motion-and-gestures.md           # 动效参数表与手势规范
│   ├── reuse-guide.md                   # 按需复用配方
│   └── scenarios/                       # 多场景（To B / To C / Deck / Search）设计说明
└── src/
    ├── components/ui/                   # shadcn/ui 基础原语（兼容 shadcn CLI）
    ├── design-system/                   # ★ 可直接复用的业务中立设计系统
    │   ├── index.css                    # 样式统一入口
    │   ├── tokens/                      # 配色 / 背景 / 磨砂 / 动效令牌
    │   ├── patterns/                    # GlassTabBar / GlassCombobox / social-kit / flowchart / deck / charts / swipe-cards / LoadingImage / search-kit / PreviewDialog 等
    │   └── profiles/                    # To B / To C 密度与气质预设
    ├── lib/utils.ts                     # 通用工具（cn）
    └── studio/                          # 本地评审台（仅用于展示与验收）
        ├── StudioApp.tsx                # 评审台外壳
        ├── frames/                      # 通用模拟浏览器/iPhone 壳
        ├── lab/                         # 页面地图 / 基础规范 / 组件库 / 动效实验面板
        └── scenarios/                   # 按产品形态拆分的场景套件与注册表
            ├── registry.ts
            ├── b2b-workspace/           # To B · Forma 协作工作台（12 页）
            ├── b2c-social/              # To C · Luma 轻圈图文社区（8 页）
            ├── deck-studio/             # Deck · 幻灯片提案演示（5 页）
            └── search-hub/              # Search · 全局检索体验（3 页）
```

## 文档导航

- 固化技能（给 AI Agent）：[.agents/skills/forma-ui-studio/SKILL.md](.agents/skills/forma-ui-studio/SKILL.md)
- 验收状态台账：[docs/STATUS.md](docs/STATUS.md)
- 协作、Worktree 与 PR 治理：[docs/governance.md](docs/governance.md)
- 3 套潘通配色、背景与材质：[docs/themes-and-surfaces.md](docs/themes-and-surfaces.md)
- 组件规范与跨端差异：[docs/components.md](docs/components.md)
- 动效参数与手势交互：[docs/motion-and-gestures.md](docs/motion-and-gestures.md)
- 多场景规范索引（To B / To C / Deck / Search）：[docs/scenarios/README.md](docs/scenarios/README.md)（含 [Deck 幻灯片场景规范](docs/scenarios/deck-studio.md)、[Search 全局检索场景规范](docs/scenarios/search-hub.md)）
- 按需复用指南：[docs/reuse-guide.md](docs/reuse-guide.md)

评审偏好（场景 `forma-kit`、配色 `forma-palette`、背景样式 `forma-backdrop`、深浅 `forma-theme`、减少动态 `forma-reduced`）仅保存在本地浏览器 `localStorage`。
