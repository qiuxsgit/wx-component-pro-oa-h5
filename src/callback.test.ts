import { describe, expect, it } from 'vitest'
import { readCallback } from './callback'

describe('读取微信回跳参数', () => {
  it('保留本次微信码与可选 AppID', () => {
    expect(readCallback('?state=attempt_1&code=wx_code&appid=wx_example')).toEqual({ state: 'attempt_1', code: 'wx_code', appid: 'wx_example' })
  })

  it('微信拒绝时可以只返回 state', () => {
    expect(readCallback('?state=attempt_2')).toEqual({ state: 'attempt_2' })
    expect(readCallback('?state=attempt_2&code=authdeny')).toEqual({ state: 'attempt_2' })
  })

  it.each(['?code=x', '?state=', '?state=one&state=two', '?state=x&code=a&code=b', '?state=x&appid=a&appid=b', '?state=x&code='])('拒绝不完整或重复的回跳 %s', query => {
    expect(readCallback(query)).toBeNull()
  })
})
