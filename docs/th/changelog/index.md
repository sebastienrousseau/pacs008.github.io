---
title: "บันทึกการเปลี่ยนแปลง | pacs008"
description: Version history and release notes for the pacs008 toolkit. Track new features, improvements, and fixes across releases.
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
---

# บันทึกการเปลี่ยนแปลง

Significant changes to the pacs008 toolkit and this documentation site.

## 2026

### มีนาคม 2026

- เพิ่มหน้าคำถามที่พบบ่อยที่ครอบคลุม พร้อมคำถาม-คำตอบมากกว่า 25 คู่ ครอบคลุมข้อความ ISO 20022 pacs
- เพิ่มหน้าอธิบายข้อความ pacs พร้อมข้อมูลอ้างอิงทางเทคนิคโดยละเอียดสำหรับตระกูล pacs ทั้งหมด
- เพิ่มหน้าอภิธานศัพท์ที่ให้คำจำกัดความคำศัพท์ ISO 20022 และการส่งข้อความการชำระเงินมากกว่า 60 คำ
- เพิ่มหน้าเส้นตายที่อยู่แบบมีโครงสร้าง ครอบคลุมข้อกำหนด CBPR+ เดือนพฤศจิกายน 2026
- เพิ่มหน้านโยบายบรรณาธิการที่อธิบายแหล่งที่มาของเนื้อหา กระบวนการตรวจสอบ และวิธีการ
- เพิ่มมาร์กอัปสคีมา JSON-LD FAQPage, TechArticle, SoftwareApplication และ HowTo
- ขยายแผนผังเว็บไซต์ด้วยคำอธิบายประกอบ hreflang สำหรับทั้ง 22 ภาษา
- ปรับปรุงความสามารถในการอ่านในหน้าภาษาอังกฤษทั้งหมด (Flesch Reading Ease 55-58, Flesch-Kincaid Grade 8-9)
- แก้ไของค์ประกอบส่วนหัวตารางว่าง 374 รายการในทุกภาษาเพื่อการเข้าถึง
- เพิ่มคำบรรยายตารางให้กับตารางเปรียบเทียบ เมทริกซ์การดำเนินงาน และความแตกต่างของเวอร์ชัน
- ปรับขนาดภาพฮีโร่จาก 2.7 MB เป็น 32 KB
- คะแนน Lighthouse: การเข้าถึง 96-100, แนวปฏิบัติที่ดี 100, SEO 100

### มกราคม 2026

- เปิดตัว pacs008.com พร้อมเอกสารประกอบสำหรับข้อความ ISO 20022 pacs 8 ประเภท
- สร้างเอกสารประกอบใน 22 ภาษา
- นำ hreflang tags, canonical URLs และข้อมูลที่มีโครงสร้าง (WebSite, BreadcrumbList, WebPage) มาใช้
- เผยแพร่เอกสาร REST API, CLI และไลบรารี Python
- เพิ่มเอกสารการตรวจสอบ IBAN และ BIC
- จัดส่งคู่มือการปรับใช้ Docker

## 2025

### ธันวาคม 2025

- เปิดตัวชุดเครื่องมือ Python pacs008 ครั้งแรกบน PyPI
- รองรับการสร้างและตรวจสอบ XML pacs.008.001.13
- รองรับข้อมูลนำเข้า CSV, JSON, JSONL, SQLite และ Parquet
- ไปป์ไลน์การตรวจสอบ JSON Schema และ XSD
- การตรวจสอบความสอดคล้องอักขระ SWIFT
- FastAPI REST API สำหรับเวิร์กโฟลว์อัตโนมัติ

## ลิงก์

- [pacs008 releases on GitHub](https://github.com/sebastienrousseau/pacs008/releases)
- [pacs008 on PyPI](https://pypi.org/project/pacs008/)

