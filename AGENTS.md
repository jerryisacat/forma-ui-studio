# frontend-ui-sets

## 仓库定位

本仓库沉淀用户的前端视觉偏好与可复用前端资产（React + Vite + TypeScript + Tailwind CSS + shadcn/ui New York + Radix UI），供 AI Agent 与开发者在新建或迭代项目时快速理解规范并直接复用源码。

> **资产边界**：
> - `src/design-system/` 与 `src/components/ui/` 是**可直接复用的设计系统资产**，不依赖评审台代码。
> - `src/studio/` 是**本地浏览器评审台与示例页面**，仅用于展示、对照和验收，不应整包拷入业务项目。

## 安全与变更红线（必须严格遵守）

1. **公开仓库保密红线**：本仓库是**公开仓库**，**永远不准**在代码、文档、示例数据或提交记录中写入或上传任何需要保密的内容（包括但不限于 API Key、Token、密码、证书、真实个人隐私信息、私有域名/内网地址、未公开商业数据或内部文档）。所有演示数据必须使用虚构占位信息。
2. **全仓规则变更须额外确认**：修改本文件（`AGENTS.md`）或任何可能影响全仓约定、规范边界或验收状态的规则性文件（如 `docs/STATUS.md`、核心目录规范、工具链根配置等）前，**必须先向用户说明变更点并获得明确确认**，不得自行顺手修改。
3. **Git 操作规则**：
   - 只有用户明确要求提交时，才执行 `git commit`；只有用户明确要求推送时，才执行 `git push`；用户明确要求「commit push」时按顺序执行两步。
   - 完成修改、构建、验证或一轮对话均**不会**自动提交或推送。平时可用 `git status` / `git diff` 检查工作区。
   - 提交信息格式为 `(type)scope:description`（保留圆括号，范围紧跟右括号，半角冒号后直接写简洁具体的中文说明），例如：
     - `(docs)agents:补充公开仓库保密与规则确认要求`
     - `(feat)button:升级胶囊毛玻璃质感`

## 渐进式查阅路由（AI 优先按此路径阅读）

| 你要做什么 | 先看哪个文档 | 再读哪部分代码 |
| --- | --- | --- |
| 确认哪些规范已定稿、哪些仍在评审 | `docs/STATUS.md` | — |
| 在其他项目中按需复用代码 | `docs/reuse-guide.md` | `src/design-system/`、`src/components/ui/` |
| 查阅 3 套潘通主题、波点背景与磨砂质感 | `docs/themes-and-surfaces.md` | `src/design-system/tokens/themes.css`、`surfaces.css`、`themes.ts` |
| 查阅基础组件与特色组合组件 | `docs/components.md` | `src/components/ui/`、`src/design-system/patterns/` |
| 查阅动效参数、手势交互与降级策略 | `docs/motion-and-gestures.md` | `src/design-system/tokens/motion.ts`、`motion.css`、`patterns/glass-tab-bar.tsx` |
| 启动或修改本地评审台与示例场景 | `README.md` | `src/studio/` |

## 代码复用与文档同步

- 复用前先查阅 `docs/STATUS.md`：**已验收**项代表用户明确认可的规范，应直接遵循；**评审中**项仅作参考，需与目标项目需求对齐；**仅示例**项不要直接照搬业务逻辑。
- 采用已有组件时优先复用源码，并按 `docs/reuse-guide.md` 一并带入所需的语义变量、样式与依赖。
- 修改组件行为、主题变量、排版留白或动效参数时，必须同步更新 `docs/` 下对应文档与 `src/studio/` 演示。
