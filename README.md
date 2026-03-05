# Bear Feature Image Generator

在浏览器里生成适合 [Bear Blog](https://bearblog.dev/) 风格的 Feature Image（文章封面图），纯静态、零依赖，可部署到 GitHub Pages 或 Cloudflare Pages。

## 功能

- **实时预览**：输入标题、作者等，右侧即时看到 1200×630 的预览图
- **多套模板**：Classic、Dark、Warm、Accent、ʕ•ᴥ•ʔ Bear 五种风格
- **可选元素**：副标题、日期、Logo/图片 URL
- **自定义 CSS**：针对 `.bg`、`.title`、`.author`、`.subtitle`、`.date`、`.bear-face`、`.logo` 等类名写样式，覆盖模板默认
- **一键下载**：导出 PNG，适合用作 Bear 文章封面或社交分享图（Open Graph 尺寸）

## 技术

- 纯 **HTML + CSS + Vanilla JS**，无构建、无框架
- 预览为 **SVG**（样式由内联 CSS 控制），导出时转 **PNG**

## 文件结构

```
Bear-blog-Feature-image/
  index.html   # 主页面
  style.css    # 工具页面样式
  app.js       # 预览、导出、主题逻辑
```

## 使用

### 本地

用任意静态服务器打开项目根目录，例如：

```bash
# Python 3
python3 -m http.server 8080

# 或 npx
npx serve .
```

浏览器访问 `http://localhost:8080`，在左侧填写内容、选模板、可写自定义 CSS，点击「下载图片」即可。

### 部署

**GitHub Pages**

1. 将仓库推送到 GitHub
2. 仓库 **Settings → Pages**
3. Source 选 **Deploy from a branch**，Branch 选 `main`，目录选 **/ (root)**，保存

**Cloudflare Pages**

1. 在 Cloudflare Pages 中连接该 GitHub 仓库
2. Build command 留空，Output directory 填 `/`
3. 部署后通过生成的 URL 访问

## 自定义 CSS 示例

```css
.title { font-size: 64px; fill: #111; }
.author { font-size: 20px; fill: #666; }
.bear-face { font-size: 56px; }
```

## License

MIT
