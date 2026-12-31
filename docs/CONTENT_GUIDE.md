# 内容维护手册

成员资料与头像放在 `members/` 的个人目录中。研究成果在 `achievement/` 的五份 CSV 中维护。其他日常更新在 `_data/` 编辑 YAML，图片放入 `assets/images/`。栏目页是根目录下的 Markdown 文件，可以在 front matter 和共享组件之间添加栏目说明。每次更新后在本地打开对应栏目核对。

## 中英文共用一套数据

英文是默认语言，中文使用 `/zh/` 前缀。只需在同一条记录中编辑两种语言。网站根据语言选择已填写的字段，不生成译文。

| 维护对象 | 填写规则 |
| --- | --- |
| 成员、教师 | 在同一个 `profile.yml` 或 `_data/faculty/*.yml` 中填 `name`、`name_en`、`interests`、`interests_en`。`bio`、`role`、`destination` 等按需加英文。学位可直接用“博士”“硕士”“本科”“博士后”，显示文字由词典统一管理。 |
| 新闻、研究、报告与合作 | 中文使用 `title`、`summary`、`description` 等，英文在对应键后加 `_en`。保留原文的报告只填一次。`translated_from: zh` 仅用于已经提供中文原文与英文译文的报告。 |
| 期刊和会议论文 | 英文原稿共用，保留 DOI 和作者顺序。 |
| 专利和竞赛 | 按现有表头填写 `title` 和 `title_en`，发明人填 `inventors` 和 `inventors_en`。多个人名用竖线分开。相同内容只填基础列。 |
| 开源项目 | 两种语言共用 `achievement/open-source-code.csv` 的 `name,link`。 |
| 图片、地址、链接 | 照片和路径共用。替代文字用 `image_alt`、`image_alt_en`。站内栏目链接使用 `/research/` 等原始路径，不手写仓库名或 `/zh/`。外部网址可选填对应英文链接。 |
| 固定界面文字 | 在 [translations.yml](../_data/translations.yml) 的 `en` 和 `zh` 节点编辑相同的键。菜单的 `label` 和页面的 `title_key` 使用词典键。`media_labels.yml` 存放图片与设备名称。 |

只填一种语言时，另一种语言会显示该字段的已有内容。两种语言都未填写时按原有空值规则处理。语言列表字段按整个列表选择。英文页回退到含汉字的文案时，构建日志会提示 `Missing English` 及字段位置。此提示不阻止发布。

切换语言后可直接打开同一栏目和对应的成果类别。新增页面时在根目录的页面头部设置 `permalink`、`title_key` 和 `description_key`，不要复制中文页面。预览时请使用 `bundle exec ruby _scripts/jekyll serve`。

## 首页活动相册

把照片直接放进 `assets/images/activities/`，网站构建时会自动读取，无需填写 YAML。支持 JPG、JPEG、PNG、WebP、AVIF 和 GIF。照片按文件名倒序显示，建议用 `20261026-比赛交流.jpg` 这样的日期加活动名称命名，文件名也用于图片替代文字。目录为空时，首页隐藏活动相册。

## YAML 写法

- 用 UTF-8 保存文件，用空格缩进。列表中的每条记录以 `- ` 开头，同一条记录的字段用相同缩进。
- 文本可用双引号包裹。日期统一写成带引号的 `"YYYY-MM-DD"`，年份、月份通常直接写整数，开关写布尔值 `true` 或 `false`。
- 未确定的字段可省略。短文本可留空 `""`，列表可写 `[]`。整个栏目暂时无数据时，可把对应列表文件的内容写成 `[]`。栏目会显示空状态或待填写提示。
- 示例记录保留 `example: true`。新增正式记录时省略 `example` 或填写 `false`。上线前清理示例并把 `site.yml` 的 `show_examples` 改为 `false`。模板在该开关开启时会给使用共享布局的页面添加 `noindex`。
- 涉及人员和去向时，仅填写已确认可以公开的资料。

## 各文件字段

