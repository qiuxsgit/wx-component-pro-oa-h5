import { createRoot, hydrateRoot } from 'react-dom/client'
import { completeCallback } from './complete'
import { WeChatUpgrade } from './WeChatUpgrade'
import './style.css'

const upgrade = document.getElementById('wechat-upgrade')
if (upgrade) hydrateRoot(upgrade, <WeChatUpgrade />)

const callbackRoot = document.getElementById('oauth-callback')
if (callbackRoot) {
  const root = createRoot(callbackRoot)
  function message(text: string) {
    root.render(
      <main>
        <h1>公众号网页授权</h1>
        <p role="status">{text}</p>
      </main>,
    )
  }
  message('正在确认授权…')
  // 授权只启动一次，组件重渲染不会重复换码。
  void completeCallback(window.location.search, {
    clear: () => window.history.replaceState(null, '', window.location.pathname),
    submit: async callback => {
      const response = await fetch('/oauth/wechat/complete', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin', redirect: 'error', cache: 'no-store',
        body: JSON.stringify(callback),
      })
      if (!response.ok) throw new Error('Authorization not completed')
      return await response.json() as { redirect_url: string }
    },
    message,
    replace: url => window.location.replace(url),
  })
}
