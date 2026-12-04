# 设计验收状态台账（STATUS）

> 本文件用于明确区分**用户已验收的正式偏好**、**仍在评审微调中的设计**与**仅用于演示的示例内容**。
> 外部项目的 AI Agent 复用时，应优先遵循「已验收」条目；修改本台账状态前须获得用户明确确认。

## 状态图例

- **已验收**：用户已明确认可的视觉或交互偏好，可直接作为目标项目默认实现。
- **评审中**：已实现并可试玩，但细节仍在评审中，复用前建议结合目标项目确认。
- **仅示例**：仅服务于 Forma Studio 演示的虚构数据与设备模拟壳，不应直接拷入业务项目。

---

## 一、通用设计底座（`src/design-system/tokens/` & `profiles/`）

| 项目 | 状态 | 对应文档 / 源码 | 关键决策摘要 |
| --- | --- | --- | --- |
| 3 套潘通标准主题并存（静谧云蓝 / 云舞摩卡 / 暮光虹彩） | **已验收** | `docs/themes-and-surfaces.md`<br>`src/design-system/tokens/themes.css` | 弃用旧绿系，默认同时支持 3 套潘通方案及各自深浅模式，通过 `data-palette` + `.dark` 切换 |
| 页面背景三档切换（波点渐变 / 纯白 / 柔和渐变）与半透明磨砂层 | **已验收** | `docs/themes-and-surfaces.md`<br>`src/design-system/tokens/themes.css` | 默认波点渐变，偏好设置支持实时切换「波点 / 纯白 / 渐变」（`data-backdrop`），搭配半透明磨砂容器 |
| 舒展的排版留白与字阶节奏 | **已验收** | `docs/themes-and-surfaces.md`<br>`src/design-system/profiles/` | 拒绝为塞入单屏压缩留白与极小字号；预留 `b2b` / `b2c` 密度预设 |

## 二、通用组件与动效（`src/components/ui/` & `src/design-system/patterns/`）

| 项目 | 状态 | 对应文档 / 源码 | 关键决策摘要 |
| --- | --- | --- | --- |
| 胶囊毛玻璃按钮（无表面斜向渐变） | **已验收** | `docs/components.md`<br>`src/components/ui/button.tsx`<br>`src/design-system/tokens/surfaces.css` | 全胶囊 `9999px` 弧度与均匀高透磨砂填色，禁止表面斜向渐变层 |
| 下拉选单组件套件（Dropdown Menu / Grouped Select / `GlassCombobox`） | **评审中** | `docs/components.md`<br>`src/design-system/patterns/glass-combobox.tsx` | 胶囊毛玻璃触发器 + 磨砂浮层，支持单选/多选胶囊回显、搜索过滤与分组 |
| iOS 高透毛玻璃底栏（`GlassTabBar`） | **评审中** | `docs/motion-and-gestures.md`<br>`src/design-system/patterns/glass-tab-bar.tsx` | 点按 320ms 滑动、按住横拖跟手吸附、上滚 220ms 轻收至 94% |
| 星光反射装饰（`GlassSparkles`） | **评审中** | `docs/motion-and-gestures.md`<br>`src/design-system/patterns/glass-sparkles.tsx` | 430ms 短暂闪烁，浅色带柔和光晕；减少动态效果时自动隐藏 |
| 基础表单与自适应弹层（Checkbox 半选 / Slider / `PreviewDialog`） | **评审中** | `docs/components.md`<br>`src/components/ui/`、`src/design-system/patterns/preview-dialog.tsx` | 补齐半选横线图标、轨道对比度及关闭动画防闪烁 |

## 三、场景套件与治理资产（`src/studio/` & `.agents/`）

| 项目 | 状态 | 对应文档 / 源码 | 关键决策摘要 |
| --- | --- | --- | --- |
| 固化技能包（`forma-ui-studio` Skill）与 Worktree/PR 治理 | **已验收** | `.agents/skills/forma-ui-studio/SKILL.md`<br>`docs/governance.md`、`.github/pull_request_template.md` | 仓库固化为可发现技能；worktree 放 `.worktrees/` 按对话共享，每轮 `commit & push`，PR 由用户指令开启并默认 Squash and Merge |
| To B 协作工作台场景套件（`b2b-workspace`） | **仅示例** | `docs/scenarios/b2b-workspace.md`<br>`src/studio/scenarios/b2b-workspace/` | 12 个虚构 To B 页面与 iOS 2+1 便当盒指标卡演示，用于跨端对照与评审 |
| To C 图文轻社区场景套件（`b2c-social` · Luma 轻圈） | **仅示例** | `docs/scenarios/b2c-social.md`<br>`src/studio/scenarios/b2c-social/` | 8 个虚构 To C 社交页面（信息流/详情评论/发现/发布/通知/私信/主页/偏好），演示 `data-profile="b2c"` 跨端适配 |
