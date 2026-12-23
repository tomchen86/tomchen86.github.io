# tomchen.dev — 邊做邊學 Next.js

這是新的學習版本，使用 Next.js App Router、React 和 TypeScript。
網站：[tomchen.dev](https://tomchen.dev/)。推送到 `main` 後，由 GitHub Actions 自動建置並發布到 GitHub Pages。
舊版 React 原始碼保留在 [Git 歷史](https://github.com/tomchen86/tomchen86.github.io/tree/6f157e5cec22ae3b16317126d3e6a91e842c6531)，舊網站發布內容保留在 `gh-pages`。

## 啟動

建議使用 Node.js 24（`.nvmrc` 已指定）。第一次安裝依賴：

```sh
npm ci
```

啟動開發伺服器：

```sh
npm run dev
```

開啟終端機印出的 Local 網址。修改檔案並儲存，畫面會自動更新。

## 第一課：把文字變成畫面

先只打開 `app/page.tsx`，其他設定檔可以稍後再看。

```tsx
const name = "Tom";
```

`const` 宣告一個變數；這裡的 `name` 存著字串 `"Tom"`。
下面的 `{name}` 把這個值放到畫面裡。React 中這種像 HTML 的寫法叫 JSX。
`Home` 是回傳這段畫面的函式，也就是一個 React 元件。

你的練習：

1. 把 `name` 改成你想顯示的名字，保留外面的引號。
2. 把 `introduction` 改成一句自己的介紹。
3. 儲存，確認瀏覽器中的名字和介紹一起更新。

想一想：如果把畫面中的 `{name}` 改成 `name`，會顯示什麼？
先預測，再試試看，最後改回來。

## 之後需要時再看

| 檔案 | 用途 |
| --- | --- |
| `app/page.tsx` | `/` 首頁的內容 |
| `app/globals.css` | 顏色、字體與間距 |
| `app/layout.tsx` | 全站外層結構、語言與瀏覽器分頁標題 |
| `next.config.ts` | 設定靜態匯出，供 GitHub Pages 發布 |
| `public/` | 原樣複製到網站的靜態檔案 |
| `.github/workflows/deploy.yml` | 推送到 `main` 時，自動建置與發布網站 |

檢查 TypeScript：`npm run typecheck`。
產生靜態網站：`npm run build`，結果在 `out/`。
`node_modules/`、`.next/` 和 `out/` 都不提交到 Git。

## 更新線上網站

1. 修改首頁，在 `npm run dev` 的預覽確認效果。
2. 執行 `npm run build`，確認可以建置。
3. 在 `main` 提交並推送修改，例如只修改了 `app/` 裡的檔案時：

```sh
git add app/
git commit -m "Update my projects"
git push
```

GitHub Actions 會使用 `.nvmrc` 指定的 Node.js 版本，執行 `npm ci` 安裝鎖定版本的套件，再執行 `npm run build`，最後把 `out/` 上傳並部署到 GitHub Pages。

可在 [Actions](https://github.com/tomchen86/tomchen86.github.io/actions/workflows/deploy.yml) 查看部署進度或手動重新部署。GitHub Pages 的發布來源設為 GitHub Actions，自訂網域為 `tomchen.dev`，HTTPS 已啟用。`public/CNAME` 也保留相同網域。

本機儲存檔案只更新本機預覽；推送到 `main` 才會更新線上網站。

參考：[Next.js 安裝文件](https://nextjs.org/docs/app/getting-started/installation)、[靜態匯出](https://nextjs.org/docs/app/guides/static-exports)。
