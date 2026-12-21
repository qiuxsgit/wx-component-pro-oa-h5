# WeChat Official Account · 公众号微信内网页

`wx-component-pro-oa-h5` 是微信内置浏览器中的公众号网页授权落地页。运营页面由 [公众号工作台](https://gitee.com/qiuxsgit/wx-component-pro-oa-web) 提供，授权状态校验、微信换码和业务回跳由 [公众号服务](https://gitee.com/qiuxsgit/wx-component-pro-oa-server) 协调。

## 目录结构

| 入口 | 职责 |
| --- | --- |
| [h5/oauth/callback/index.html](h5/oauth/callback/index.html) | Vite 构建入口，显示授权进度和错误提示 |
| [src/main.ts](src/main.ts) | 清理浏览器地址、提交授权结果并跳转 |
| [src/callback.ts](src/callback.ts) 与 [src/complete.ts](src/complete.ts) | 解析回跳参数，处理取消、失败和 HTTPS 跳转 |
| [docker/nginx.conf.template](docker/nginx.conf.template) | 提供落地页和静态资源，关闭回跳访问日志 |

## 授权流程

统一落地页为 `/h5/oauth/callback`。页面读取并立即清除微信回跳参数，同源调用 `/oauth/wechat/complete`，只使用服务端返回的完整 HTTPS 地址跳转。失败时提示从原入口重新发起，不自动重复提交。

授权域的反向代理将落地页和 `/assets/` 交给 H5，将 `/oauth/wechat/complete` 交给公众号服务。详见工作区的[部署说明](https://gitee.com/qiuxsgit/wx-component-pro-workspace/blob/develop/docs/oa-deployment.md)。

## 本地开发

使用 Node 24 和 pnpm。

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

开发服务器仅提供页面，联调需要配置同源接口。开发约定见 [CLAUDE.md](CLAUDE.md)。

## 许可证

[AGPL-3.0-only](LICENSE)
