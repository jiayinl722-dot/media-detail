# 媒资审核原型 (Media Audit Prototype)

React + Vite + Antd 前端原型，审核/媒资操作日志接入 Supabase 真实数据库（含 `video_id` 字段）。

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:5173 （或终端提示的端口）。

## Supabase 配置

日志数据读取自 Supabase（只读，已配置 RLS 匿名 SELECT 策略）。需要在 `.env` 配置：

```
VITE_SUPABASE_URL=https://tsnjmvbfudwqfxxtgsaw.supabase.co
VITE_SUPABASE_ANON_KEY=<你的 anon public key>
```

> `.env` 已在 `.gitignore` 中，不会随仓库提交。CloudStudio 部署时需自行在环境变量中配置（或在工作空间内创建 `.env`）。

表结构：`audit_logs` / `media_logs`，字段：`id, bundle_id, video_id, user_id, changed_to, created_at`。

## 部署到 CloudStudio

1. 在 CloudStudio 控制台导入本仓库（Git 导入或上传目录）。
2. 工作空间终端执行：
   ```bash
   npm install
   npm run build
   npx serve dist
   ```
   或开发预览：`npm run dev -- --host`
3. 在 CloudStudio「端口/预览」面板开启该端口的**公开访问**，获得可访问链接。

未配置 Supabase 环境变量时会自动回退到内置 Mock 数据，页面仍可正常预览。
