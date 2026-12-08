---
title: "pacs.003.001.09 | การหักบัญชีลูกค้าระหว่างสถาบันการเงิน | pacs008"
description: ข้อความ pacs.003 ถูกแลกเปลี่ยนระหว่างสถาบันการเงินเพื่อดำเนินการคำสั่งหักบัญชีโดยตรงของลูกค้า...
lang: th-TH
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
faq:
  - question: "Is pacs.003 the direct-debit mirror of pacs.008?"
    answer: "No. It handles customer direct-debit flows, which have different mandate, timing, and exception rules."
  - question: "What matters most operationally?"
    answer: "Mandate quality, debtor-account rules, and return handling matter more than XML generation."
---

# pacs.003.001.09 — การหักบัญชีลูกค้าระหว่างสถาบันการเงิน

<div class="message-metadata-table" tabindex="0" aria-label="pacs.003.001.09 metadata">
  <table>
    <colgroup>
      <col class="message-metadata-table__col-label">
      <col class="message-metadata-table__col-value">
    </colgroup>
    <thead>
      <tr>
        <th scope="col">ฟิลด์</th>
        <th scope="col">ค่า</th>
      </tr>
    </thead>
    <tbody>
        <tr>
          <td class="message-metadata-table__label"><strong>ชื่อ ISO</strong></td>
          <td class="message-metadata-table__value">FIToFICustomerDirectDebitV09</td>
        </tr>
        <tr>
          <td class="message-metadata-table__label"><strong>สถานะการลงทะเบียน</strong></td>
          <td class="message-metadata-table__value">Registered</td>
        </tr>
        <tr>
          <td class="message-metadata-table__label"><strong>ปี</strong></td>
          <td class="message-metadata-table__value">2019</td>
        </tr>
        <tr>
          <td class="message-metadata-table__label"><strong>เวอร์ชัน</strong></td>
          <td class="message-metadata-table__value">9</td>
        </tr>
    </tbody>
  </table>
</div>

## ภาพรวม

ข้อความ pacs.003 ถูกแลกเปลี่ยนระหว่างสถาบันการเงินเพื่อดำเนินการคำสั่งหักบัญชีโดยตรงของลูกค้า ช่วยให้ธนาคารของเจ้าหนี้สามารถเรียกเก็บเงินจากธนาคารของลูกหนี้ในนามของเจ้าหนี้

> ตรวจทานล่าสุดเทียบกับแหล่งข้อมูลหลักเมื่อวันที่ 23 มีนาคม 2026 วันที่อ้างอิงแคตตาล็อก ISO 20022: 2025-02-27; ลิงก์แหล่งข้อมูลแสดงอยู่ด้านล่าง

## องค์ประกอบข้อมูลหลัก

- **GrpHdr** — Group Header พร้อมรหัสระบุข้อความและข้อมูลการชำระบัญชี
- **DrctDbtTxInf** — ข้อมูลธุรกรรมหักบัญชีโดยตรงพร้อมจำนวนเงินและคู่สัญญา
- **Cdtr** — การระบุตัวตนเจ้าหนี้และรายละเอียดบัญชี
- **CdtrAgt** — การระบุตัวตนตัวแทนเจ้าหนี้ (สถาบันเรียกเก็บเงิน)
- **DbtrAgt** — การระบุตัวตนตัวแทนลูกหนี้ (สถาบันชำระเงิน)

## บริบทธุรกิจ

- รองรับโครงการหักบัญชีโดยตรง SEPA Core และ B2B
- ใช้สำหรับการเรียกเก็บเงินแบบเป็นงวด เช่น การสมัครสมาชิก ค่าสาธารณูปโภค และการชำระคืนเงินกู้
- ต้องมีการอ้างอิงคำสั่งมอบอำนาจที่ถูกต้องระหว่างลูกหนี้และเจ้าหนี้
- เปิดใช้งานการเรียกเก็บเงินแบบกลุ่มของคำสั่งหักบัญชีโดยตรงหลายรายการในข้อความเดียว

