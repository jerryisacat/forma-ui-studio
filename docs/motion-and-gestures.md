# 交互动效与手势规范

- **唯一参数数据源**：`src/design-system/tokens/motion.ts`
- **样式与降级实现**：`src/design-system/tokens/motion.css`、`src/design-system/patterns/glass-tab-bar.css`
- **手势逻辑**：`src/design-system/patterns/glass-tab-bar.tsx`

---

## 1. 动效参数总表

| 动效 | CSS 变量 | 触发条件 | 时长 | 缓动曲线 | 减少动态效果表现 |
| --- | --- | --- | --- | --- | --- |
| iOS 毛玻璃导航吸附 | `--motion-tab` | 点按切换标签或横拖松手吸附 | `320 ms` | `cubic-bezier(.16,1,.3,1)` | `1 ms` 即时到位，隐藏星光 |
| iOS 导航滚动缩放 | `--motion-tab-resize` | 滚动区向上滚超过 10px 缩至 `0.94`，反向滚/回顶/切页恢复 `1` | `220 ms` | `cubic-bezier(.16,1,.3,1)` | `0 ms` 即时切换 |
| 按钮按压 | `--motion-press` | 指针按下 `:active`（收缩至 `0.965` 并提亮 `1.08`） | `120 ms` | `cubic-bezier(.2,.7,.3,1)` | `1 ms` |
| 内容切换 | `--motion-fade` | 页面或引导步骤切换（轻淡入 + 柔焦变清晰） | `180 ms` | `cubic-bezier(.2,.7,.3,1)` | `1 ms` |
| 桌面对话框 | `--motion-dialog` | 居中磨砂面板打开（微缩放 + 上移 + 星光） | `220 ms` | `cubic-bezier(.2,.7,.3,1)` | `1 ms`，隐藏星光 |
| iOS 底部面板 | `--motion-sheet` | 底部磨砂 Sheet 上滑进入（`translateY(100%) → 0`） | `280 ms` | `cubic-bezier(.16,1,.3,1)` | `1 ms`，隐藏星光 |
| 轻提示 Toast | `--motion-toast` | 操作完成反馈从底边轻入并闪过星光 | `220 ms` | `cubic-bezier(.2,.7,.3,1)` | `1 ms`，隐藏星光 |
| 消息发送 | `--motion-send` | 点击发送或快捷短语时纸飞机 45° 起飞复位（`send-fly`）+ 星光 + 新气泡底部轻弹入场（`bubble-pop`） | `360 ms` | `cubic-bezier(.16,1,.3,1)` | `1 ms`，隐藏星光 |
| 进度变化 | `--motion-progress` | 任务勾选或目标值变化时连续过渡 | `420 ms` | `cubic-bezier(.16,1,.3,1)` | `1 ms` |
| 星光反射 | `--motion-starlight` | 导航切换、弹层或轻提示出现时短暂闪烁 | `430 ms` | `cubic-bezier(.16,1,.3,1)` | 彻底隐藏（`display: none`） |

## 2. `GlassTabBar` 手势与交互规则

1. **点按切换**：按下非当前标签时透镜不提前瞬移；松手触发 `onClick` 后沿 `320ms` 缓动平滑滑向目标标签并触发一次星光闪烁。
2. **按住横拖跟手**：水平位移超过 `6px` 进入拖拽态（`data-gesture="dragging"`），临时关闭位移 `transition` 让磨砂透镜紧跟指针，并轻微放大（`scale: 1.055 1.045`）与提亮。
3. **松手吸附**：抬手时按最近整数槽位吸附并回调 `onSelect`，同时屏蔽指针捕获产生的多余点击事件。
4. **滚动避让（`useTabBarScroll`）**：监听内容容器 `onScroll`，对 iOS 橡皮筋回弹做边界钳位（clamp），向下浏览累计超过 `10px` 时底栏以底边居中为锚点缩至 `94%`，反向滚动或回到顶部即恢复 `100%`。
5. **键盘可访问性**：每个标签为原生 `<button type="button">`，支持 `Tab` 聚焦、`Enter/Space` 激活和 `aria-current="page"` 语义。

## 3. 减少动态效果（Reduced Motion）

同时响应两种触发方式：
- 系统偏好：`@media (prefers-reduced-motion: reduce)`
- 手动开关：`document.documentElement.dataset.motion = "reduced"`

生效时所有过渡变量压缩至 `0–1ms`，停止加载旋转与骨架闪烁动画，并隐藏 `.glass-sparkles`。
