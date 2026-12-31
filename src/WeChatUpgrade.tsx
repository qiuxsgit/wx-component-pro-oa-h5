export function WeChatUpgrade() {
  return (
    <main className="upgrade">
      <svg aria-hidden="true" width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="40" fill="#07c160" />
        <path d="M24 38 40 22 56 38M40 23V57" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h1>您的微信版本过低</h1>
      <p>无法使用小程序，请升级微信版本。</p>
    </main>
  )
}
