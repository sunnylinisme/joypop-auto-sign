# Joypop 每日自動簽到

GitHub Actions 與 Playwright，支援 Email 登入、會員核對、七天循環及 Telegram 通知。

## 建立自己的副本

1. 點選 Use this template → Create a new repository。
2. 建議選 Private，保護會員及執行紀錄。
3. 所有人自行設定帳密，不會取得作者的設定或歷史資料。

## 設定 Secrets

在副本 Settings → Secrets and variables → Actions → Secrets 新增 Repository secrets。

| 名稱 | 內容 |
|---|---|
| ACCOUNT | Joypop 登入 Email |
| PASSWORD | Joypop 專用密碼 |
| MEMBER_ID | 會員頁完整數字會員編號 |
| TELEGRAM_BOT_TOKEN | 自己的 TG Bot Token，選填 |
| TELEGRAM_CHAT_ID | 接收對話數字 ID，負號需保留，選填 |

Google 登入的會員請先在 Joypop 設定 Email 密碼，並確認是同一個會員。會員編號不符會停止。請勿把帳密寫入程式或 Issue。

## 測試與啟用

1. Actions → Joypop daily sign → Run workflow，勾選 offline_only 可先測試模擬網頁，不登入或領點。
2. 到 Settings → Secrets and variables → Actions → Variables 新增 JOYPOP_ENABLED，值為 true。預設沒有此變數，簽到停用。
3. Run workflow 勾選 read_only 可確認登入及會員，不領點或發 TG。
4. 取消 read_only 正式執行會真的簽到。JOYPOP_ENABLED 改為 false 可停用。

排程預設台灣時間 03:00、20:00。檔案 .github/workflows/daily.yml 使用 UTC，對應 Cron 為 0 19 * * * 和 0 12 * * *。GitHub 排程可能延遲或漏跑，公開專案長期無活動也可能被停用排程。

## 通知與結果

TG 兩項都未設定時略過通知。請先開啟 Bot 對話並按 Start。成功入帳會通知，已簽到及唯讀檢查不通知。失敗時通知失敗階段。若只填一項或金鑰失效，流程可能因通知而失敗，簽到仍可能已完成，請先查記錄。

Actions Summary 顯示遮罩帳號及會員編號前三碼，不把結果提交到儲存庫。公開副本的執行記錄可能公開，建議建立私人副本。

## 限制與更新

七天全完成但沒有 Today 時，重新載入確認後只點一次，核對第1天及餘額增加。提交結果不明時只重新查詢，不在同一次執行重送。不同裝置和工作流程沒有共用鎖，避免多套同時執行。網站改版及額外驗證可能需要人工處理。

副本不會自動取得範本的新修正。更新時比對差異並保留自己的設定。GitHub Actions 費用依帳戶方案與用量而定。

## 本機測試

需要 Node.js 22 與 Google Chrome。執行 npm ci --ignore-scripts --no-audit，再執行 npm test。
node joypop.cjs 是唯讀模式，node joypop.cjs --sign 允許正式簽到。帳密使用環境變數。

## 授權

ISC。本專案與 Joypop 官方無關，使用前請確認平台規範。
