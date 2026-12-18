import { describe, expect, it } from 'vitest'
import { completeCallback } from './complete'

describe('完成公众号网页授权', () => {
  it('先清理地址栏，只提交一次，再使用服务端给出的地址', async () => {
    const calls: string[] = []
    await completeCallback('?state=attempt&code=wxcode', {
      clear: () => calls.push('clear'),
      submit: async callback => {
        calls.push(`submit:${callback.code}`)
        return { redirect_url: 'https://business.example/callback?code=business&state=original' }
      },
      message: () => calls.push('message'),
      replace: url => calls.push(`go:${url}`),
    })
    expect(calls).toEqual(['clear', 'submit:wxcode', 'message', 'go:https://business.example/callback?code=business&state=original'])
  })

  it.each(['?state=one&state=two', ''])('无效回跳不请求后端 %s', async search => {
    await completeCallback(search, {
      clear: () => undefined,
      submit: async () => { throw new Error('should not submit') },
      message: text => expect(text).toContain('从原入口'),
      replace: () => { throw new Error('should not redirect') },
    })
  })
})
