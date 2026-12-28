# Joypop 每日自動簽到｜公開範本使用教學

## 第一次使用 GitHub？從這裡開始

### [開啟「從零開始・中英文圖解教學」](docs/新手圖解教學.md)

從註冊帳號、Create a new repository 各欄位，到填帳密、測試及正式簽到，依序附中文說明與 GitHub 實際操作截圖。已熟悉 GitHub 的人可閱讀下方快速設定。

![GitHub 建立私人副本實際畫面（中文標註與箭頭）](docs/images/annotated-02.png)

[查看未標註原始截圖](docs/images/real-02-repository.jpg)

讓自己的 GitHub 專案每天檢查 Joypop 簽到，支援 Email 登入、會員核對、七天循環與 Telegram 通知。設定完成後，GitHub 雲端執行，不需要電腦保持開機。

**請先建立自己的私人副本，再填自己的設定。** 作者的帳密、Token、會員資料及 TG 設定不會隨範本提供。

[直接建立自己的副本](https://github.com/sunnylinisme/joypop-auto-sign/generate)

## 畫面是英文也能照著填

以下括號內中文是繁體中文操作說明，並非宣稱 GitHub 畫面有相同的官方繁中按鈕。英文保留畫面上的名稱，操作時找括號前的英文即可。Repository 在此指 GitHub 儲存庫，也就是本教學所稱的專案。

| 畫面英文 | 中文意思 | 操作方式 |
|---|---|---|
| Name | 設定名稱 | 原樣複製教學指定的英文大寫名稱，例如 ACCOUNT |
| Secret | 私密內容 | 填自己的 Email、密碼或 Token，不要填 ACCOUNT 等設定名稱 |
| Value | 變數的值 | 啟用開關填小寫 true |
| Add secret | 新增並儲存私密資料 | 每新增一項帳密按一次 |
| Add variable | 新增並儲存變數 | 新增啟用開關後按一次 |
| Update secret | 更新私密資料 | 修改已儲存的密碼或 Token |
| Save | 儲存 | 儲存畫面上的修改 |

**ACCOUNT、PASSWORD、MEMBER_ID、JOYPOP_ENABLED 等固定名稱不能翻成中文，也不要加空白。中文只用來說明欄位用途。**

例如新增登入帳號，Name 填 ACCOUNT，Secret 填自己的完整 Joypop Email，再按 Add secret。新增密碼時重新按 New repository secret，Name 填 PASSWORD，Secret 才填自己的密碼。兩項要分開新增。

## 1. 準備資料

| 必備資料 | 取得方式 |
|---|---|
| GitHub 帳號 | 使用自己的 GitHub 帳號登入 |
| Joypop Email 與密碼 | 確認能透過 Joypop 的 Email 登入 |
| Joypop 會員編號 | 登入 Joypop 後，從會員頁確認完整數字編號 |

原本使用 Google 登入的人，請先在 Joypop 設定自己的 Email 登入密碼。確認 Email 登入和 Google 登入是同一個會員，並使用該會員編號。

Telegram 是選用功能，暫時不設定也能簽到。

## 2. 建立私人副本

1. 登入自己的 GitHub 帳號。
2. 使用頁首的「直接建立自己的副本」連結開啟建立頁面。若已在 Create a new repository 頁面，直接繼續填寫。從範本首頁進入的另一種方式請看圖解教學，兩種方式擇一即可。
3. Owner（擁有者） 選自己的帳號。
4. Repository name（專案名稱） 自訂，例如 joypop-checkin。
5. Visibility（可見範圍） 選 **Private（私人）**。
6. 按 **Create repository（建立專案）**。
7. 等待副本檔案與工作流程初始化完成，再進入 Actions（工作流程與執行紀錄）。若立刻出現 workflow not found 或 404，稍候重新整理，確認左側已出現 Joypop daily sign 後再執行。

後續所有設定都在「自己的新專案」操作。請核對網址是自己的帳號及專案名稱。

若找不到 Use this template（使用此範本），先確認已登入，並使用電腦瀏覽器或手機的桌面版網站。

## 3. 新增帳密 Secrets（私密資料）

在自己的副本開啟：

**Settings（設定） → Secrets and variables（私密資料與變數） → Actions（工作流程與執行紀錄） → Secrets（私密資料） → New repository secret（新增專案私密資料）**

每一項都分別新增。Name（設定名稱）照下表原樣複製，Secret（私密內容）填自己的資料。

| Name（設定名稱，原樣複製） | Secret（私密內容，填自己的資料） | 必填 |
|---|---|---|
| ACCOUNT | Joypop 登入 Email | 是 |
| PASSWORD | Joypop 登入密碼 | 是 |
| MEMBER_ID | 完整數字會員編號 | 是 |
| TELEGRAM_BOT_TOKEN | 自己的 Telegram Bot Token | 選填 |
| TELEGRAM_CHAT_ID | 接收對話的數字 ID，包含原有負號 | 選填 |

每次填完按 **Add secret（新增並儲存私密資料）**，再新增下一項。請勿在程式碼、README、Issue 或聊天截圖裡公開密碼和 Token。

Secrets（私密資料） 儲存後無法從 GitHub 頁面讀回原值，忘記時直接更新該 Secret。更換 Joypop 密碼後，也要更新 PASSWORD。

## 4. 先跑離線測試

1. 進入 **Actions（工作流程與執行紀錄）**。如果 GitHub 要求啟用 Actions（工作流程與執行紀錄），依畫面啟用。
2. 左側選 **Joypop daily sign**。
3. 點 **Run workflow（執行工作流程）**，Branch（分支） 選 main。
4. 只勾選 **offline_only（僅執行模擬測試）**。畫面也可能直接顯示中文說明「僅執行模擬測試」。
5. 按綠色 **Run workflow（執行工作流程）**。
6. 等待工作完成，點開執行紀錄確認為綠色。

這一步只用模擬網頁驗證程式，不會登入 Joypop、不會領點或發 TG。通過仍需下一步驗證真實帳號。

## 5. 啟用並測試真實帳號

先到：

**Settings（設定） → Secrets and variables（私密資料與變數） → Actions（工作流程與執行紀錄） → Variables（一般變數） → New repository variable（新增專案變數）**

| Name（設定名稱） | Value（變數的值） |
|---|---|
| JOYPOP_ENABLED | true |

Value 欄位只填 true，四個小寫英文字母，不加引號、空白或中文。

填好後按 Add variable（新增並儲存變數）。注意這一項在 Variables（一般變數）分頁，與前面的 Secrets（私密資料）不同。

新增後，正式自動排程便會啟用。請在帳密已填妥時操作，排程若在此時觸發，也可能正式簽到。

回到 **Actions（工作流程與執行紀錄） → Joypop daily sign → Run workflow（執行工作流程）**：

1. Branch（分支） 選 main。
2. 取消 offline_only（僅執行模擬測試）。
3. 勾選 **read_only（唯讀檢查，不簽到）**。畫面也可能直接顯示「唯讀診斷，不簽到或發通知」。
4. 按 Run workflow（執行工作流程）。

這次會登入、核對會員及讀取卡片，不點擊簽到或發 TG。成功後點開 Summary（結果摘要），確認遮罩帳號及會員編號是自己的。

## 6. 執行第一次正式簽到

再次點 **Run workflow（執行工作流程）**，Branch（分支） 選 main，兩個選項都不要勾選，再執行。

**這次會真的領取可領的簽到點數。** 若今天已領取，就顯示「今天已簽到」，不重複領取。

| Run workflow（執行工作流程） 選項 | 行為 |
|---|---|
| offline_only（僅執行模擬測試）勾選 | 僅執行模擬測試 |
| 只勾 read_only（唯讀檢查） | 登入並讀取狀態，不領點 |
| 兩項都不勾 | 正式簽到，需已啟用 JOYPOP_ENABLED |

## 7. 自動排程與執行紀錄

預設台灣時間每天 **03:00、20:00** 執行。每天都會查網站狀態，已簽到即略過。

| 台灣時間 | daily.yml 中的 UTC Cron |
|---|---|
| 03:00 | 0 19 * * * |
| 20:00 | 0 12 * * * |

要改時間，在自己的副本編輯 .github/workflows/daily.yml 並 Commit 到 main，台灣時間需減 8 小時換算 UTC。

GitHub Cron 可能延遲數小時或漏跑，設定了時間不代表準時開始。公開專案長期沒有活動也可能停用排程。需要較固定的觸發時段，可以另外使用 Home Assistant／Node-RED 呼叫 workflow_dispatch；這屬於進階設定，需要另行建立自己的 GitHub Token。

在 Actions（工作流程與執行紀錄） 執行列表中：

| 標示 | 意義 |
|---|---|
| Scheduled | GitHub 內建排程觸發 |
| Manually run | 網頁手動執行或外部 API 觸發 |
| Queued | GitHub 已接受，等候執行器 |
| In progress | 執行中 |
| 綠色成功 | 流程成功，仍要看 Summary（結果摘要） 是新領點還是已簽到 |
| 紅色失敗 | 開啟該次執行，查看失敗階段 |
| Skipped | 工作被條件略過，先核對啟用變數和選項 |

Summary（結果摘要） 會顯示遮罩信箱、會員編號前三碼和結果。本公開範本不會把結果提交成 STATUS.md，請以 Actions（工作流程與執行紀錄） Summary（結果摘要） 與 TG 為準。

## 8. Telegram 通知（選用）

已有 Bot 的人，可直接用自己的 Bot Token 和 Chat ID，填入第 3 步兩項 TG Secrets（私密資料）。

尚未建立 Bot，可在 Telegram 向官方 **@BotFather** 建立 Bot，取得 Token。再開啟自己建立的 Bot 對話並按 Start，取得自己的接收對話 Chat ID 後設定。群組 ID 若含負號必須保留，Bot 也必須有在該群組傳訊的權限。

請使用自己的 Bot，勿向陌生人提供 Token。取得 Chat ID 時也不要把 Token 貼到公開網站或 Issue。

| 執行結果 | 通知 |
|---|---|
| 核對點數入帳成功 | 發送簽到進度、點數、餘額與明日獎勵 |
| 今天已簽到 | 不重複通知 |
| 唯讀或離線測試 | 不通知 |
| 登入、會員核對或簽到異常 | 發送失敗階段 |
| TG 兩項皆未設定 | 略過通知 |

若只填一項或 Token 失效，通知可能造成流程失敗，但簽到本身可能已完成。先查執行紀錄，避免反覆重跑。

## 9. 多帳號使用

目前一個副本對應一組帳號。要使用多個帳號，就重複建立不同私人副本，例如 joypop-account-1 和 joypop-account-2，各自設定 Secrets（私密資料） 與 JOYPOP_ENABLED。

TG 可以共用同一個接收對話，通知會顯示遮罩帳號。不同專案及 Chrome 套件沒有共用鎖，避免同一帳號同時啟用多套簽到。請確認多帳號使用符合 Joypop 平台規範。

## 10. 常見問題

| 問題 | 檢查方式 |
|---|---|
| 點分享連結出現 404 | 使用本公開範本網址，名稱沒有 private；建立副本前先登入 GitHub |
| Use this template（使用此範本） 無法使用 | 請記下錯誤原文，確認帳號可以建立專案，並試用頁首直接建立連結 |
| 找不到 Run workflow（執行工作流程） | 確認在自己的副本、選中 Joypop daily sign、預設分支為 main，且有寫入權限 |
| 工作被略過 | JOYPOP_ENABLED 應在 Variables（一般變數），值必須是小寫 true；離線測試可不開啟此變數 |
| 登入失敗 | 確認 Email 登入密碼有效，Google 登入成功不代表 Email 密碼已設定 |
| 會員編號不符 | 確認 Email 與會員編號屬於同一個帳號 |
| 未辨識每日簽到卡片 | 可能是網頁載入、平台改版或驗證問題，請保留時間和失敗階段，不要公開帳密 |
| 七天結束後無 Today | 已支援全七天完成的循環過渡狀態，送出後核對第 1 天及餘額增加 |
| 已簽到但沒 TG | 這是預設行為，不會重複通知 |
| 第一次有紅色錯誤，更新後還在 | 歷史失敗紀錄會保留，查看最新一次執行結果 |
| 想暫停簽到 | 將 JOYPOP_ENABLED 改為 false；日後改回 true 可恢復 |
| 要回報問題 | 提供日期、觸發方式、失敗階段及已遮罩截圖，切勿提供 Secret |

## 副本實測紀錄

2026/12/28 使用 Use this template（使用此範本） 對應的 GitHub 範本建立功能建立全新私人副本，驗證 Secrets（私密資料） 與 Variables（一般變數） 均為空。建立初期曾出現工作流程尚未註冊的暫時 404，初始化完成後可正常執行。副本雲端離線測試成功，未啟用時工作正確略過；啟用但缺少帳密時，在「檢查設定」停止，未登入或領點。驗收後已將副本 JOYPOP_ENABLED 設回 false。

本機模擬或離線測試不代表每位使用者的真實帳號都能登入，仍須依第 5 步自行核對會員。

## 更新與限制

建立副本後不會自動取得範本更新。更新前比對差異，保留自己的排程和設定。請勿直接公開自己的私人副本。

簽到送出前會重新核對卡片，單次執行遇到結果不明只重查、不再點擊。網站變更、人機驗證及額外驗證仍可能需要人工處理。

GitHub Actions（工作流程與執行紀錄） 費用依帳戶方案、執行時間及用量而定，請確認自己的額度。

## 開發者本機測試

需要 Node.js 22 與 Google Chrome。執行 npm ci --ignore-scripts --no-audit，再執行 npm test。
node joypop.cjs 為唯讀模式，node joypop.cjs --sign 允許正式簽到。帳密透過環境變數提供。

## 參考文件與授權

- [GitHub 建立範本副本](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)
- [GitHub 手動執行工作流程](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/manually-run-a-workflow)
- [GitHub 排程事件與限制](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)

ISC License。本專案與 Joypop 官方無關，使用前請確認平台規範。
