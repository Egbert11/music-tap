# 音乐敲敲乐 · 宝宝小小演奏家 (Music Tap)

专为 3 岁男宝宝设计的「音乐敲敲乐」网页小游戏，内置零外部音频依赖的 Web Audio API 实时合成音源，支持手机、平板与电脑多点触控与键盘快捷演奏。

## 游戏特色

- **3 种可切换乐器**：
  - **彩虹木琴**：11 个彩色音条，从低音 5 到高音 Do。支持多指触控，原有 `1–8` 或 `A S D F G H J K` 对应 `1 Do` 到 `8 Do'`，`Z X C` 对应低音 5、6、7。
  - **恐龙架子鼓**：5 个弹力鼓面（大鼓、小军鼓、亮晶晶吊镲、小木鱼/咚咚鼓、摇摇沙锤），纯 Web Audio 合成打击乐。
  - **动物合唱团**：8 种小动物用趣味音色唱出与木琴相同的 11 个音高，小羊、小牛和小鸟也可以唱低音，点击还会张嘴弹跳。
- **2 种游玩模式**：
  - **自由敲敲乐**：随心敲打，每次点击都会飞出彩色音符与星星粒子。
  - **跟着星星弹儿歌**：内置《小星星》《两只老虎》《欢乐颂》《小蜜蜂》《祝你生日快乐》5 首经典儿歌，支持「示范听一遍」自动演示与零挫败星星跟弹指引。
- **童趣体验与乐园联动**：内置声音开关、音量调节与返回 `https://game.kvlab.cn/`（「乐园首页」）快捷入口。

## 本地开发与校验

```bash
npm install
npm run dev -- --host
```

质量门禁：

```bash
npm test
npm run lint
npm run build
```

## 独立域名部署（1Panel 静态站点 + GitHub Actions）

本项目默认按独立域名根路径 `/` 构建（`vite.config.ts` 中 `base` 默认为 `'/'`，同时保留 `VITE_BASE_PATH` 环境变量覆盖能力）。推荐在 1Panel 中为独立子域名（例如 `music.kvlab.cn`）新建静态站点并配置 HTTPS。

### GitHub Actions 自动部署

推送至 `main` 分支后，`.github/workflows/deploy.yml` 会自动执行 `npm test`、`npm run lint`、`npm run build`，并通过 SSH 将 `dist/` 上传到云端服务器。

请在 GitHub 仓库 `Settings -> Secrets and variables -> Actions` 中配置：

- **Secrets**（必填）：
  - `SERVER_HOST`：服务器域名或公网 IP
  - `SERVER_USER`：SSH 登录用户名
  - `SERVER_SSH_KEY`：无密码部署私钥内容（工作流会自动清理 CRLF 与 UTF-8 BOM）
  - `SERVER_DEPLOY_PATH`：1Panel 静态站点根目录，例如 `/opt/1panel/www/sites/music.kvlab.cn/index`
  - `SERVER_PORT`（可选）：SSH 端口，默认 `22`
- **Variables**（可选）：
  - `VITE_BASE_PATH`：默认 `'/'`；仅在需要改用非根路径时覆盖。

### 1Panel Nginx 配置建议

在 1Panel 独立静态站点（`music.kvlab.cn`）配置中：
- 站点根目录指向 `SERVER_DEPLOY_PATH`（`/opt/1panel/www/sites/music.kvlab.cn/index`）。
- 如需单页应用兜底，可配置 `try_files $uri $uri/ /index.html;`。
- 建议为 PWA Service Worker 添加不缓存响应头：

```nginx
location = /sw.js {
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```
