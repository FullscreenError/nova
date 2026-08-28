# MINGRI HEALTH 公司官网

React + Vite 单页公司官网，围绕配方研发、自有生产、OEM/ODM、
自有品牌和国际贸易交付组织内容。

## 启动

```bash
npm install
npm run dev
```

打开终端显示的本地地址即可预览。页面中的公司名、人物资料、联系方式与项目数据目前为占位内容，可在 `src/main.jsx` 中集中替换。

## Cloudflare Pages 联系表单

在 Pages 项目的环境变量中配置：

- `RESEND_API_KEY`：Resend API Key
- `CONTACT_FROM_EMAIL`：已在 Resend 验证域名下的发件地址
- `CONTACT_TO_EMAIL`：接收询盘的邮箱

部署后，Pages Function 会在 `/api/contact` 接收表单并通过 Resend 发信。
