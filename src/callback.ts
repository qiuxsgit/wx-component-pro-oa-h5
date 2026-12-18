export type Callback = { state: string; code?: string; appid?: string }

export function readCallback(search: string): Callback | null {
  const params = new URLSearchParams(search)
  if (['state', 'code', 'appid'].some(key => params.getAll(key).length > 1)) return null
  const state = params.get('state')
  const code = params.get('code')
  const appid = params.get('appid')
  if (!state || state.length > 128 || code === '' || appid === '') return null
  return { state, ...(code && code !== 'authdeny' ? { code } : {}), ...(appid ? { appid } : {}) }
}
