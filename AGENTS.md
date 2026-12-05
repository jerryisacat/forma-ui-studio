# forma-ui-studio (`frontend-ui-sets`)

> **AI Agent 必读提示**：开始任何任务前，请先阅读本仓库固化的技能文件 [`.agents/skills/forma-ui-studio/SKILL.md`](.agents/skills/forma-ui-studio/SKILL.md)，快速掌握已验收审美基线、复用流程与仓库纪律。

## 仓库定位与资产边界

本仓库的核心定位是一个**可复用的跨端设计系统与组件库**（React + Vite + TypeScript + Tailwind CSS + shadcn/ui New York + Radix UI），用于沉淀用户的前端视觉偏好、通用原子/组合组件资产，并通过多场景（To B / To C / Deck 幻灯片等）本地评审台完成对照与验收。

- **`src/design-system/` 与 `src/components/ui/`**：可直接复用的设计系统与组件库核心资产，保持业务中立，不依赖评审台代码。
- **`src/studio/`**：本地浏览器评审台与按产品形态拆分的场景套件（`src/studio/scenarios/`），仅用于展示、对照与验收，不应整包拷入业务项目；评审台本身也须严格复用同一套组件与容器规范，保持组件库内外风格一致。

## 核心开发原则：组件库优先（Component-First）

- **优先从组件层与 Token 层解决根因**：收到任何样式、排版、交互或体验修改诉求时，必须先判断问题是否属于组件能力、布局原语、主题 Token 或通用模式缺陷——优先抽象、升级或修复 `src/design-system/` 与 `src/components/ui/` 中的共享资产，让所有复用该组件的页面与场景自动受益。
- **禁止“让改哪儿就只改哪儿”的单点补丁**：不得只针对用户点名的某一处页面 DOM 写一次性覆盖样式或硬编码特例，避免组件库内部出现风格割裂，或同类问题在其他页面与业务复用时反复复发。

## 安全与变更红线（必须严格遵守）

1. **公开仓库保密红线**：本仓库是**公开仓库**，**永远不准**在代码、文档、示例数据或提交记录中写入或上传任何需要保密的内容（包括但不限于 API Key、Token、密码、证书、真实个人隐私信息、私有域名/内网地址、未公开商业数据或内部文档）。所有演示数据必须使用虚构占位信息。
2. **全仓规则变更须额外确认**：修改本文件（`AGENTS.md`）或任何可能影响全仓约定、规范边界、验收状态或协作流程的文件（如 `.agents/skills/forma-ui-studio/SKILL.md`、`docs/STATUS.md`、`docs/governance.md`、`.github/pull_request_template.md`、根目录工具链配置等）前，**必须先向用户说明变更点并获得明确确认**，不得自行顺手修改。
3. **Worktree、Commit、Push 与 PR 规则**（完整细则见 `docs/governance.md`）：
   - **先检出 Worktree 再开发**：所有开发任务必须先基于最新 `origin/main` 检出独立的 `git worktree` 与特性分支（默认存放在仓库内 `.worktrees/<short-slug>`，分支名 `<type>/<short-slug>`），**严禁直接在 `main` 上开发或直推 `main`**（用户明确特批除外）。
   - **按对话共享 Worktree**：同一段对话内的多轮迭代共享同一个 worktree 与分支，**不要每轮对话都新开一个 worktree**，除非用户明确要求另起新分支。
   - **每轮完成后执行 `commit & push`**：每轮开发完成并通过构建/验证与保密自检后，执行提交并 `git push` 到当前特性分支。提交信息格式为 `(type)scope:description`（保留圆括号，范围紧跟右括号，半角冒号后写简洁具体的中文说明），例如 `(feat)button:升级胶囊毛玻璃质感`。
   - **用户指定开启 PR，默认 Squash and Merge**：开发轮次结束后，由用户明确指令再开启 PR；PR 标题沿用提交规范，正文必须写清 **① 增加了什么 / 变更摘要、② 主要修改了哪些文件、③ 做了哪些验证**（遵守 `.github/pull_request_template.md`），合并方式默认使用 **Squash and Merge**。
4. **每轮修改完成后必须同步更新对应文档**：每轮代码或结构修改完成后、执行 `commit & push` 之前，**必须**同步检查并更新受影响的对应文档（如 `docs/themes-and-surfaces.md`、`docs/components.md`、`docs/motion-and-gestures.md`、`docs/scenarios/`、`README.md` 等），保证文档与最新实现严格一致，不得只改代码不改文档。
5. **每次 PR 前必须核对 `README.md`**：在开启 Pull Request 之前，**必须**逐项核对根目录 `README.md`（评审台入口表、仓库目录结构、可复用资产清单、场景列表与文档导航）是否已同步更新至最新状态，确认无遗漏或过时描述后再创建 PR。

## 渐进式查阅路由（AI 优先按此路径阅读）

| 你要做什么 | 先看哪个文档 | 再读哪部分代码 |
| --- | --- | --- |
| 快速上手本仓库偏好与复用步骤 | `.agents/skills/forma-ui-studio/SKILL.md` | — |
| 确认哪些规范已定稿、哪些仍在评审 | `docs/STATUS.md` | — |
| 查阅 Worktree、提交、PR 与多场景扩展规范 | `docs/governance.md`、`.github/pull_request_template.md` | — |
| 在其他项目中按需复用代码 | `docs/reuse-guide.md` | `src/design-system/`、`src/components/ui/` |
| 查阅 3 套潘通主题、3 档背景与磨砂质感 | `docs/themes-and-surfaces.md` | `src/design-system/tokens/themes.css`、`surfaces.css`、`themes.ts` |
| 查阅基础组件与特色组合组件 | `docs/components.md` | `src/components/ui/`、`src/design-system/patterns/` |
| 查阅动效参数、手势交互与降级策略 | `docs/motion-and-gestures.md` | `src/design-system/tokens/motion.ts`、`motion.css`、`patterns/glass-tab-bar.tsx` |
| 查阅或新增 To B / To C / Deck 场景套件 | `docs/scenarios/README.md`、`docs/scenarios/deck-studio.md` | `src/studio/scenarios/`、`src/design-system/profiles/` |

## 代码复用与文档同步

- 复用前先查阅 `docs/STATUS.md`：**已验收**项应直接遵循；**评审中**项仅作参考；**仅示例**项不要照搬业务逻辑。
- 修改组件行为、主题变量、背景样式、排版留白、动效参数或场景套件时，必须同步更新 `docs/` 对应文档与 `src/studio/` 演示。
