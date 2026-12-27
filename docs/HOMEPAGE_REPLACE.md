# 接入已有首页 HTML

收到现有首页后，优先保留原有结构、样式、交互和资源加载顺序。可先用方式 A 接入完整文件，再根据需要逐个迁移数据模块。

当前 `index.html` 已采用 v6 模板和方式 A 的 Liquid 模式，保留独立文档外壳。首页样式在 `assets/css/home.css`，交互在 `assets/js/home.js`，首页区块由 `_includes/home-*.html` 生成。替换模板前可先保留这些数据接入点。字段见[内容维护手册](CONTENT_GUIDE.md)。

首页沿用 `assets/css/home.css` 定义的蓝金配色，主色为 `#27539b`，辅色为 `#efbb4f`。各页面的参考来源见[模板整合核对](TEMPLATE_INTEGRATION.md)。

## 方式 A · 保留完整独立 HTML

1. 保存当前占位页的副本，再用完整 HTML 替换仓库根目录的 `index.html`。保留原来的 `<!doctype html>`、`<html>`、`<head>`、`<body>`、导航、页脚与 CSS/JS 引用。
2. 纯静态 HTML 可从文件首行直接写 `<!doctype html>`，去掉原占位页的 YAML front matter。需要使用 Liquid 时，在第一行起加下列 front matter，后接完整 HTML。`layout: none` 明确禁用布局，页面继续拥有自己的文档外壳。
3. 复制原页面依赖的 CSS、JS、图片、字体与其他文件。纯静态首页中的仓库内链接使用 `assets/css/home.css`、`assets/images/logo/logo.png`、`research/` 等相对地址。使用 Liquid 时，可写 `{{ '/assets/css/home.css' | relative_url }}`。在项目仓库站点中，`/assets/…` 这样的浏览器绝对路径会从域名根目录读取。
4. 共享布局的标题、描述、导航、页脚和索引设置由独立首页自行提供。若原 HTML 含导航，手动核对站内链接是否对应 Home、Research、People、Publications、Projects、News、Alumni、Contact 的实际地址。

```yaml
---
layout: none
permalink: /
---
```

## 方式 B · 调整现有首页

保留 `index.html` 的页眉、页脚和首屏。正文按下面顺序引用组件。调整顺序时，同时核对 `_data/site.yml` 中使用的页内锚点。

| 区块 | Liquid 组件 | 数据 |
| --- | --- | --- |
| 负责人、在读研究生 | `{% include home-person.html %}` | `_data/faculty/`、`members/` |
| 研究方向 | `{% include home-research.html %}` | `_data/research.yml` |
| 团队活动 | `{% include home-activity-gallery.html %}` | `assets/images/activities/` |

首页相册的预览和切换依赖 `assets/js/home.js`。研究成果与新闻分别在 `/publications/`、`/news/` 更新。修改后重新构建，检查手机端和桌面端的导航、卡片和相册。
