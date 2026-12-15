# 易数 PWA 图标源文件

- `apple-touch-icon.part-*.b64`：180 × 180 Apple Touch Icon 的 Base64 分片。
- `public/pwa-icon.svg`：同一图形的可缩放版本，用于 Web App Manifest。
- `scripts/prepare-pwa-icon.mjs`：构建时将分片还原为 `public/apple-touch-icon.png`。

将图标源文件保存在仓库中，可确保 Cloudflare Pages 每次自动构建都会生成一致的 Apple 主屏幕图标。
