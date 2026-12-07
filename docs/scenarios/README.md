# 多场景设计规范索引（Scenarios）

本目录记录不同产品形态（To B / To C 等）在复用同一套 `src/design-system/` 底座时的信息架构、视觉密度与交互偏好差异，供 AI Agent 按目标项目类型按需读取。

---

## 已注册场景套件

| 套件 ID | 产品形态 | 密度预设 | 名称 | 源码目录 | 详细说明 |
| --- | --- | --- | --- | --- | --- |
| `b2b-workspace` | To B | `data-profile="b2b"` | Forma 协作工作台 | `src/studio/scenarios/b2b-workspace/` | [b2b-workspace.md](./b2b-workspace.md) |
| `b2c-social` | To C | `data-profile="b2c"` | Luma 轻圈（图文轻社区） | `src/studio/scenarios/b2c-social/` | [b2c-social.md](./b2c-social.md) |
| `deck-studio` | 演示 | `data-profile="b2b"` | Deck 幻灯片提案（5 页） | `src/studio/scenarios/deck-studio/` | [deck-studio.md](./deck-studio.md) |
| `search-hub` | 通用 | `data-profile="b2b"` | Search 全局检索（3 页） | `src/studio/scenarios/search-hub/` | [search-hub.md](./search-hub.md) |

> 后续新增更多场景（如轻电商、内容阅读、消费工具或 AI 对话应用）时，按 `docs/governance.md` 在 `src/studio/scenarios/` 新建套件目录并在此表登记。

## 评审台导航与工具栏分层规范

- **场景切换统一归属左侧导航栏**：所有已注册的场景套件（`To B · Forma`、`To C · Luma 轻圈`、`Deck · 幻灯片` 等）统一作为左侧导航栏「场景预览」与「页面地图」各自的二级子导航项呈现，点击直接进入对应场景的预览或页面地图，顶栏面包屑同步显示当前场景名称。
- **主内容区顶部工具栏保持精简**：场景预览区顶部的 `.preview-toolbar` 仅承载当前场景内部的「页面」下拉选择、「状态」下拉选择与右侧「双端 / 桌面 / iOS」设备视图切换；页面地图顶部的 `.map-toolbar` 仅展示当前场景摘要与「进入场景预览」快捷入口，严禁在主内容区重复塞入横向多场景切换胶囊。

---

## To B vs To C 设计差异速查（共享同一套设计底座）

所有场景共享 **3 套潘通色卡**、**3 档背景（波点 / 纯白 / 渐变）**、**胶囊毛玻璃按钮** 与 **动效曲线**，仅在密度预设（`src/design-system/profiles/`）与页面组织方式上区分：

| 维度 | To B（`data-profile="b2b"`） | To C（`data-profile="b2c"`） |
| --- | --- | --- |
| 核心诉求 | 清晰的信息层级、筛选/批量操作效率、多状态反馈 | 沉浸式视觉氛围、低认知负担、高频情绪化微交互 |
| 卡片圆角与留白 | 卡片 `14–16px`、内边距 `16–18px`、行高 `>= 54px` | 卡片 `18–20px`、更宽松的图文留白与柔和边框 |
| 桌面端导航 | 顶部双行工作区导航 + 快捷搜索与消息入口 | 左侧精简导航 + 宽幅主内容流（热议与推荐穿插进信息流，私信采用双栏） |
| 移动端导航 | 4 槽 `GlassTabBar`（首页 / 项目 / 消息 / 我的），二级页显示返回键 | 4 槽 `GlassTabBar`（首页 / 发现 / 私信 / 我的）+ 顶栏通知与 `+` 发布胶囊 |
| 典型高频组件 | 指标卡、趋势图、批量 Checkbox 列表、分组 Select / Combobox、筛选弹窗 | 图文信息流卡片、多图画廊、双列探索流、气泡私信、轻点赞/收藏反馈 |