| 文件 | 字段和写法 |
| --- | --- |
| `site.yml` | `name` 为实验室全称，`short_name` 为导航中的缩写，可留空以显示全称。填写 `description` 和 `logo`。在 `contact` 下填写 `person`、`email`、`affiliation`、`address`、`website`。邮箱填地址本身。顶部导航由 `main_navigation` 维护，使用 `label`、栏目 `path` 和首页 `home_anchor`（如 `#research`）。首页未设置 `home_anchor` 的导航使用栏目 `path`。页脚快速导航也使用 `main_navigation`。 |
| `research.yml` | `name` 是研究方向名称，`description` 是描述，`image` 是通用图片路径。承载信息的图片填写 `image_alt`，纯装饰图片可留空。所有图片路径留空时，首页保留图位，科学研究页隐藏配图。 |
| `members/*/profile.yml`（`graduated: false`） | 填写 `name` 和 `group`。博士后、博士生、硕士生、本科生分别填 `postdoc`、`doctoral`、`masters`、`undergraduate`。用 `entry_year` 填入学或进站年份。研究兴趣、公开邮箱、头像等可按模板补充。博士后可按需用 `role` 填写头衔。 |
| `journal-articles.csv`、`conference-papers.csv` | 填 `title`、按署名顺序排列的 `authors`、四位 `year`、`venue` 和 `link`。按论文类型选表。已知月份时填整数 `month`（1 到 12）。`doi` 可填裸 DOI，如 `10.…/…`，模板会拼接 DOI 链接。`keywords` 填论文原文的作者关键词，无法核实时留空。 |
| `patents.csv` | 填写专利名称 `title`、发明人列表 `inventors`、专利号 `patent_number`、四位年份 `year`、可选月份 `month` 和详情链接 `link`。 |
| `competitions.csv` | 填写参赛成果名称 `title`、赛事名称 `venue`、奖项 `award` 和四位 `year`。可补充整数 `month`（1 到 12）、团队成员列表 `authors` 和详情地址 `link`。 |
| `open-source-code.csv` | 每行填写项目名 `name` 和公开仓库的完整链接 `link`。 |
| `projects.yml` | 填 `name`、`description`、`start`、`end`。起止时间可用引号包裹的 `YYYY-MM` 或 `YYYY-MM-DD`，精度以公开资料为准。每条 `links` 由 `label` 和 `url` 组成。 |
| `news.yml` | 填 `date`、`title`、`summary` 和可选的 `link`。新闻资讯页按日期倒序展示。若要放完整新闻，可创建带 `layout: page`、`title` 和 `permalink` 的 Markdown 页面，再用 `link` 指向该 permalink。 |
| `members/*/profile.yml`（`graduated: true`） | 填 `name`、四位 `graduation_year`、`degree` 和 `destination`。团队页按毕业年份从新到旧展示，同年按姓名升序，未填写年份的排在最后。可补充 `entry_year`、`avatar` 和 `avatar_alt`。姓名及去向以获准公开的内容为准。 |

## 编辑研究成果 CSV

五份文件均在 `achievement/`。每行填写一条成果，保留表头。成果 CSV 使用带 BOM 的 UTF-8，便于 Windows Excel 直接识别中文。Excel 中选择「CSV UTF-8（逗号分隔）」保存。使用 VS Code 时，在编码菜单选择「通过编码保存」并选用「UTF-8 with BOM」。同一文件内请使用统一的换行格式。作者、发明人和团队成员按署名顺序填写在同一格，用竖线分隔，例如 `张三 | 李四`。空白字段可留空。示例行将 `example` 填为 `true`，正式记录留空或填 `false`。含逗号的单元格用 CSV 双引号包裹。专利号列在 Excel 中以文本格式导入，可保留原始编号。

论文关键词填在同一格，保留原语言、拼写和顺序，用 ` | ` 分隔，例如 `mixed reality | robotic welding | virtual fixture`。网页会在对应论文下显示这些词。

## 维护开源代码

在 [achievement/open-source-code.csv](../achievement/open-source-code.csv) 中保留 `name,link` 表头，按展示顺序填写项目。链接使用完整的 HTTP 或 HTTPS 地址。保存为 CSV UTF-8 后重新构建，在 `/publications/#open-source-code` 查看。只保留表头时显示空列表提示。

以下为格式示例。填写时请替换成实际项目名和项目地址。

```csv
name,link
"Robot Control, Demo",https://example.org/robot-control
```

## 新增或更新成员

指导教师资料由维护者在 `_data/faculty/` 管理，照片放在同一目录，`avatar` 填文件名。

在 `members/` 下创建小写拼音目录，例如 `li-ming/`。[复制统一模板](member-profile.template.yml)为该目录下的 `profile.yml`。头像和资料放在一起，`avatar` 填同目录的文件名。

国际学生填写 `international: true`。团队页按博士生、硕士生等身份分组，各组按入学年份从新到旧展示。同一年级内先显示中国学生，再显示国际学生。

如需自定义学生卡片右上角背景，把图片放在自己的成员目录中，在 `card_background` 填写文件名，例如 `background.webp`。网站会以 30% 不透明度显示图片。留空即可使用默认卡片。

`graduated: false` 的资料用于团队页在组成员。`graduated: true` 的资料用于校友名单。毕业时直接编辑原文件，切换布尔值并补充 `graduation_year` 和公开去向。`degree` 可填博士后、博士、硕士或本科。`destination` 可留空或填 `none`。

