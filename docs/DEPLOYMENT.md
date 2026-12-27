# GitHub Pages 部署

同一个 Pages 站点提供默认英文版与 `/zh/` 中文版。将项目目录内的源码放到仓库根目录，包括隐藏的 `.github`。工作流在一次构建中生成两种语言，运行 `ruby _scripts/check_languages.rb _site` 检查导航、语言切换和跳转页，通过后发布同一个站点。若有仓库路径，检查命令末尾追加路径，例如 `/xq-lab`。

## 配置站点地址

在 `_config.yml` 中填写 `url` 和 `baseurl`。`url` 使用带协议的站点域名，末尾省略斜杠。`baseurl` 记录域名之后的站点路径前缀，有路径时以斜杠开头并省略末尾斜杠。下表的域名与仓库名均为演示值。

| 场景 | 访问地址 | `url` | `baseurl` |
| --- | --- | --- | --- |
| 个人或组织主页仓库 `owner.github.io` | `https://owner.github.io/` | `https://owner.github.io` | `""` |
| 普通项目仓库 `xq-lab` | `https://owner.github.io/xq-lab/` | `https://owner.github.io` | `/xq-lab` |
| 项目直接绑定到实验室的自定义域名 | `https://lab.example.org/` | `https://lab.example.org` | `""` |

若项目继承了个人或组织主页的自定义域名，通常仍带有项目仓库路径，按实际 Pages 地址填入 `baseurl`。[GitHub 的自定义域名说明](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)

## 使用 GitHub Actions 发布

1. 用获准公开的资料替换示例，并在 `_data/site.yml` 将 `show_examples` 改为 `false`。
2. 运行 `bundle exec ruby _scripts/jekyll build` 验证本地构建。追加 `--baseurl /xq-lab` 可核对项目仓库前缀。
3. 将 `XQ Lab` 目录内的源文件放到目标 GitHub 仓库根目录，包括 `.github/` 和 `_scripts/`。本地构建产物位于 `_site/`。
4. 在仓库的 Settings → Pages → Build and deployment 中选择 GitHub Actions。合并到 `main` 后，工作流根据 Pages 地址构建并发布。若发布分支使用其他名称，同步修改工作流的触发分支。[GitHub Pages 发布来源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 自定义域名和 HTTPS

1. 确定具体域名后，按 GitHub 提供的 DNS TXT 记录验证域名所有权。在仓库 `Settings → Pages → Custom domain` 填写域名。[验证域名](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
2. 在 DNS 服务商处配置记录。子域名通常用 CNAME 指向 `owner.github.io`，目标只含主机名。顶级域名按 GitHub 的最新说明配置 A、AAAA、ALIAS 或 ANAME 等可用记录。[域名和 DNS 配置](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
3. 等待 GitHub 确认 DNS 并签发证书，再开启 `Enforce HTTPS`。将 `url` 与 `baseurl` 更新到最终地址，验证页面、外链资源和自有资源均通过 HTTPS 加载。[GitHub Pages HTTPS 说明](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
