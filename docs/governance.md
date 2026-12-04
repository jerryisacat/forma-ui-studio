# 仓库协作与开发治理规范（Governance）

本规范约定本仓库（公开仓库）的分支与 Worktree 开发流、提交与 PR 规范、以及多场景（To B / To C 等）扩展准入标准。修改本文件前须先向用户说明并获确认。

---

## 1. Worktree 与分支开发流

1. **禁止直接在 `main` 上开发或直推 `main`**（除非用户明确特批）。
2. **从 `origin/main` 检出独立 Worktree**：
   - 存放位置：推荐放在仓库内 `.worktrees/<short-slug>`（已加入 `.gitignore`，也可由 Agent 按习惯存放，但用户偏好仓库内 `.worktrees/`）。
   - 分支命名：`<type>/<short-slug>`，例如 `feat/c-end-feed`、`fix/combobox-a11y`、`docs/scenario-guide`。
   - 示例命令：
     ```sh
     git fetch origin main
     git worktree add -b feat/<short-slug> .worktrees/<short-slug> origin/main
     ```
3. **按对话共享 Worktree**：
   - 同一次连续对话中的多轮迭代**共享同一个 worktree 与特性分支**，不要每轮对话都新开一个 worktree，除非用户明确要求另起新分支。
4. **每轮开发完成后自动 `commit & push`（仅推送当前特性分支）**：
   - 完成实现与验证后，先做公开仓库保密自检，再按提交规范执行 `git commit` 与 `git push -u origin <branch>`。
   - 提交信息格式：`(type)scope:description`（保留圆括号，范围紧跟右括号，半角冒号后直接写简洁具体的中文说明），例如：
     - `(feat)dropdown:新增可搜索胶囊毛玻璃下拉选单`
     - `(fix)settings:修复移动端主题配色行挤字换行`
     - `(docs)governance:补充 worktree 与 PR 规范`
5. **开启 PR 与合并**：
   - 开发轮次完成后，**由用户明确指定**再开启 PR（不要未经指令自行建 PR）。
   - 合入 `main` 时**默认采用 Squash and Merge**，确保主干历史线性清晰。
   - PR 合并后及时清理对应 worktree 与已合并分支（`git worktree remove .worktrees/<short-slug>`）。

---

## 2. PR 规范

仓库已配置 [.github/pull_request_template.md](../.github/pull_request_template.md)，所有 PR 必须包含以下要素：

1. **PR 标题**：遵循 `(type)scope:简洁具体的中文说明`（Squash and Merge 后将直接作为 `main` 的最终提交说明）。
2. **PR 正文三项必填**：
   - **增加了什么 / 变更摘要**：说明新增的能力、设计调整或规则变更及原因。
   - **主要修改了哪些文件**：按模块/路径列出关键变更文件与职责。
   - **做了哪些验证**：列出构建/类型检查、浏览器多主题与多视口回归验证情况。
3. **合并前自检**：
   - 确认无任何私密或敏感信息（公开仓库红线）。
   - 涉及组件、主题、动效或场景调整时，已同步更新 `docs/` 对应文档。
   - 涉及全仓规则文件改动时，已提前获得用户确认。
   - 合并策略选择 **Squash and Merge**。

---

## 3. 多场景（To B / To C）扩展治理规范

本仓库设计系统底座（`src/design-system/` + `src/components/ui/`）保持业务中立，具体业务示例按场景套件挂载在 `src/studio/scenarios/`：

1. **新增一个场景套件的标准步骤**：
   - 在 `src/studio/scenarios/<category>-<name>/` 下自包含创建 `manifest.ts`、`fixtures.ts`（全部使用虚构数据）、页面组件与专属样式。
   - 在 `src/studio/scenarios/registry.ts` 中注册该套件（标明 `category: "To B" | "To C"` 与 `profile: "b2b" | "b2c"`）。
   - 若该场景需要新的通用组件或通用样式变量，先沉淀至 `src/design-system/` 或 `src/components/ui/`，严禁 `design-system/` 反向依赖 `studio/`。
   - 在 `docs/scenarios/<category>-<name>.md` 补写场景设计说明，并在 `docs/scenarios/README.md` 索引表登记。
   - 如需更新 `docs/STATUS.md` 中的验收台账，先向用户说明并确认后再写入。
