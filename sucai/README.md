# NEON TETRIS — Web Asset Kit

一套原创制作的霓虹科技风俄罗斯方块网页素材示例包，适合 HTML/CSS/JavaScript 项目。

## 文件结构
- `preview.html`：本地视觉预览页（支持桌面和窄屏布局）
- `assets/blocks/`：I/O/T/S/Z/J/L 七种方块 SVG
- `assets/ui/`：面板、主次按钮、播放/暂停/重置图标 SVG
- `assets/effects/`：深色霓虹网格背景 SVG
- `assets/audio/`：MOVE、ROTATE、LOCK、LINE CLEAR、LEVEL UP、GAME OVER、SELECT 音效 WAV
- `css/neon-tetris.css`：霓虹 UI、按钮、方块 glow 样式
- `js/neon-audio.js`：Web Audio API 音效备用实现

## 本地预览
建议使用 VS Code 的 Live Server 或任意本地 HTTP 静态服务器打开 `preview.html`。
不要直接用 `file://` 打开 ES module 页面；部分浏览器会因模块跨域策略阻止加载。

## 网页兼容性
- SVG、CSS、Grid、Web Audio API；现代 Chrome / Edge / Firefox / Safari。
- 音效 WAV 可用 `<audio>` 播放；Web Audio 版本需在用户点击等手势后调用，以遵守浏览器自动播放策略。
- Orbitron / Rajdhani 字体通过 Google Fonts 在线加载；离线或网络不可用时会自动回退到 Arial / Segoe UI 等系统字体。
- 如需完全离线字体，请自行下载 Orbitron 与 Rajdhani 的 WOFF2 文件，并在 CSS 中添加 `@font-face`。请遵守字体项目的 OFL 许可。
- 建议游戏逻辑使用 Canvas 或 DOM Grid；SVG 素材可直接通过 `<img>` 引入，也可作为 CSS background-image。

## 示例
```html
<link rel="stylesheet" href="css/neon-tetris.css">
<img src="assets/blocks/t.svg" alt="T tetromino">
<button class="neon-button">START</button>
<audio src="assets/audio/line-clear.wav" preload="auto"></audio>
```

## 许可与使用
本包内的 SVG、CSS、HTML、JavaScript 与 WAV 为本次生成的原创示例素材，可用于个人及商业项目。无需署名。
字体不随包分发：Google Fonts 在线引用遵循各字体自身许可；若自行下载字体，请查看其 OFL 许可。
