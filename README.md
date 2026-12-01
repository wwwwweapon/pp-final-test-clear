# 寻宝大冒险 🐰（通关版）

一个用 React + Vite 写的小兔子寻宝像素小游戏，附带 Remotion 动画合成。

> 本仓库是 `pp-final-test` 的**通关版**分支：游戏结算画面不再跳转到淘宝链接，
> 而是直接显示「通关」印章。原仓库保持不动。

## 玩法

- 方向键 `↑ ↓ ← →` 控制小兔在 8×8 地图上移动（手机端用屏幕方向键）
- 石头和河流不能走，草丛会减速（走两下才动一步）
- 走到宝箱格 → 结算画面显示 **通关**，并给出步数与用时

## 本地运行

```console
npm i
npm run dev:game      # 开发预览，浏览器打开 http://localhost:5173/game.html
npm run build:game    # 打包到 dist-game/
npm run preview:game  # 预览打包结果（端口 4173）
```

## 本次改动（相对原仓库）

| 文件 | 改动 |
| --- | --- |
| `src/game/GameOver.tsx` | 删除指向淘宝的 `<a href>` 按钮，改为「通关」印章 + 步数/用时结算 + 再玩一次 |
| `src/index.css` | 新增 `stampIn` 关键帧和 `.clear-stamp` 样式（印章盖章动效） |
| `src/config.ts` | 移除 `TREASURE_LINK` 常量（淘宝短链） |

## 目录结构

```
src/
  game/         游戏本体（地图生成、移动逻辑、精灵、结算）
  animations/   开场 / 胜利动画（Remotion 合成也复用）
  config.ts     网格、配色、常量
  index.css     全局样式与动画关键帧
game.html       游戏页面入口（vite build 的 input）
```

## Remotion

```console
npm run dev     # remotion studio
npm run build   # remotion bundle
```

相关文档见 [remotion.dev](https://www.remotion.dev/docs/)。
