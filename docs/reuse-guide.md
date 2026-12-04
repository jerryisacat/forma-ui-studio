# 跨项目按需复用指南

本指南面向 AI Agent 与前端开发者，说明如何在其他 React + Tailwind CSS 项目中**精准摘取**本仓库的设计资产，无需引入 `src/studio/` 评审台代码。

> 复用前请先核对 `docs/STATUS.md` 中的验收状态，确认目标偏好已定稿。

---

## 前置依赖（通用）

```sh
npm install clsx tailwind-merge class-variance-authority lucide-react radix-ui
npm install @fontsource-variable/inter @fontsource-variable/manrope
```

确保目标项目已配置 Tailwind CSS v4 及 `@/*` 路径别名指向 `src/*`，并具备 `src/lib/utils.ts`（`cn` 工具）。

---

## 配方 1：整套引入设计系统（推荐新项目）

1. 复制以下目录与文件到目标项目：
   - `src/lib/utils.ts`
   - `src/components/ui/`（按需保留用到的 shadcn/ui 组件）
   - `src/design-system/`（全部令牌、样式与组合组件）
2. 在应用入口（如 `src/main.tsx`）引入字体与设计系统样式：
   ```tsx
   import "@fontsource-variable/inter"
   import "@fontsource-variable/manrope"
   import "@/design-system/index.css"
   ```
3. 通过 HTML 根节点控制主题与深浅模式：
   ```ts
   document.documentElement.dataset.palette = "blue" // "blue" | "mocha" | "iris"
   document.documentElement.classList.toggle("dark", isDark)
   ```

---

## 配方 2：只要「3 套潘通配色 + 波点渐变背景 + 胶囊毛玻璃按钮」

适合已有业务布局，只想接入视觉风格的项目：

1. 复制文件：
   - `src/design-system/tokens/base.css`
   - `src/design-system/tokens/themes.css`（如果只需要其中 1 套配色，可直接只保留对应的 `:root` / `:root.dark` 变量块）
   - `src/design-system/tokens/motion.css`
   - `src/design-system/tokens/surfaces.css`
   - `src/components/ui/button.tsx`
2. 在入口 CSS 中按顺序 `@import` 以上 4 个样式文件。
3. 使用 `<Button variant="default | secondary | outline | ghost | destructive">` 即可获得胶囊毛玻璃按钮。

---

## 配方 3：只要「iOS 毛玻璃滑动底部导航（`GlassTabBar`）」

1. 复制文件：
   - `src/design-system/patterns/glass-tab-bar.tsx`
   - `src/design-system/patterns/glass-tab-bar.css`
   - `src/design-system/patterns/glass-sparkles.tsx`
2. 从 `src/design-system/tokens/themes.css` 与 `motion.css` 复制 `--glass-*`、`--motion-tab*`、`--ease*` 变量和 `@keyframes glass-twinkle`。
3. 接入示例：
   ```tsx
   import { House, Folder, Bell, UserRound } from "lucide-react"
   import { GlassTabBar, useTabBarScroll } from "@/design-system/patterns/glass-tab-bar"

   const tabs = [
     { id: "home", title: "首页", icon: House },
     { id: "projects", title: "项目", icon: Folder },
     { id: "inbox", title: "消息", icon: Bell },
     { id: "me", title: "我的", icon: UserRound },
   ] as const

   export function MobileLayout({ active, onChange }: { active: string; onChange: (id: string) => void }) {
     const { compact, onScroll } = useTabBarScroll()
     return (
       <div className="relative h-dvh flex flex-col">
         <main className="flex-1 overflow-auto pb-24" onScroll={onScroll}>{/* 页面内容 */}</main>
         <div className="fixed inset-x-3 bottom-4 z-20">
           <GlassTabBar items={tabs} activeId={active} onSelect={onChange} compact={compact} unreadId="inbox" />
         </div>
       </div>
     )
   }
   ```

---

## 配方 4：只要「跨端自适应弹层（`PreviewDialog`）」

1. 复制 `src/design-system/patterns/preview-dialog.tsx`、`glass-sparkles.tsx`、`brand.tsx`（仅 `IconButton`）、`src/components/ui/dialog.tsx` 及 `surfaces.css` 中的 `.preview-dialog` / `.sheet-dialog` / `.glass-panel` 样式。
2. 传入 `platform="desktop"` 呈现居中磨砂对话框，传入 `platform="ios"` 呈现底部上滑磨砂 Sheet；关闭时请单独维护 `open` 布尔值，避免退出动画期间清空弹层内容导致闪烁。
