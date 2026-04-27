# ALIS Astro Site

Astro で作った株式会社往来情報サービスのサイトです。  
モバイルファースト、科技感、GitHub Pages 配置を前提にしています。

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

## GitHub Pages

- ワークフローは `.github/workflows/deploy.yml`
- `SITE_URL` と `BASE_PATH` は workflow から注入
