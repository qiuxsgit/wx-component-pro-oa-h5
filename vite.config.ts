import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { defineConfig } from 'vite'
import { WeChatUpgrade } from './src/WeChatUpgrade'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'wechat-upgrade-first-paint',
      transformIndexHtml(html) {
        // 旧版微信可能无法加载模块脚本，首屏仍须显示升级提示。
        return html.replace('<!--upgrade-->', () => renderToString(createElement(WeChatUpgrade)))
      },
    },
  ],
  build: {
    rollupOptions: {
      input: ['h5/oauth/callback/index.html', 'h5/wechat-upgrade/index.html']
        .map(path => resolve(import.meta.dirname, path)),
    },
  },
})
