# music-tap (音乐敲敲乐 · 宝宝小小演奏家)

## 项目定位
- 面向 3 岁男宝宝的绘本风触控音乐启蒙小游戏，适配手机、iPad Safari 与桌面浏览器。
- 技术栈：React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + `canvas-confetti` + `vite-plugin-pwa` + `lucide-react` + Vitest + `@testing-library/react` + `oxlint`。
- 纯前端零外部音频文件依赖，所有木琴、架子鼓、动物合唱团与庆祝音效均通过 Web Audio API 实时合成。

## 目录结构
- `src/music/`：纯逻辑与音频核心
  - `instruments.ts`：木琴和合唱团共用的 11 个音高（G4 至 C6）、恐龙架子鼓 5 鼓面与键盘快捷键映射
  - `songs.ts`：5 首儿歌音符序列、歌词短语与节拍配置
  - `engine.ts`：跟弹进度状态机、音符匹配判定、星星计数持久化读写与示范节拍计算
  - `audio.ts`：Web Audio API 合成器（木琴、5 种打击乐、8 种动物音色、庆祝琶音与 iOS Safari 解锁）
  - `engine.test.ts`：音阶、曲库与跟弹状态机单元测试
- `src/components/`：舞台与乐器 UI 组件
  - `XylophoneStage.tsx`：彩虹木琴 11 个按音高排列的音条与表情
  - `DrumKitStage.tsx`：恐龙架子鼓 5 组弹力鼓垫
  - `AnimalChoirStage.tsx`：动物合唱团 8 种角色的 11 个音高按钮
  - `InstrumentFaces.tsx`：手绘风格矢量动物与星星插画
  - `SongGuideBar.tsx`：儿歌选择、「示范听一遍」与星星跟弹进度条
  - `FloatingNotesLayer.tsx`：触控飞舞音符与星星粒子层
  - `CelebrationBanner.tsx`：完成儿歌后的鼓励浮条与再来一遍入口
- `public/`：`icon.svg`、`apple-touch-icon.png`、`pwa-192x192.png`、`pwa-512x512.png`
- `.github/workflows/deploy.yml`：推送 `main` 后自动执行 `test -> lint -> build -> SSH/tar 部署 dist/`

## 常用命令
- 安装依赖：`npm install`
- 本地开发：`npm run dev -- --host`
- 单元测试：`npm test`（Vitest）
- 代码检查：`npm run lint`（`oxlint`）
- 生产构建：`npm run build`（`tsc -b && vite build`）

## 本项目约定与已知坑点
- **构建门禁**：每次修改后必须确保 `npm test`、`npm run lint`、`npm run build` 全部无报错通过。
- **移动端音频解锁**：乐器在 `pointerdown` 时触发单次敲击。触屏和触控笔在 `pointerup` 时获得用户激活，因此在舞台的 `pointerup` 和 `click` 捕获阶段单独尝试恢复 `AudioContext`，包括 iOS Safari 的 `interrupted` 状态。
- **曲谱音高**：`songs.ts` 用带八度的音名编写曲谱，例如《两只老虎》结尾的 `C5 G4 C5`。示范播放、跟弹判定和高亮共用相同音符索引。原有音符索引和快捷键保留，`Z X C` 对应低音 5、6、7。
- **幼儿零挫败体验**：跟弹模式下按错键仍正常发出对应乐音，仅在正确命中目标键时推进进度与奖励星星，不播放刺耳报错音。
- **部署安全**：服务器密钥全走 GitHub Secrets（`SERVER_HOST` / `SERVER_PORT` / `SERVER_USER` / `SERVER_SSH_KEY` / `SERVER_DEPLOY_PATH`），严禁写入仓库。
