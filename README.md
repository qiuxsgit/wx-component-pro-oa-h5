# WeChat Official Account · 公众号微信内网页

`wx-component-pro-oa-h5` 集中开发公众号、服务号面向微信用户的内置网页。用户从公众号菜单、图文或消息打开的自有页面都在这里开发。

| 范围 | 页面职责 |
| --- | --- |
| 微信用户网页授权 | 从业务页发起授权，回跳后展示结果或继续原操作，处理取消和失效 |
| 公众号内置网页 | 承载微信内的业务内容、表单、交互和结果页 |

运营人员使用的管理页面归 `wx-component-pro-oa-web`。公众号管理员将账号授权给服务商的流程沿用工作台和服务商现有实现。网页授权所需的微信凭据和令牌由后端处理。

统一落地页为 `/h5/oauth/callback`。页面读取并立即清除微信回跳参数，同源调用 `/oauth/wechat/complete`，只使用服务端返回的完整 HTTPS 地址跳转。失败时提示从原入口重新发起，不自动重复提交。

Node 24 和 pnpm：

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

生产入口由 `docker/nginx.conf.template` 提供；统一域名同源反代和日志约定见工作区 `docs/oa-deployment.md`。开发约定见 [CLAUDE.md](CLAUDE.md)。

## 许可证

[AGPL-3.0-only](LICENSE)
