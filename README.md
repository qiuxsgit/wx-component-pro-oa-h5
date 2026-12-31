# WeChat Official Account · 公众号微信内网页

`wx-component-pro-oa-h5` 用 React 管理微信内置浏览器中的用户页面。运营页面由 [公众号工作台](https://gitee.com/qiuxsgit/wx-component-pro-oa-web) 提供，授权状态校验、微信换码和业务回跳由 [公众号服务](https://gitee.com/qiuxsgit/wx-component-pro-oa-server) 协调。

## 目录结构

| 入口 | 职责 |
| --- | --- |
| [h5/oauth/callback/index.html](h5/oauth/callback/index.html) | Vite 构建入口，显示授权进度和错误提示 |
| [h5/wechat-upgrade/index.html](h5/wechat-upgrade/index.html) 与 [src/WeChatUpgrade.tsx](src/WeChatUpgrade.tsx) | 小程序备用网页，由 Vite 预渲染 React 组件，旧版微信无法加载脚本时也能看到提示 |
| [src/main.tsx](src/main.tsx) | React 共用入口，只有授权页清理地址、提交授权结果并跳转 |
| [src/callback.ts](src/callback.ts) 与 [src/complete.ts](src/complete.ts) | 解析回跳参数，处理取消、失败和 HTTPS 跳转 |
| [docker/nginx.conf.template](docker/nginx.conf.template) | 提供落地页和静态资源，关闭回跳访问日志 |

## 小程序备用网页

部署后，手动填写公众号 H5 域下的 `/wechat-upgrade`。所有小程序共用，无需参数、登录或网页授权。本地用 `pnpm dev` 预览时访问 `/h5/wechat-upgrade/`。

## 授权流程

授权域的回跳地址为 `/oauth/callback`。页面读取并立即清除微信回跳参数，同源调用 `/oauth/wechat/complete`，只使用服务端返回的完整 HTTPS 地址跳转。失败时提示从原入口重新发起，不自动重复提交。

授权域提供授权回跳页，将 `/oauth/wechat/complete` 交给公众号服务。公众号 H5 域提供业务页面。两域共用一份构建产物，各自提供同源 `/assets/`。详见工作区的[部署说明](https://gitee.com/qiuxsgit/wx-component-pro-workspace/blob/develop/docs/oa-deployment.md)。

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
