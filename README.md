# 个人成长主页

一个用 Astro 和 Markdown 搭建的个人成长主页，用来记录生活、学习进展和阶段性思考，并在每个月做一次复盘。

## 本地运行

```bash
npm install
npm run dev
```

## 新增日常记录

1. 复制 `templates/new-post-template.md` 的结构。
2. 在 `src/content/posts/` 下新建一个 `.md` 文件。
3. 设置 `category` 为 `life`、`study` 或 `thinking`。
4. 写完后运行 `npm run build` 检查 frontmatter 是否正确。

## 新增月度回顾

1. 复制 `templates/monthly-review-template.md` 的结构。
2. 在 `src/content/reviews/` 下新建 `YYYY-MM.md`。
3. 设置 `month: "YYYY-MM"`。
4. 月报页面会自动聚合同月份的日常记录，并统计分类与标签。

## 发布到 GitHub Pages

仓库推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布 `dist/`。

上线前建议在 `astro.config.mjs` 中把 `site` 改成你的真实 GitHub Pages 地址。