<div class="operational-matrix-table" tabindex="0" aria-label="องค์ประกอบข้อมูลหลัก บริบทธุรกิจ">
  <table>
    <caption>Key data elements and business context</caption>
    <colgroup>
      <col class="operational-matrix-table__col-left">
      <col class="operational-matrix-table__col-right">
    </colgroup>
    <thead>
      <tr>
        <th>องค์ประกอบข้อมูลหลัก</th>
        <th>บริบทธุรกิจ</th>
      </tr>
    </thead>
    <tbody>
        <tr>
          <td class="operational-matrix-table__left"><strong>GrpHdr</strong> — Group Header พร้อมรหัสระบุข้อความและข้อมูลการชำระบัญชี</td>
          <td class="operational-matrix-table__right">รองรับโครงการหักบัญชีโดยตรง SEPA Core และ B2B</td>
        </tr>
        <tr>
          <td class="operational-matrix-table__left"><strong>DrctDbtTxInf</strong> — ข้อมูลธุรกรรมหักบัญชีโดยตรงพร้อมจำนวนเงินและคู่สัญญา</td>
          <td class="operational-matrix-table__right">ใช้สำหรับการเรียกเก็บเงินแบบเป็นงวด เช่น การสมัครสมาชิก ค่าสาธารณูปโภค และการชำระคืนเงินกู้</td>
        </tr>
        <tr>
          <td class="operational-matrix-table__left"><strong>Cdtr</strong> — การระบุตัวตนเจ้าหนี้และรายละเอียดบัญชี</td>
          <td class="operational-matrix-table__right">ต้องมีการอ้างอิงคำสั่งมอบอำนาจที่ถูกต้องระหว่างลูกหนี้และเจ้าหนี้</td>
        </tr>
        <tr>
          <td class="operational-matrix-table__left"><strong>CdtrAgt</strong> — การระบุตัวตนตัวแทนเจ้าหนี้ (สถาบันเรียกเก็บเงิน)</td>
          <td class="operational-matrix-table__right">เปิดใช้งานการเรียกเก็บเงินแบบกลุ่มของคำสั่งหักบัญชีโดยตรงหลายรายการในข้อความเดียว</td>
        </tr>
        <tr>
          <td class="operational-matrix-table__left"><strong>DbtrAgt</strong> — การระบุตัวตนตัวแทนลูกหนี้ (สถาบันชำระเงิน)</td>
          <td class="operational-matrix-table__right">ตัวแทนเจ้าหนี้เริ่มต้น pacs.003 ไปยังตัวแทนลูกหนี้เพื่อเรียกเก็บเงิน ตัวแทนลูกหนี้ตรวจสอบคำสั่งมอบอำนาจ ตรวจสอบยอดเงินในบัญชี และทำการชำระบัญชีหรือส่งคืนธุรกรรม</td>
        </tr>
    </tbody>
  </table>
</div>

## บริบท CBPR+ และรูปแบบ

- ข้อกำหนดที่อยู่แบบมีโครงสร้างและการระบุตัวตนคู่สัญญาบังคับใช้กับการหักบัญชีโดยตรงเช่นเดียวกัน
- ข้อมูลที่เกี่ยวข้องกับคำสั่งมอบอำนาจต้องมีโครงสร้างอย่างสมบูรณ์ตั้งแต่เดือนพฤศจิกายน 2026
- แทนที่รูปแบบหักบัญชีโดยตรงแบบ MT104 ดั้งเดิมในขั้นตอนข้ามพรมแดน
- การตรวจสอบการระบุโครงการเจ้าหนี้ถูกบังคับใช้มากขึ้น

## กระแสข้อความ

ตัวแทนเจ้าหนี้เริ่มต้น pacs.003 ไปยังตัวแทนลูกหนี้เพื่อเรียกเก็บเงิน ตัวแทนลูกหนี้ตรวจสอบคำสั่งมอบอำนาจ ตรวจสอบยอดเงินในบัญชี และทำการชำระบัญชีหรือส่งคืนธุรกรรม

## ตารางความแตกต่างของเวอร์ชัน

<div class="version-diff-table" tabindex="0" aria-label="ตารางความแตกต่างของเวอร์ชัน">
  <table>
    <caption>ตารางความแตกต่างของเวอร์ชัน</caption>
    <colgroup>
      <col class="version-diff-table__col-range">
      <col class="version-diff-table__col-why">
      <col class="version-diff-table__col-takeaway">
    </colgroup>
    <thead>
      <tr>
        <th>ช่วงเวอร์ชัน</th>
        <th>เหตุใดจึงสำคัญ</th>
        <th>ข้อสรุปเชิงปฏิบัติ</th>
      </tr>
    </thead>
    <tbody>
        <tr>
          <td class="version-diff-table__range">pacs.003.001.09</td>
          <td class="version-diff-table__why">การติดตั้งใช้งานปัจจุบันใน pacs008</td>
          <td class="version-diff-table__takeaway">มีประโยชน์สำหรับการทำแบบจำลองการอ้างอิงการหักบัญชีโดยตรงในโครงการปัจจุบัน</td>
        </tr>
        <tr>
          <td class="version-diff-table__range">pacs.003.001.10-11</td>
          <td class="version-diff-table__why">รุ่นแก้ไขแค็ตตาล็อกที่ใหม่กว่า</td>
          <td class="version-diff-table__takeaway">ตรวจสอบรุ่นแก้ไขที่ใหม่กว่าสำหรับการเปลี่ยนแปลงด้านคำสั่งมอบหมาย สถานะ และการทำงานร่วมกันก่อนใช้ในระบบใหม่</td>
        </tr>
    </tbody>
  </table>
