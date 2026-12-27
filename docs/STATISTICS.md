# 网页自动统计

## 首页在读研究生

构建时读取 `members/*/profile.yml`，筛选 `graduated: false` 的成员。`group` 取值为 `doctoral` 或 `masters` 的记录分别计入博士生、硕士生。学位字段 `degree` 用于毕业成员卡片。国际学生与其他在读成员采用相同的统计口径。

## 研究成果

`/publications/` 按正式记录统计总数和四类成果。开源代码在页尾单独展示，不计入这四类成果的统计。每份 CSV 首行为列名，后续每一非空数据行代表一条成果。请勿重复登记。

| 类别 | 数据文件 |
| --- | --- |
| 期刊论文 | `achievement/journal-articles.csv` |
| 会议论文 | `achievement/conference-papers.csv` |
| 发明专利 | `achievement/patents.csv` |
| 竞赛成果 | `achievement/competitions.csv` |

列表按年份和月份倒序展示，缺少月份的记录排在同年末尾。每次显示五条，可继续加载。没有记录的类别仍在统计中显示 0，但不会生成空的筛选按钮。关键词在对应成果下展示。

常规统计排除 `example: true`。开启示例展示且缺少正式记录时，页面会标注示例统计。填写说明见[内容维护手册](CONTENT_GUIDE.md)。

## 验证更新

运行 `bundle exec ruby _scripts/jekyll serve`，核对首页在读人数、团队页分组及研究成果页各类数量。新增或修改记录后重新构建即可，无需维护额外的统计文件。
