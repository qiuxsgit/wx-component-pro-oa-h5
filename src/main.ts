import { completeCallback } from './complete'
import './style.css'

const status = document.getElementById('status')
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
  message: text => { if (status) status.textContent = text },
  replace: url => window.location.replace(url),
})
