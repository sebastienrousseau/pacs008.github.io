---
title: "ISO 20022 詞彙表 | pacs008"
description: Definitions of key ISO 20022 and payment messaging terms used in pacs.008 and related messages. Covers SWIFT, CBPR+, IBAN, BIC, settlement methods, and...
lang: zh-TW
layout: page
date: "2026-07-27"
name: pacs008
short_name: pacs008
start_url: /
display: standalone
background_color: "#ffffff"
theme_color: "#084a53"
lastUpdated: true
image: https://cloudcdn.pro/pacs008/v1/icons/512x512.webp
---

# ISO 20022 詞彙表

Key terms, abbreviations, and technical concepts used across ISO 20022 pacs messages and this site.

## A

**ACH** — 自動清算所。處理金融機構之間批次電子支付的網路。

**AdrLine** — 地址行。ISO 20022 郵政地址結構中的自由文字地址欄位。最多 7 行，每行 70 個字元。2026 年 11 月前將被 CBPR+ 結構化地址元素取代。

**ACCP** — 客戶檔案已接受。pacs.002 狀態碼，表示前置檢查（語法、客戶檔案）已通過。

**ACSC** — 結算已完成。pacs.002 狀態碼，確認付款方帳戶的結算已完成。

**ACSP** — 結算進行中。pacs.002 狀態碼，表示所有檢查已通過且結算正在進行。

## B

**BAH** — 業務應用標頭（head.001）。標準化信封，封裝 ISO 20022 業務報文以透過 SWIFT 傳輸。包含路由資訊、報文定義識別和傳送方/接收方 BIC。

**BIC** — 業務識別代碼（ISO 9362）。8 或 11 個字元的代碼，唯一識別一家金融機構。格式：BBBBCCLL（銀行代碼 + 國家 + 位置），可選 BBB 分支代碼。

## C

**CBPR+** — 跨境支付與報告 Plus。SWIFT 將跨境支付報文從 MT 遷移到 ISO 20022 的計畫。2023 年 3 月上線。

**CdtTrfTxInf** — 貸記轉帳交易資訊。pacs.008 中交易級別的主要構建塊，包含支付詳情、參與方、金額和匯款資訊。

**ChrgBr** — 費用承擔方。指定誰支付交易費用。取值：DEBT（付款方）、CRED（收款方）、SHAR（共擔）、SLEV（服務級別，僅 SEPA）。

**CLRG** — 清算系統結算。透過 TARGET2、EURO1 或 CHIPS 等清算系統進行資金結算的方式。

**COVE** — 備付方式結算。透過獨立的 pacs.009 備付款處理代理行間融資，同時 pacs.008 直接承載客戶資料的結算方式。

**CSM** — 清算和結算機制。處理和結算參與機構間支付指令的基礎設施。

## D

**Dbtr** — 付款方。欠款並發起支付的一方。在 pacs.008 中，Dbtr 元素包含付款方姓名、郵政地址、識別和居住國。

**DbtrAgt** — 付款方代理。服務付款方帳戶並傳送 pacs.008 指令的金融機構。

## E

**E2E ID** — 端到端識別（EndToEndId）。由發起方分配的參考號，在支付鏈中所有代理之間必須保持不變。用於客戶級別的可追溯性。

**EPC** — 歐洲支付委員會。管理 SEPA 貸記轉帳和直接借記支付方案規則手冊的機構。

## F

**FI** — 金融機構。參與支付清算和結算的銀行或其他機構。

**FIToFI** — 金融機構到金融機構。描述 pacs 報文運作的銀行間域。

## G

**gpi** — 全球支付創新。SWIFT 推動更快速、更透明的跨境支付的舉措。透過雲端 Tracker 使用 UETR 進行端到端追蹤。

**GrpHdr** — Group Header。pacs 報文中的報文級別中繼資料區塊。包含 MsgId、CreDtTm、NbOfTxs、結算資訊和支付類型資訊。

## H

**Hybrid address** — 混合地址。結合結構化元素（StrtNm、TwnNm、Ctry）和非結構化 AdrLine 元素的郵政地址格式。在 2026 年 11 月結構化地址截止日期之前的過渡期內允許使用。

## I

**IBAN** — 國際銀行帳號（ISO 13616）。用於跨境和境內支付的標準化帳號格式。使用 ISO 7064 Mod 97-10 校驗和進行驗證。

**INDA** — 被指令代理結算。在被指令代理的帳簿上結算的方式，付款方代理在該代理處持有 nostro 帳戶。

**INGA** — 指令代理結算。在指令代理的帳簿上結算的方式，被指令代理在該代理處持有 nostro 帳戶。

**InstrId** — 指令識別。支付鏈中相鄰代理之間的點對點參考。每一跳可能更新。

**IntrBkSttlmAmt** — 銀行間結算金額。指令代理和被指令代理之間以結算貨幣結算的金額。

