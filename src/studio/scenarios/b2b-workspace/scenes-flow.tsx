import { useId, useState } from "react"
import { CreditCard, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { IconButton, Mark, SuccessIcon } from "@/design-system/patterns/brand"
import { OrbitArtwork } from "@/design-system/patterns/orbit-artwork"
import { PageHead, type WorkspaceContentProps } from "./types"

const onboarding = [
  { title: "把工作变得清晰。", text: "在同一个空间规划项目、跟进进度、记录反馈。" },
  { title: "让团队保持同步。", text: "在消息中心查阅更新和提及，随时找到相关讨论。" },
  { title: "从你的第一个项目开始。", text: "写下目标、分配任务，并在首页查看进展。" },
]

export function Welcome({ navigate }: WorkspaceContentProps) {
  const [step, setStep] = useState(0)
  return <div className="welcome-screen"><div className="welcome-art"><OrbitArtwork /><Mark /></div><div className="welcome-copy" key={step}><h2>{onboarding[step].title}</h2><p>{onboarding[step].text}</p></div>
    <div className="step-controls" aria-label="引导步骤">{onboarding.map((_, index) => <button key={index} aria-label={`第 ${index + 1} 步`} aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)} />)}</div>
    <div className="welcome-actions"><Button variant="outline" onClick={() => navigate("login")}>跳过</Button><Button onClick={() => step < 2 ? setStep(step + 1) : navigate("login")}>{step < 2 ? "下一步" : "开始使用"}</Button></div>
  </div>
}

export function Login({ navigate, showOverlay, closeOverlay, notify }: WorkspaceContentProps) {
  const id = useId()
  const [showPassword, setShowPassword] = useState(false)
  return <div className="auth-screen">
    <Mark /><PageHead title="登录 Forma" note="登录后查看你的工作空间。" />
    <form className="app-form" onSubmit={(event) => { event.preventDefault(); navigate("overview"); notify("已进入演示工作空间") }}>
      <div className="field"><Label htmlFor={id + "-email"}>邮箱</Label><Input type="email" id={id + "-email"} required placeholder="you@example.com" autoComplete="username" /></div>
      <div className="field"><Label htmlFor={id + "-password"}>密码</Label><div className="password-field"><Input id={id + "-password"} required minLength={6} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="至少 6 位" /><IconButton label={showPassword ? "隐藏密码" : "显示密码"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</IconButton></div></div>
      <Button type="submit">登录</Button>
      <Button type="button" variant="ghost" onClick={() => showOverlay({ title: "重置密码", description: "输入邮箱以预览密码恢复流程。", content: <form className="reset-form" onSubmit={(event) => { event.preventDefault(); closeOverlay(); notify("已模拟寄出重置链接") }}><Input required type="email" aria-label="恢复邮箱" placeholder="you@example.com" /><Button type="submit">发送重置链接</Button></form> })}>忘记密码？</Button>
    </form>
  </div>
}

export function Checkout({ annual, setAnnual, navigate, showOverlay, closeOverlay }: WorkspaceContentProps) {
  const id = useId()
  const price = annual ? "490" : "49"
  return <>
    <PageHead title="确认订阅" note="Forma Pro · 单人席位" />
    <RadioGroup className="app-list plan-list" value={annual ? "annual" : "monthly"} onValueChange={(value) => setAnnual(value === "annual")}>
      <label className="setting-row" htmlFor={id + "-monthly"}><RadioGroupItem id={id + "-monthly"} value="monthly" /><span>按月计费</span><strong>¥49 / 月</strong></label>
      <label className="setting-row" htmlFor={id + "-annual"}><RadioGroupItem id={id + "-annual"} value="annual" /><span>按年计费</span><strong>¥490 / 年</strong></label>
    </RadioGroup>
    <div className="order-total"><span>应付金额</span><strong>¥{price}</strong></div>
    <Button onClick={() => showOverlay({ title: "确认模拟支付？", description: `本次演示金额为 ¥${price}，不会产生扣款。`, content: <div className="dialog-actions"><Button variant="outline" onClick={closeOverlay}>取消</Button><Button onClick={() => navigate("result")}>确认支付</Button></div> })}><CreditCard size={16} />确认订单</Button>
  </>
}

export function Result({ navigate, annual }: WorkspaceContentProps) {
  return <div className="result-screen"><SuccessIcon /><h2>订阅确认成功</h2><p>¥{annual ? "490" : "49"} · Forma Pro 订阅演示</p><Button onClick={() => navigate("overview")}>返回工作台</Button></div>
}