</div>

## ตัวอย่าง XML พร้อมคำอธิบาย

```xml
<FIToFICstmrDrctDbt>
  <GrpHdr>
    <MsgId>DD-2026-1001</MsgId>
  </GrpHdr>
  <DrctDbtTxInf>
    <PmtId><EndToEndId>MANDATE-7741</EndToEndId></PmtId>
    <IntrBkSttlmAmt Ccy="EUR">250.00</IntrBkSttlmAmt>
    <Dbtr><Nm>DBTR PARTY 01</Nm></Dbtr>
    <Cdtr><Nm>CDTR PARTY 01</Nm></Cdtr>
  </DrctDbtTxInf>
</FIToFICstmrDrctDbt>
```

### คำอธิบายฟิลด์

- `EndToEndId`: Keep mandate and collection identifiers separate from invoice references.
- `IntrBkSttlmAmt`: Check amount precision and currency rules before rendering XML.
- `Dbtr` / `Cdtr`: ความสำเร็จของการหักบัญชีโดยตรงมักขึ้นอยู่กับคุณภาพของบัญชีและคำสั่งมอบหมายมากกว่าโครงสร้าง XML

## เอกสารอ้างอิงหลัก

- [ISO 20022 message definitions catalogue for `pacs.003.001.09`](https://www.iso20022.org/iso-20022-message-definitions?search=Pacs.003.001.09)
- [SWIFT CBPR+ ISO 20022 usage-guidelines announcement](https://www.swift.com/news-events/news/updated-iso-20022-usage-guidelines-cross-border-payments-released)
- [SWIFT CBPR+ migration roadmap PDF](https://www.swift.com/swift-resource/252463/download)

## ข้อความที่เกี่ยวข้อง
<div class="related-messages-table" tabindex="0" aria-label="ข้อความที่เกี่ยวข้อง">
  <table>
    <colgroup>
      <col class="related-messages-table__col-id">
      <col class="related-messages-table__col-name">
      <col class="related-messages-table__col-overview">
    </colgroup>
    <thead>
      <tr>
        <th>ประเภทข้อความ</th>
        <th>คำอธิบาย</th>
        <th>ภาพรวม</th>
      </tr>
    </thead>
    <tbody>
        <tr>
          <td class="related-messages-table__id"><a href="/th/pacs.004.001.11/"><code>pacs.004.001.11</code></a></td>
          <td class="related-messages-table__name">การคืนเงินชำระ</td>
          <td class="related-messages-table__overview">ข้อความ pacs.004 ใช้เพื่อส่งคืนธุรกรรมการชำระเงินที่ชำระบัญชีแล้วก่อนหน้านี้ โดยย้อนกลับกระแสเงินทุนเมื่อไม่สามารถนำเงินไปใช้ได้ ส่งผิดพลาด หรือถูกเรียกคืนโดยสถาบันต้นทาง</td>
        </tr>
        <tr>
          <td class="related-messages-table__id"><a href="/th/pacs.007.001.11/"><code>pacs.007.001.11</code></a></td>
          <td class="related-messages-table__name">การกลับรายการชำระเงินระหว่างสถาบันการเงิน</td>
          <td class="related-messages-table__overview">ข้อความ pacs.007 ใช้เพื่อย้อนกลับคำสั่งชำระเงินที่ส่งไปก่อนหน้านี้ซึ่งยังไม่ได้ชำระบัญชี หรือเพื่อร้องขอการย้อนกลับของการชำระเงินที่ชำระบัญชีแล้ว ต่างจาก pacs.004 (การส่งคืน) ข้อความนี้ริเริ่มโดยตัวแทนผู้สั่งต้นฉบับ</td>
        </tr>
        <tr>
          <td class="related-messages-table__id"><a href="/th/pacs.002.001.12/"><code>pacs.002.001.12</code></a></td>
          <td class="related-messages-table__name">รายงานสถานะการชำระเงินระหว่างสถาบันการเงิน</td>
          <td class="related-messages-table__overview">ข้อความ pacs.002 ถูกส่งโดยสถาบันการเงินเพื่อรายงานสถานะของคำสั่งชำระเงินที่ส่งไปก่อนหน้านี้ โดยให้ข้อมูลยืนยัน ปฏิเสธ หรือสถานะรอดำเนินการสำหรับธุรกรรมแต่ละรายการภายในข้อความการชำระเงิน</td>
        </tr>
    </tbody>
  </table>
</div>

