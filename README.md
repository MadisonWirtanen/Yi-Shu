# 易数 · Yi Shu

易数是一个以《周易》经典文本为基础的简体中文易学阅读与起卦网站，适合静态托管。包含铜钱六掷、数字起卦、文王卦序六十四卦检索、本卦与之卦计算、动爻原文与逐爻影像来源、现代阅读辅助。

> 本站是传统文化学习与思考工具，不提供确定性预测。涉及健康、法律、重大财务或人身安全的事项，请结合现实资料并咨询相应专业人士。

## 功能

- **铜钱六掷**：三枚铜钱逐次翻转，按初爻至上爻依次生成六爻，支持单次掷币和连续六掷。
- **数字起卦**：三个正整数生成上下卦及一个动爻。页面明确说明这是便于体验的简化数字取卦法，不冒称完整梅花易数历法排数。
- **卦象计算**：根据上下经卦矩阵查得文王卦序；老阴（6）变阳、老阳（9）变阴，少阴（8）和少阳（7）不变。
- **六十四卦库**：搜索卦名、卦序或主题，查看卦画、上下卦、卦意及六条爻辞。
- **经文来源**：显示《御纂周易折中》武英殿刊本爻辞、繁简对照及馆藏来源入口；哈佛 NRS 逐页链接出现 403 时明确退回可访问的资料来源页，不将其标成原刻直达。
- **逐爻白话译意**：本卦和之卦均可查看六爻，每一爻并列简体原文、繁体底本、易数编者白话译意与爻位提示；译意是现代释义，不冒充古注或逐字训诂。
- **隐私优先**：起卦和计算均在浏览器本地完成，不需要 API Key、不将问事内容发送给服务器；最近的卦象摘要只保存在本机浏览器 localStorage。

## iPhone / iPad 添加到主屏幕

项目已配置 Apple Touch Icon（180 × 180）、Web App Manifest 和独立窗口显示模式。使用 iPhone 或 iPad 的 Safari 打开网站：

1. 点击 Safari 的「分享」按钮。
2. 选择「添加到主屏幕」。
3. 确认名称为「易数」，点击「添加」。

从主屏幕打开后，网站会以独立应用窗口显示。iOS 使用 `apple-touch-icon.png` 作为主屏幕图标；图标由 `pwa/` 目录中的源文件在构建时生成。

## 本地开发

需要 Node.js 20 或更新版本：

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
npm run preview
```

构建产物在 `dist/`。构建前自动运行 `scripts/convert-data.mjs`，使用 OpenCC 将原始繁体资料转换成简体中文，生成 `public/data/hexagrams.json`，由 Vite 打包。浏览器运行时不需要外部翻译接口。

## Cloudflare Pages 部署

本仓库已连接 Cloudflare Pages 项目 `yi-shu`，生产分支为 `main`，构建命令为 `npm run build`，输出目录为 `dist`。推送到 main 会自动构建并发布。

其他静态主机（Vercel / Netlify）配置：
- Build command：`npm run build`
- Output directory：`dist`
- Node.js：20+

## 资料范围与学术边界

本项目使用的上游资料是《御纂周易折中》康熙五十四年（1715）武英殿刊本的爻辞转录数据，范围为六十四卦 **384 条爻辞**，另含乾「用九」、坤「用六」。资料集不包含卦辞、彖传、大象、小象、注解或全书。因此网站不会将数据误称为完整《周易》经传，也不会虚构缺失的卦辞和古注。

古籍原文以繁体 JSON 快照保存在 `data/wuying-lines.original.json`；构建时进行字形与词汇层面的繁简转换。另有 384 条易数原创白话译意，分别对应六十四卦的六条爻辞；这些译意是现代阅读辅助，不是权威训诂或古代注释。转换并非重新校勘。上游说明指出既有 `scan-reviewed` 标记并不等于无误保证，损卦上九存在原页印墨缺损，用九、用六的独立原页定位尚未提供。重要字句请打开影像核对。

所有标记为「易数编者释读」的段落均是本项目自行编写的现代阅读辅助，基于卦名、上下卦与爻位作文化性解释，不是武英殿原文、古代注疏或专业预测。对多动爻的取用，不同易学传统规则不尽相同；本项目逐条呈现，不强行给出单一断语。

## 资料来源与致谢

1. **爻辞数据**：一卦 yigua.art / poplolioi11，《御纂周易折中》武英殿刊本（1715）爻辞转录数据集。多数爻辞来源为哈佛燕京图书馆 T2354494；观卦用明治大学 LI00000554 同版别藏本。原文属公有领域，整理者请求保留来源署名、底本和逐爻影像链接。资料版本 0.1.0，DOI [10.5281/zenodo.23298982](https://doi.org/10.5281/zenodo.23298982)。
   - [原始资料仓库](https://github.com/poplolioi11/yigua-wuyingdian-lines)
   - [授权范围](https://github.com/poplolioi11/yigua-wuyingdian-lines/blob/main/LICENSE.md)
   - [哈佛燕京馆藏影像](https://nrs.lib.harvard.edu/URN-3:FHCL:4142005:VIEW)
2. **卦序和三钱交互参考**：[sunls24/divination](https://github.com/sunls24/divination)。本项目参考其公开卦序索引数据和三钱逐爻交互思路；易数的铜钱动画、页面和计算程序独立实现。原项目 MIT 许可见 THIRD-PARTY-NOTICES.md。
3. **设计体验参考**：[一卦](https://yigua.jueming.me/) 的步骤化问事流程及 [yigua.art](https://yigua.art/) 的原典来源追溯与校勘边界说明。页面视觉、文案与代码为易数独立创作。

## 文件结构

- `data/wuying-lines.original.json`：上游繁体原始数据快照。
- `data/gua-index.json`、`data/gua-list.json`：八卦索引与卦名映射。
- `scripts/convert-data.mjs`：构建期繁简转换。
- `src/main.js`：起卦算法、卦象、目录和交互。
- `src/guide.js`：易数原创现代阅读辅助。
- `src/style.css`：响应式样式。
- `public/data/hexagrams.json`：构建时生成的数据，不提交到版本库。

## License

本项目原创代码采用 MIT License；古籍数据、上游资料和第三方文件的授权范围请见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) 与 `licenses/` 目录。