**ISO 20022** — 金融機構之間電子資料交換的國際標準。為支付、證券、貿易融資和其他金融領域定義通用資料模型和基於 XML 的報文格式。

## L

**LEI** — 法人實體識別（ISO 17442）。20 位字母數字代碼，唯一識別參與金融交易的法人實體。用於參與方的 OrgId/LEI 和代理的 FinInstnId/LEI。

## M

**MsgId** — 報文識別。報文信封的唯一識別，由傳送代理分配。在支付鏈的每一跳更新。

**MT** — 報文類型。SWIFT 的傳統報文格式（例如 MT103 用於客戶貸記轉帳，MT202 用於金融機構轉帳）。正被 ISO 20022 MX 報文取代。

**MX** — SWIFT 使用的 ISO 20022 XML 報文格式。MX 報文在 CBPR+ 下取代 MT 報文用於跨境支付。

## N

**NbOfTxs** — 交易筆數。Group Header 中的元素，表示報文包含多少筆單獨交易。

## P

**pacs** — 支付清算和結算。涵蓋銀行間支付報文的 ISO 20022 業務域。

**pacs.002** — 金融機構間支付狀態報告。報告早期支付指令的處理狀態（已接受、已拒絕、待處理、已結算）。

**pacs.003** — 金融機構間客戶直接借記。在銀行間承載客戶直接借記指令，用於資金收取。

**pacs.004** — 支付退回。當支付無法入帳時，將已結算的資金沿支付鏈返回。

**pacs.007** — 金融機構間支付撤銷。從原始傳送方沿鏈條正向撤銷支付指令。

**pacs.008** — 金融機構間客戶貸記轉帳。客戶貸記轉帳的主要銀行間報文。取代 MT103。

**pacs.009** — 金融機構貸記轉帳。銀行為自身帳戶之間轉移資金。涵蓋融資、備付款和流動性管理。取代 MT202/MT202COV。

**pacs.010** — 金融機構直接借記。允許一家銀行根據雙邊協議對另一家銀行的自有帳戶進行借記。

**pacs.028** — 金融機構間支付狀態請求。當未收到 pacs.002 更新時，主動請求早期支付的狀態。

**pain** — 支付發起。涵蓋客戶到銀行報文的 ISO 20022 業務域（例如 pain.001 用於貸記轉帳發起）。

**PII** — 個人可識別資訊。可以識別個人身分的資料。pacs008 在結構化日誌中對 PII 進行遮蔽處理。

**PstlAdr** — 郵政地址。pacs 報文中參與方使用的地址結構。支持結構化（StrtNm、TwnNm、Ctry）和非結構化（AdrLine）格式。

## R

**RJCT** — 已拒絕。pacs.002 狀態碼，表示支付已被拒絕。

**RmtInf** — 匯款資訊。pacs.008 中承載的支付參考資料。支持非結構化（自由文字，最大 140 字元）和結構化（單據參考、金額、收款方參考）格式。

**RTGS** — 即時全額結算。交易逐筆即時結算的支付系統（例如 TARGET2、Fedwire、CHAPS）。

## S

**SCT** — SEPA 貸記轉帳。由 EPC 管理的歐元貸記轉帳方案，使用 pacs.008。

**SCT Inst** — SEPA 即時貸記轉帳。SCT 的即時支付變體，10 秒內完成結算。

**SDD** — SEPA 直接借記。由 EPC 管理的歐元直接借記方案，使用 pacs.003。

**SEPA** — 單一歐元支付區。涵蓋 36 個歐洲國家歐元計價貸記轉帳、直接借記和卡支付的支付整合倡議。

**SLEV** — 服務級別。SEPA 強制使用的費用承擔代碼。意為費用遵循方案規則，不從轉帳金額中扣除。

**STP** — 直通處理。端到端自動化支付處理，無需人工干預。

**SttlmMtd** — 結算方式。定義銀行間結算如何進行：CLRG（清算系統）、INDA（被指令代理）、INGA（指令代理）或 COVE（備付款）。

## T

**TxId** — 交易識別。由第一個指令代理分配的銀行間參考。後續代理不得修改。

## U

**UETR** — 唯一端到端交易參考。由付款方代理產生的 UUID v4 識別符，在支付的所有環節中保持不變，用於 gpi 追蹤。

## X

**XSD** — XML 架構定義。定義 ISO 20022 XML 報文結構、元素和資料類型的正式架構。

**XXE** — XML 外部實體。XML 解析中的安全漏洞。pacs008 使用 defusedxml 防止 XXE 攻擊。

## 參考資料

- [ISO 20022 報文定義目錄](https://www.iso20022.org/iso-20022-message-definitions)
- [ISO 20022 外部代碼集](https://www.iso20022.org/external_code_list.page)
- [SWIFT CBPR+ 標準計畫](https://www.swift.com/standards/iso-20022)

