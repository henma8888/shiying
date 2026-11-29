# 拾影

貼上公開 Instagram 或 Threads 連結。頁面會檢查有冇相片或影片，顯示數量同細預覽，唔會自動下載。「貼上並下載」或者預覽下面嘅「下載」先會儲存。多過一個檔會逐個儲存，唔會合成 zip。完成之後會顯示「已下載」。

網址：<https://henma8888.github.io/shiying/>

只保存你有權保存嘅公開貼文。私人帳號、限時動態、已刪除，同未滿 21 歲先睇到嘅內容，都下載唔到。呢個網頁唔會問你 Instagram 密碼。

## 用 GitHub Pages 打開

Repo 已經包含建置好嘅 `docs/`。喺 GitHub：

1. 打開 **Settings → Pages**
2. **Build and deployment** 揀 **Deploy from a branch**
3. Branch 揀 `main`，folder 揀 `/docs`
4. 儲存之後，用上面個網址打開

呢個專案唔用 GitHub Actions 部署。更新網站就係改完再行 `npm run build`，將 `docs/` 一併提交去 `main`。

## 點用

1. 喺 Instagram 或 Threads 打開一則公開貼文，撳分享，複製連結。
2. 打開拾影。撳「貼上」會讀剪貼簿、清走輸入框，然後只檢查同預覽。撳「貼上並下載」會讀剪貼簿、清走輸入框、檢查，再逐個儲存。
3. 如果已經檢查完但未下載，撳預覽上面嘅「下載」。
4. 「清除」會清走連結、預覽同狀態。
5. iPhone 撳「貼上」或「貼上並下載」時，系統會再彈一次「貼上」確認。呢個係 Safari 讀剪貼簿嘅系統畫面，網頁消唔到。

Chrome 同 Edge 第一次會問你確認「下載項目」。檔案之後會放入入面嘅「拾影」資料夾（下載項目/拾影），之後同一部瀏覽器唔使再問。Android Chrome 唔會開呢個子資料夾，撳「下載」會彈出系統畫面，喺嗰度儲存檔案。Safari 同 iPhone 會逐個下載去預設嘅「下載項目」或「檔案」。影片預覽用瀏覽器自己嘅控制列，格高維持細，闊度鋪滿內容。

Chrome 或 Edge 可以將拾影安裝到桌面：網址列有安裝圖示，又或者頁面底部出現「安裝到桌面」。裝好之後會用自己嘅視窗打開。Android 同 iPhone 可以用「加入主畫面」。呢個掣只會喺瀏覽器真係可以安裝嗰陣先出現。

## 本地開發

```bash
npm install
npm run dev
npm test
npm run build
```

`npm run dev` 會喺 <http://localhost:5173/shiying/> 開預覽。`npm run build` 會將靜態網站輸出去 `docs/`，base path 係 `/shiying/`，對應上面個 Pages 網址。

## 限制

呢個係靜態網站，冇一部長開嘅私人伺服器。

- **Instagram** 會先問公開嘅 Cobalt 實例。佢而家對好多連結回空，所以會再讀 Instagram 公開 embed 頁（經 `https://r.jina.ai/`）。官方 `api.cobalt.tools` 有機器人驗證，呢個網頁冇用佢。
- **Threads** 讀公開貼文頁。如果嗰邊被擋，公開相片會再用 `https://api.microlink.io/` 嘅預覽圖。媒體檔喺 Instagram CDN，瀏覽器可以直接下載。
- 以上兩個都係外人維護嘅公開服務。佢哋限流、關閉或者改規則，拾影就會跟住失敗，頁面會寫明係限流、要登入，定係連線失敗。
- 有啲公開單張相片，未登入嘅接口根本唔會交檔案出嚟。呢種情況會話你未登入搵唔到，而唔會假裝成「暫時無回應」。
- 私人帳號、限時動態、精選動態、已刪除，同有年齡限制（未滿 21 歲）嘅內容，下載唔到。
- 短時間內查太多，Cobalt、Instagram 或 Threads 都會叫你等一陣。
