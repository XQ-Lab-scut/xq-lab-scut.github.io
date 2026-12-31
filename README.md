# XQ Lab 网站项目

这是一个面向高校具身智能实验室的 GitHub Pages 网站项目。`XQ Lab` 是本地项目目录名。首页沿用提供的 v6 HTML 模板，展示名称和首页内容由 `_data/` 维护。

## 双语网站

本目录是中英文共用的唯一源码目录。英文首页在 `/`，中文首页在 `/zh/`。一次构建和部署会生成两种语言。导航栏右侧切换到同一页面。

维护内容时，在中文字段下方填写同名的 `_en` 字段。共用资料只写一次。界面文字集中在 [translations.yml](_data/translations.yml)。不调用翻译服务。详见[双语维护说明](docs/CONTENT_GUIDE.md#中英文共用一套数据)。

## 加入 GitHub 组织

1. 登录 GitHub，把自己的 **GitHub 用户名**发给网站维护者，并索取网站源码仓库的链接。也可以提供 GitHub 账号中已验证的邮箱。组织所有者通过 **People → Invite member** 发出邀请，并安排网站仓库的访问权限。[GitHub 组织邀请说明](https://docs.github.com/en/organizations/managing-membership-in-your-organization/inviting-users-to-join-your-organization)
2. 用被邀请的账号登录，打开邀请邮件并接受邀请。如果组织要求双重验证（2FA），先在 GitHub 账号里启用它。邀请七天后过期，过期后可请维护者重发。
3. 打开网站源码仓库，确认能查看文件并从 `main` 创建分支。加入组织后如果仍看不到仓库或无法创建分支，请维护者核对你在该仓库的权限。只有读取权限且仓库允许 Fork 时，也可以在自己的 Fork 中修改，再向组织仓库提交 PR。[GitHub PR 说明](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request)

## 发起修改

每次从 `main` 建一个修改分支，把同一次更新的文字、数据和图片放进同一个 Pull Request（下文简称 PR）。

### 用 GitHub 网页操作

1. 在仓库的 **Code** 页面选择 `main`，打开分支下拉菜单，输入分支名（例如 `content/add-li-ming`），点击 **Create branch**，然后切换到该分支。[GitHub 创建分支说明](https://docs.github.com/en/pull-requests/how-tos/commit-changes/managing-branches-within-your-repository)
2. 修改已有文件时打开文件并点铅笔图标。新增资料时，从仓库根目录选择 **Add file → Create new file**，在文件名中输入完整相对路径，例如 `members/li-ming/profile.yml`，斜杠会创建子目录。选择 **Commit changes**，填写简短说明，提交到刚建的分支。[GitHub 编辑文件说明](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files) · [GitHub 新建文件说明](https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files)
3. 上传头像或新闻图时，先在同一分支打开目标目录，再选择 **Add file → Upload files**，选文件并提交。例如，先创建 `members/li-ming/profile.yml`，再进入 `members/li-ming/` 上传 `avatar.jpg`。[GitHub 上传文件说明](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
4. 打开 **Pull requests → New pull request**，将 `base` 设为 `main`，`compare` 设为自己的修改分支。确认差异后点击 **Create pull request** 进入填写界面。标题写明改动，例如「新增李明的团队资料」，正文写明涉及的栏目、资料来源或公开链接，以及已完成的核对。填写后点击 **Create pull request** 提交。[GitHub 创建 PR 说明](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request)

### 用 Git 在本地操作

从仓库 **Code → HTTPS** 复制实际地址，替换下面的 `ORG/REPO`。已经克隆过的成员可在现有仓库内从 `git switch main` 开始。

```bash
git clone https://github.com/ORG/REPO.git xq-lab-site
cd xq-lab-site
git switch main
git pull --ff-only
git switch -c content/add-li-ming
```

编辑文件后，用 `git status --short` 查看改动。下面以新成员的资料和头像为例，提交其他内容时替换为实际的文件路径和分支名。

```bash
git status --short
git add -- members/li-ming/profile.yml members/li-ming/avatar.jpg
git diff --cached --stat
git commit -m "新增李明的团队资料"
git push -u origin content/add-li-ming
```

推送后回到 GitHub，按网页步骤创建 PR。维护者提出修改意见时，继续提交到同一个分支，原 PR 会自动更新。[GitHub PR 说明](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request)

### 审核与上线

在 PR 的 **Files changed** 检查差异，在 **Checks** 查看构建结果。修改前后注意核对姓名与作者顺序、日期、链接和图片路径，确认邮箱、照片及其他个人信息可公开。需要预览页面时，可按下方的[本地运行](#本地运行)操作。

维护者审核后合并到 `main`。仓库配置 GitHub Pages 后，合并会触发发布工作流。等 **Actions** 中的部署成功，再到网站对应栏目查看。若构建日志显示 `invalid option: --url`，请把日志链接发给维护者核对 Pages 工作流。

## 添加研究成果

研究成果统一在 `achievement/` 下的分类 CSV 中维护。先在对应 CSV 搜索题名、DOI 或专利号，已有记录就更新原行。新增成果在文件末尾加一行，保留首行表头和列顺序。

| 成果类别 | 文件 | 主要填写项 |
| --- | --- | --- |
| 期刊论文 | [`achievement/journal-articles.csv`](achievement/journal-articles.csv) | 题名 `title`、作者 `authors`、年份 `year`、期刊 `venue`、`doi`、原文链接 `link`、关键词 `keywords` |
| 会议论文 | [`achievement/conference-papers.csv`](achievement/conference-papers.csv) | 同期刊论文，`venue` 填会议全称 |
| 发明专利 | [`achievement/patents.csv`](achievement/patents.csv) | 仅录入已授权发明。填写名称 `title`、发明人 `inventors`、授权公告号 `patent_number`、授权公告年月 `year` 和 `month`、详情 `link`、授权地区 `grant_region`。同族其他授权公告号填入 `related_grants`，以顿号分隔。 |
| 竞赛成果 | [`achievement/competitions.csv`](achievement/competitions.csv) | 作品或赛项 `title`、成员 `authors`、年份 `year`、赛事 `venue`、奖项 `award`、详情 `link` |
| 开源代码 | [`achievement/open-source-code.csv`](achievement/open-source-code.csv) | 项目名称 `name`、仓库链接 `link`。按行顺序展示在 Publications 页底部。 |

- `authors` 和 `inventors` 在同一格按署名顺序填写，用 ` | ` 分隔，例如 `张三 | 李四`。年份写四位数字，`month` 填 `1` 到 `12`，不确定时留空。
- `doi` 填 `10.…/…` 形式的裸 DOI，`link` 填可公开访问的完整网页地址。论文的 `id` 可留空。正式记录的 `example` 留空或填 `false`。
- `keywords` 按论文原文的作者关键词填写，保留原语言、拼写和顺序，用 ` | ` 分隔，例如 `mixed reality | robotic welding | virtual fixture`。无法核实时留空。
- 保留每列对应的逗号，字段内有逗号时用双引号包裹。Excel 保存时选 **CSV UTF-8（逗号分隔）**，用编辑器保存时沿用带 BOM 的 UTF-8。专利号按文本编辑，避免自动改写。

期刊论文格式示例，追加时只新增数据行：

```csv
title,authors,year,month,venue,doi,link,id,example,keywords
"Robot Learning, an Example",张三 | 李四,2026,9,示例期刊,10.0000/example,https://example.org/paper,,,robot learning | reinforcement learning
```

构建后到 `/publications/` 检查成果类型、作者顺序和链接。更多字段见[自动统计说明](docs/STATISTICS.md)。

## 添加或更新个人信息

1. 在 `members/` 搜索自己是否已有目录。首次添加时，用小写姓名拼音和连字符创建目录，例如 `members/li-ming/`。复制[成员资料模板](docs/member-profile.template.yml)，保存为目录内的 `profile.yml`。更新时直接编辑原文件。
2. 填写姓名、身份、入学或进站年份、公开邮箱和研究方向。`group` 可填 `postdoc`（博士后）、`doctoral`（博士）、`masters`（硕士）、`undergraduate`（本科）。在组成员写 `graduated: false`，年份用四位数字。
3. 将头像和可选背景图放在 `profile.yml` 同目录。配置中只填文件名，大小写与实际文件一致。文件名可用英文字母、数字、连字符和下划线。没有对应图片时可省略该字段。

| 图片 | 字段 | 推荐比例（宽 × 高） | 示例尺寸 | 显示位置 |
| --- | --- | --- | --- | --- |
| 成员头像 | `avatar` | **3:4 竖图** | 600 × 800 px | 卡片正面，建议保留头肩 |
| 学生卡片背景图 | `card_background` | **1:1 正方形** | 512 × 512 px | 卡片正面右上角，以 30% 不透明度显示 |

```yaml
name: "李明"
name_en: "Ming Li"
graduated: false
group: "doctoral"
degree: "博士"
entry_year: 2025
interests: ["强化学习", "机器人操作"]
interests_en: ["Reinforcement learning", "Robot manipulation"]
email: "li-ming@example.org"
avatar: "avatar.jpg"
avatar_alt: "李明"
avatar_alt_en: "Ming Li"
# card_background: "card-background.webp"  # 可选，同目录的正方形背景图
```

构建后到 `/people/` 检查身份、年级和头像。毕业时编辑原资料，将 `graduated` 改为 `true`，补充 `graduation_year` 和可公开的 `destination`，然后核对校友名单。指导教师资料由维护者在 `_data/faculty/` 管理。

## 添加新闻动态

打开 [_data/news.yml](_data/news.yml)，按下方格式新增一条 YAML 记录。日期、图片和原文链接只填一次。如有不同的英文报道，另填 `link_en`。页面按日期倒序展示。

```yaml
- date: "2026-11-20"
  title: "团队展示移动操作平台"
  title_en: "Lab Demonstrates a Mobile Manipulation Platform"
  summary: "团队在活动现场演示了移动操作平台。"
  summary_en: "The team demonstrated its mobile manipulation platform at the event."
  image: "/assets/images/news/20261120-robotics-demo.jpg"
  image_alt: "团队成员展示移动操作平台"
  image_alt_en: "Lab members demonstrating the mobile manipulation platform"
  link: "https://example.org/news/robotics-demo"
  source_language: "zh"
```

提交前核对 `/news/` 与 `/zh/news/`。若中英文分别链接到不同语言的报道，省略 `source_language`。

## 目录结构

```text
XQ Lab/
├── _config.yml、Gemfile、.gitignore
├── index.html                       # v6 首页，使用独立文档结构
├── research.md、people.md、publications.html、projects.md
├── news.md、alumni.md、contact.md、facilities.md、collaboration.md
├── members/                        # 成员资料和图片
├── achievement/                        # 论文、专利、竞赛和开源代码 CSV
├── _data/
│   ├── site.yml、research.yml
│   ├── projects.yml、news.yml
│   ├── partners.yml、platform_plaques.yml、outcome_showcase.yml
│   └── faculty/、core_members.yml
├── _layouts/
│   └── default.html、page.html、research-projects.html、team.html、contact.html、news.html、redirect.html
├── _includes/                      # 导航、页眉、页脚、数据列表与首页组件
├── assets/
│   ├── css/home.css、css/site.css、css/site-header.css、css/research-projects.css、css/team.css、css/contact.css
│   ├── js/home.js、js/site-header.js、js/outcomes.js、js/team-interests.js、js/photo-viewer.js、js/back-to-top.js
│   └── images/
└── docs/
    ├── CONTENT_GUIDE.md
    ├── HOMEPAGE_REPLACE.md
    ├── DEPLOYMENT.md
    ├── STATISTICS.md
    └── TEMPLATE_INTEGRATION.md
```

旧版研究方向配图、Logo、设计稿和参考图仍在 `assets/images/` 原路径。它们列在 `_config.yml` 的 `exclude` 下，不随站点发布。重新启用某张图片时，移除对应排除项，更新页面引用并重启构建。

## 本地运行

在此目录打开终端。Windows 可通过 [RubyInstaller](https://rubyinstaller.org/downloads/) 安装 Ruby+Devkit x64。优先尝试 Ruby 3.3.x，使本地 Ruby 系列与 [GitHub Pages 分支构建环境](https://pages.github.com/versions/) 一致。安装完成后重新打开终端，确认 `ruby -v` 和 `bundle -v` 可用。缺少 Bundler 时运行 `gem install bundler`。

```bash
bundle install
bundle exec ruby _scripts/jekyll serve --baseurl ""
```

浏览器打开 `http://127.0.0.1:4000/`。在首页检查研究方向、团队和活动相册，在新闻资讯页检查图文卡片。退出预览时按 Ctrl+C。修改 `_config.yml` 或 `_scripts/jekyll` 后重启预览。

只生成静态文件时运行 `bundle exec ruby _scripts/jekyll build`，输出到 `_site/`。用 `bundle exec ruby _scripts/jekyll serve --baseurl "/xq-lab"` 可模拟项目仓库前缀，访问 `http://127.0.0.1:4000/xq-lab/`。`/xq-lab` 为测试值，发布时使用实际仓库名。Pages 在本地可能提示缺少 GitHub 仓库元数据或网络连接，预览页面由本项目的 YAML 数据驱动。

## 更新和部署

- 导师资料由维护者在 `_data/faculty/` 管理。
- 团队页 `/people/` 读取 `members/*/profile.yml`（`graduated: false`），在指导教师区下方依次展示博士后、博士、硕士，各组按进站或入学年份倒序排列。无成员的分组自动隐藏。团队合照位于 `assets/images/team/`。
- 研究成果在 `achievement/` 下按类别维护。每份 CSV 每行一条成果。
- 联系页 `/contact/` 展示「加入我们」「校企合作」两张联系卡和办公地址。资料读取 `_data/site.yml` 的 `contact`，无联系人和邮箱的卡片自动隐藏。
- `/projects/` 转到 `/research/#projects`，`/alumni/` 有毕业成员时转到 `/people/#alumni`，否则转到 `/people/`。毕业成员资料由 `members/*/profile.yml`（`graduated: true`） 维护。模板来源和接入范围见 [模板整合核对](docs/TEMPLATE_INTEGRATION.md)。
- 按[内容维护手册](docs/CONTENT_GUIDE.md)更新 YAML、Markdown 和图片。栏目页会读取对应数据。标注为示例的记录在预览中可见，正式统计排除示例。
- 参阅[自动统计说明](docs/STATISTICS.md)填写成果字段。继续替换或调整首页时，可参阅[首页替换手册](docs/HOMEPAGE_REPLACE.md)。
- 确定 GitHub 仓库名与发布域名后，按[部署手册](docs/DEPLOYMENT.md)填写 `url` 和 `baseurl`。将本目录内的源文件放到选定仓库根目录后，在仓库的 Pages 设置中将发布来源设为 GitHub Actions。
