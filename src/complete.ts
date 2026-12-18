import { readCallback, type Callback } from './callback'

type Environment = {
  clear: () => void
  submit: (callback: Callback) => Promise<{ redirect_url: string }>
  message: (text: string) => void
  replace: (url: string) => void
}

export async function completeCallback(search: string, env: Environment) {
  const input = readCallback(search)
  env.clear()
  if (!input) {
    env.message('未收到有效的微信授权结果。请关闭此页，从原入口重新发起。')
    return
  }
  try {
    const { redirect_url } = await env.submit(input)
    const url = new URL(redirect_url)
    if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Invalid redirect URL')
    env.message(url.searchParams.has('error') ? '授权未完成，正在返回原页面…' : '授权完成，正在返回原页面…')
    env.replace(redirect_url)
  } catch {
    env.message('暂时无法确认授权结果。请关闭此页，从原入口重新发起。')
  }
}
