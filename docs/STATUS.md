# 设计验收状态台账（STATUS）

> 本文件用于明确区分**用户已验收的正式偏好**、**仍在评审微调中的设计**与**仅用于演示的示例内容**。
> 外部项目的 AI Agent 复用时，应优先遵循「已验收」条目；修改本台账状态前须获得用户确认。

## 状态图例

- **已验收**：用户已明确认可的视觉或交互偏好，可直接作为目标项目默认实现。
- **评审中**：已实现并可试玩，但细节仍在评审中，复用前建议结合目标项目确认。
- **仅示例**：仅服务于 Forma Studio 演示的虚构数据与设备模拟壳，不应直接拷入业务项目。

---

## 验收清单

| 类别 | 项目 | 状态 | 对应文档 / 源码 | 关键决策摘要 |
| --- | --- | --- | --- | --- |
| 配色系统 | 3 套潘通标准主题并存（静谧云蓝 / 云舞摩卡 / 暮光虹彩） | **已验收** | `docs/themes-and-surfaces.md`<br>`src/design-system/tokens/themes.css` | 弃用旧绿系，默认同时支持 3 套潘通方案及各自深浅模式，通过 `data-palette` + `.dark` 切换 |
| 背景与表面 | 全页柔和渐变 + 细波点 + 半透明磨砂容器 | **已验收** | `docs/themes-and-surfaces.md`<br>`src/design-system/tokens/themes.css` | 整页画布带柔和多色径向渐变与细波点，卡片/侧栏/顶栏采用半透明磨砂层 |
| 按钮样式 | 胶囊毛玻璃按钮（无表面斜向渐变） | **已验收** | `docs/components.md`<br>`src/components/ui/button.tsx`<br>`src/design-system/tokens/surfaces.css` | 按钮与底部导航统一采用 `9999px` 胶囊弧度与均匀高透磨砂底色，禁止表面斜向渐变遮罩 |
| 排版与留白 | 舒展的卡片内边距、行高与 iOS 2+1 便当盒指标卡 | **已验收** | `docs/components.md`<br>`src/studio/frames/frames.css` | 拒绝为塞入单屏而压缩内边距与字号；卡片留白充足、列表采用圆角悬停胶囊、iOS 指标卡用 2+1 网格 |
| 导航与手势 | iOS 高透毛玻璃底栏（横拖吸附 + 滚动 94% 缩放） | **评审中** | `docs/motion-and-gestures.md`<br>`src/design-system/patterns/glass-tab-bar.tsx` | 点按 320ms 滑动、按住横拖跟手吸附、上滚 220ms 轻收至 94% |
| 星光反射 | 切换与浮层星光装饰（`GlassSparkles`） | **评审中** | `docs/motion-and-gestures.md`<br>`src/design-system/patterns/glass-sparkles.tsx` | 430ms 短暂闪烁，浅色带柔和光晕；减少动态效果时隐藏 |
| 基础组件 | Checkbox 半选态、Slider 轨道、自适应 Dialog / Sheet | **评审中** | `docs/components.md`<br>`src/components/ui/`、`src/design-system/patterns/preview-dialog.tsx` | 已补齐 Checkbox 半选横线图标、轨道对比度及关闭动画防闪烁 |
| 跨端筛选与状态 | 项目列表双端筛选一致化、按场景定制异常状态 | **评审中** | `src/studio/frames/scenes-core.tsx` | iOS 列表「规划中」筛选仍位于排序弹窗中，后续可评估横向滚动胶囊 |
| 评审台外壳 | Studio 侧栏/顶栏、模拟浏览器/iPhone 壳与 12 个虚构场景 | **仅示例** | `src/studio/` | 仅用于本地评审与演示，业务项目按需摘取布局而非整包复制 |
