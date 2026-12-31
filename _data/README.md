# 网站数据文件说明

双语内容按[维护说明](../docs/CONTENT_GUIDE.md#中英文共用一套数据)填写。固定界面文字在 [translations.yml](translations.yml) 中集中维护。

本目录存放网站的 YAML 数据。Jekyll 构建时会按文件名读取，例如 `research.yml` 在双语模板中通过 `site.data[page.locale].research` 读取。更新数据并重新构建网站后，对应页面、首页区块和统计图表会随之更新。

## 文件用途一览

| 文件 | 维护内容 | 主要使用位置 |
| --- | --- | --- |
| `site.yml` | 实验室基本信息、首页文案、联系方式、导航和示例展示开关 | 首页、各栏目页的页眉与页脚、联系方式页 |
| `research.yml` | 研究方向及其介绍、配图和关键词 | 首页研究方向区、`/research/` 研究方向区 |
| `core_members.yml` | 按文件顺序填写姓名、职称、研究领域和学院主页链接 | 科研平台页实验室挂牌下方的核心成员区 |
| `members/*/profile.yml`（`graduated: false`） | 团队成员资料及首页推荐成员 | `/people/`、首页团队介绍区 |
| `outcome_showcase.yml` | 成果展示图片的优先顺序和说明 | `/publications/#showcase` 成果列表下方的图片轮播 |
| `projects.yml` | 科研项目、起止时间及相关链接 | `/research/` 项目区、`/projects/` |
| `news.yml` | 新闻日期、封面、标题、摘要及详情链接 | `/news/` |
| `members/*/profile.yml`（`graduated: true`） | 毕业生、学位及公开去向 | 团队页的毕业成员名单 |
| `invited_speakers.yml` | 特邀报告人、报告题目与摘要 | `/collaboration/#invited-speakers` |
| `partners.yml` | 合作机构名称、标志及网站链接 | `/collaboration/#partners` |

## 通用维护规则

- 文件使用 UTF-8 编码，使用空格缩进。同一层级的字段保持相同缩进。
- `site.yml` 使用键值配置结构。列表文件暂无内容时可写 `[]`，页面会显示相应的空状态。
- 文本可用双引号包裹。日期使用带引号的 `"YYYY-MM-DD"`，年份和月份使用整数，布尔值使用 `true` 或 `false`。列表字段使用 `[]` 或多行列表。
- 各列表中的 `example: true` 表示示例记录。正式记录可省略 `example` 字段，或设为 `false`。`site.yml` 的 `show_examples` 控制页面是否展示示例记录，开启时页面还会添加 `noindex` 标记。
- 研究成果页按正式记录统计。开启示例显示且暂无正式成果时，汇总会标注为示例统计。
- 图片存入项目的 `assets/images/`，数据中填写 `/assets/images/文件名.jpg`。站内链接填写 `/research/` 这类以 `/` 开头的路径，模板会补上站点的 `baseurl`。外部链接填写完整的 `https://` 或 `http://` 地址。
- 图片替代文本填写图片所传达的信息，装饰图片可留空。成员资料、毕业去向、资产和合作交流信息填写已确认可以公开的内容。

## site.yml

集中维护站点信息，`homepage`、`contact` 和导航列表嵌套在相应配置项下。

| 字段 | 作用 |
| --- | --- |
| `name` | 实验室全称，用于页面标题、实验室介绍及页脚等位置。 |
| `name_en` | 实验室英文名称，用于首页及研究方向页的品牌区域。 |
| `short_name` | 页眉中的简称，留空时使用实验室全称。 |
| `description` | 实验室简介，用于页面描述。 |
| `logo` | 实验室标志图片路径。 |
| `show_examples` | 示例展示开关，当前为 `false`。 |
| `homepage.hero_intro` | 首页首屏研究摘要。 |
| `homepage.hero_image` | 首页首屏图片路径。 |
| `homepage.hero_image_alt` | 首屏图片的替代文本。 |
| `team.cover`、`team.cover_alt` | 团队页合照路径及替代文本。合照留空时仅展示标题。 |
| `contact.person` | 公开联系人。 |
| `contact.email` | 邮箱地址，直接填写地址，模板会生成邮件链接。 |
| `contact.join_faculty` | 「加入我们」联系人的教师资料文件名（不含扩展名），从 `_data/faculty/` 读取姓名和邮箱。 |
| `contact.join_email`、`contact.industry_email` | 招募邮箱留空时使用上述教师邮箱。校企合作邮箱留空时隐藏该栏目。 |
| `contact.affiliation` | 所属学校、学院或机构。 |
| `contact.address` | 实验室地址。 |
| `contact.website` | 相关网站链接。 |
| `contact.map_url` | 可选地图链接，填写完整网页地址。联系页显示“在地图中查看”。 |
| `contact.visit_note` | 可选来访说明，支持换行。 |
| `contact.friendly_links` | 联系页底部的友情链接，每项填写 `label` 和 `url`。 |
| `main_navigation` | 主菜单与页脚快速导航列表，每项填写 `label` 和 `path`，首页可额外使用 `home_anchor`。 |

表中的点号表示嵌套层级，例如 `homepage.hero_intro` 对应 `homepage` 下缩进的 `hero_intro` 字段。

`main_navigation` 的 `label` 为 `translations.yml` 中的词典键，`path` 为栏目地址。首页优先使用 `home_anchor` 指向当前页面区块，例如 `#research`、`#people`、`#activities`，其他栏目页使用 `path`。

桌面端的下拉菜单由每个栏目下的 `sections` 列表维护。子项填写 `label` 和目标元素的 `anchor`（页面中的 `id`，不含 `#`），默认使用所在栏目的地址。跨页跳转时可单独指定子项的 `path`。增删页面区块时请同步检查对应的链接。手机端展开菜单后也可进入子栏目。

联系页读取 `contact`。缺少联系人和有效邮箱的卡片自动隐藏，地址和友情链接单独展示。

## research.yml

每条记录对应一个研究方向。桌面端首页每行四项，只展示图片和中文名称。点击卡片跳转至科学研究页对应方向，详情每行两项。

| 字段 | 作用 |
| --- | --- |
| `id` | 两页之间的跳转锚点，使用唯一的英文短名。 |
| `name` | 研究方向中文名称。 |
| `name_en` | 可选英文名称。 |
| `research_order` | 首页和科学研究页的排列顺序，填写整数，从小到大排列。 |
| `description` | 研究问题、方法和应用范围的介绍。 |
| `image`、`image_alt` | 通用配图及替代文本。首页和科学研究页均使用 1:1 图位，推荐透明底 PNG。所有图片路径留空时，首页保留图位，科学研究页只展示文字和关键词。 |
| `line_art_image` | 备用线稿图。未填写时使用 `image`。 |
| `research_page_image` | 科学研究页优先展示的配图，建议使用正方形图片。未填写时优先使用 `line_art_image`。 |
| `keywords` | 关键词列表，用于研究方向页的标签。 |
| `link` | 方向详情链接。 |

## 在组成员与教师

每条记录对应一名团队成员。团队页在指导教师区下方依次展示博士后、博士、硕士。各类成员按入学或进站年份倒序分组，同一年份按姓名排序，国际学生排在该组末尾，未填年份时排在各组末尾。首页取第一条可见且设置了 `homepage_featured: true` 的成员。

| 字段 | 作用 |
| --- | --- |
| `name` | 成员姓名。 |
| `role` | 成员身份，例如教师、博士生或硕士生。 |
| `group` | 指导教师填 `faculty`，博士后填 `postdoc`，博士生填 `doctoral`，硕士生填 `masters`。 |
| `title` | 教师的可选职责，例如实验室负责人。 |
| `entry_year` | 四位年份。博士、硕士填入学年份，博士后填进站年份。 |
| `email` | 公开联系邮箱。 |
| `interests` | 研究兴趣列表。 |
| `homepage` | 个人主页链接。 |
| `avatar`、`avatar_alt` | 成员照片路径及替代文本。学生照片留空时仅显示文字。 |
| `homepage_featured` | 是否作为首页推荐成员，使用布尔值。 |
| `bio` | 可选个人简介，团队页展示全文，首页推荐成员只显示资料的首行。简介留空时，首页展示研究兴趣。 |

## 研究成果

论文、专利和竞赛成果由 `achievement/` 中的 CSV 维护。参见[研究成果填写方法](../docs/CONTENT_GUIDE.md#编辑研究成果-csv)。

## outcome_showcase.yml

把 JPG、JPEG、PNG、WebP、AVIF 或 GIF 图片直接放入 `assets/images/outcomes/`，构建后会自动加入轮播。想让某张图片优先展示或加上说明时，在 `outcome_showcase.yml` 登记其路径 `image`，可补充替代文本 `alt` 和图片说明 `caption`。已登记图片按列表顺序播放，其余图片按时间从新到旧播放，同一时间按文件名排序。未填写替代文本的目录内图片使用不含扩展名的文件名。

本地构建用文件最后修改时间，GitHub Pages 用该图片最后一次提交的时间。成果展示每组最多并排显示三张。超过三张时默认每五秒切换一组，也可手动切换或暂停。最后一组在需要时与上一组重叠，保持同时显示三张。

## projects.yml

每条记录对应一个科研项目，在科学研究页展示。

| 字段 | 作用 |
| --- | --- |
| `name`、`description` | 项目名称和简介。 |
| `start`、`end` | 起止时间，可用带引号的 `"YYYY-MM"` 或 `"YYYY-MM-DD"`，精度以公开资料为准。 |
| `links` | 相关链接列表，每项包含显示文字 `label` 和链接地址 `url`。 |
| `image`、`image_alt` | 项目配图及替代文本，用于研究方向页。 |
| `funding` | 资助来源或合作单位，用于研究方向页。 |
| `direction` | 关联研究方向的文字说明，用于研究方向页。 |
| `lead` | 负责人，用于研究方向页。 |

项目按开始时间倒序排列，缺少开始时间时排在末尾。未填图片时隐藏图位。

## news.yml

每条记录对应一则新闻。新闻资讯页按日期倒序展示图文卡片。

| 字段 | 作用 |
| --- | --- |
| `date` | 新闻日期，使用带引号的 `"YYYY-MM-DD"`。 |
| `title` | 新闻标题。 |
| `summary` | 新闻摘要。 |
| `link` | 可选详情链接，可指向站内新闻页面或外部报道。 |
| `image`、`image_alt` | 该条新闻的封面及替代文本，建议使用 3:2 横图。 |

## 毕业成员

每条记录对应一名毕业生。团队页在硕士组下方按毕业年份倒序展示。无毕业成员时隐藏该区块。

| 字段 | 作用 |
| --- | --- |
| `name` | 毕业生姓名。 |
| `graduation_year` | 四位毕业年份。 |
| `entry_year` | 可选入学年份，用于毕业成员卡片的年级说明。 |
| `degree` | 获得的学位。 |
| `avatar`、`avatar_alt` | 毕业成员卡片的可选照片路径及替代文本。 |
| `destination` | 公开毕业去向，用于团队页的毕业成员卡片。 |


## 科研平台

`/facilities/` 按 `platform_plaques.yml` 的记录顺序展示实验室。填写 `name`、挂牌图片路径 `image` 和负责人 `lead`，负责人为空时不显示该行。仪器设备区读取 `assets/images/facilities/` 中的 JPG、JPEG、PNG、WebP、AVIF 和 GIF，按文件名排序，标题为不含扩展名的文件名。

## invited_speakers.yml

每场报告一条记录。头像放在 `assets/images/speakers/`，用 `photo` 指向图片。填写姓名 `name`、单位 `affiliation`、职称 `position`、题目 `title` 和摘要 `abstract`。日期 `date` 用带引号的 `YYYY-MM-DD` 格式，仅用于从新到旧排序。

## partners.yml

每条记录对应一个合作机构，在“合作交流”页的“合作单位”区按文件顺序展示。

| 字段 | 作用 |
| --- | --- |
| `name` | 合作机构名称。 |
| `logo` | 可选的合作机构标志图片路径。 |
| `logo_alt` | 标志图片的替代文本。 |
| `link` | 可选机构官网或合作详情链接。 |

正式记录使用已确认的公开资料，省略 `example` 或设为 `false`。未填写 `logo` 的记录显示机构名称。

## 相关维护文档

- [内容维护手册](../docs/CONTENT_GUIDE.md)
- [网页自动统计说明](../docs/STATISTICS.md)
- [本地运行与项目说明](../README.md)
