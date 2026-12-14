# transparent-display-preview
Preview tool for transparent displays with single-screen and synchronized three-screen modes, lower-half placement, and local image and video import.

一个纯前端的透明屏内容比例检查工具。用现代浏览器打开 `index.html` 即可，无需服务器、依赖或账号。

- 单屏按 1912 × 1000 的宽高比绘制；三屏可连续跨屏，也可逐屏重复。
- 支持只显示下半区、完整居中或保比例裁切；不做非等比拉伸。
- 自带原创动态示例；允许预览本地浏览器支持的图片和视频，不上传文件。
- 场景模式模拟黑色退隐；纯黑模式看内容本身。从不将模拟当作屏幕亮度、透光率或色彩实测。
- 本版不导出成品视频，不包含课设、甲方文件或现场图片。

## 使用
解压后用 Edge、Chrome 或 Safari 打开 `index.html`。上传是指本地选择素材，不会联网。外部硬件上墙前，请用真实屏幕核对显示窗口、亮度和观看方向。

## Tests
Run `node test.cjs` to check display geometry, aspect-preserving scaling, and basic controls.
