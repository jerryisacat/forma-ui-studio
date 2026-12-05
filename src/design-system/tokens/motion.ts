export const motions = [
  { id: "tab", name: "iOS 毛玻璃导航", duration: 320, easing: "cubic-bezier(.16,1,.3,1)", description: "点按滑动，按住横拖时跟手，松开后吸附并闪过一点星光。" },
  { id: "tab-scroll", name: "iOS 导航滚动缩放", duration: 220, easing: "cubic-bezier(.16,1,.3,1)", description: "内容向上滚时底栏轻收 6%，反向滚动时恢复。试着滚动示例内容。" },
  { id: "press", name: "按钮按压", duration: 120, easing: "cubic-bezier(.2,.7,.3,1)", description: "按下时轻微收缩，表面短暂提亮。" },
  { id: "fade", name: "内容切换", duration: 180, easing: "cubic-bezier(.2,.7,.3,1)", description: "新内容轻微淡入，从柔焦过渡到清晰。" },
  { id: "dialog", name: "桌面对话框", duration: 220, easing: "cubic-bezier(.2,.7,.3,1)", description: "磨砂面板轻微缩放进入，边缘掠过星光。" },
  { id: "sheet", name: "iOS 底部面板", duration: 280, easing: "cubic-bezier(.16,1,.3,1)", description: "磨砂面板从底部进入，边缘掠过星光。" },
  { id: "toast", name: "轻提示", duration: 220, easing: "cubic-bezier(.2,.7,.3,1)", description: "结果提示从边缘轻入，玻璃表面一闪即止。" },
  { id: "send", name: "消息发送", duration: 360, easing: "cubic-bezier(.16,1,.3,1)", description: "点击发送后纸飞机沿 45° 轻盈起飞并闪过星光，新气泡从底部弹入。" },
  { id: "progress", name: "进度变化", duration: 420, easing: "cubic-bezier(.16,1,.3,1)", description: "在目标值变化时，进度条从当前值连续更新。" },
] as const

export type MotionSpec = (typeof motions)[number]