## 图片与链接

将图片存到 `assets/images/`，建议用小写字母、数字和连字符命名。YAML 中填业务路径，如 `/assets/images/lab-logo.png`。模板构建时会补上 `baseurl`。站内链接同理，填 `/news/` 这类站点内路径。外部链接优先使用完整的 `https://` 地址。图片暂缺时留空，页面会省略图片元素。

团队页合照在 `site.yml` 的 `team.cover` 和 `team.cover_alt` 中维护。学生缺少头像时卡片仅显示文字，无成员的学生分组、博士后和毕业成员区自动隐藏。

联系页读取 `site.yml` 的 `contact`。`join_faculty` 指定教师资料文件名（不含扩展名），招募联系人和邮箱与团队页同步。填写 `join_email` 可覆盖招募邮箱。招募正文在 `translations.yml` 的中英文 `join_text` 中维护。填写 `industry_email` 后显示合作栏目。

## 补充展示字段

| 文件 | 字段和用途 |
| --- | --- |
| `site.yml` | `name_en` 填英文名称。在 `homepage` 下填写首屏摘要 `hero_intro`、首屏图片 `hero_image`、替代文本 `hero_image_alt` 和关键词列表 `hero_keywords`。 |
| `research.yml` | `name_en` 填研究方向的英文名称，`link` 填详情地址。首页按 `research_order` 升序排列，桌面端一行四列，只显示图片与中文名称。每个方向设置唯一的 `id`，用于跳转至对应说明。 |
| `news.yml` | `image` 和 `image_alt` 为每条新闻的封面及其替代文本。未填图片时仅显示文字。 |
| `members/*/profile.yml`（`graduated: false`） | 设置 `homepage_featured: true` 可供首页推荐卡片使用。首页取第一条可见推荐记录，`bio` 可填写该成员简介，也可用现有 `interests`。 |
| `core_members.yml` | 科研平台页在实验室挂牌下方按记录顺序展示团队核心成员，填写 `name`、`title`、`field` 和 `homepage`。头像不显示。 |

## 自动更新统计

研究成果页（`/publications/`）将论文、发明专利和竞赛成果合并，按年份及月份倒序展示。列表上方汇总成果总数及各类型数量。开启示例展示且暂无正式记录时，显示标注为「示例统计」的汇总数据。

更新成果 CSV 或成员档案后重新构建。统计口径见[自动统计说明](STATISTICS.md)。

## 科学研究页

`/research/` 包含研究方向和研究项目。日常维护对应 YAML，重新构建即可更新页面。

| 数据文件 | 字段 |
| --- | --- |
| `research.yml` | 科学研究页按 `research_order` 数字升序展示。用 `research_page_image` 指定配图，留空时依次尝试 `line_art_image` 和 `image`。配图在正方形区域内完整显示，可点击放大。`keywords` 填关键词列表，`link` 填方向详情地址。 |
| `projects.yml` | 沿用名称、简介、起止时间和链接。`image`、`image_alt` 为配图和替代文本，`funding` 为资助来源或合作单位，`direction` 为关联方向，`lead` 为负责人，均可省略。 |

按 `start` 从新到旧排列，未填写开始时间的项目排在末尾。示例记录遵循 `show_examples` 开关并显示“示例记录”。

科学研究页和首页均使用主色 `#27539b` 和辅色 `#efbb4f`，分别在 `assets/css/research-projects.css` 和 `assets/css/home.css` 中通过 `--primary` 和 `--accent` 定义。

## 科研平台页

- 实验室的牌匾放入 `assets/images/platforms/`，在 `_data/platform_plaques.yml` 中填写名称 `name`、图片路径 `image` 和负责人 `lead`。负责人留空时隐藏该行。
- 仪器设备的照片直接放入 `assets/images/facilities/`。网页按文件名排序，以去掉扩展名的文件名作为设备名称。

## 合作交流页

- Invited Speakers 在 `_data/invited_speakers.yml` 维护。每场报告填写日期 `date`（如 `"2026-10-17"`）、姓名 `name`、头像路径 `photo`、单位 `affiliation`、职称 `position`、题目 `title`（不加书名号）和摘要 `abstract`。日期仅用于倒序排列。
- 海外访学在 `_data/partners.yml` 对应学校的 `research_visits` 下维护。每人填写 `name`、`name_en` 和可选的访学时间 `period`。时间留空时隐藏。姓名独立填写，不关联成员档案。
- 合作单位维护在 `_data/partners.yml`，每家机构填写 `name`、`logo`、`logo_alt` 和可选的 `link`。
