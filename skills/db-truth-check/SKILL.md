---
name: db-truth-check
description: Verify real database schema, table/column names, relationships, and live rows before coding or answering. ใช้เมื่อไม่แน่ใจว่าโครงสร้างฐานข้อมูล, ชื่อ table/column, ความสัมพันธ์, หรือข้อมูลจริงใน DB ของโปรเจกต์ใด ๆ เป็นอย่างไร ให้หยุดเดาแล้วพิสูจน์จาก DB จริงก่อน โดยเริ่มจากหาแหล่ง credentials หรือ connection source ในโปรเจกต์ เช่น appsettings.json, .env, docker-compose, compose.yaml, secrets/config files หรือเอกสาร deploy และถ้ายังไม่ชัดให้ถาม dev ให้ชี้ source of truth ก่อน
---

# DB Truth Check

## Overview

skill นี้มีไว้กันการเดา schema หรือ hallu เรื่องข้อมูลจริงในฐานข้อมูลของทุกโปรเจกต์ ไม่จำกัดเฉพาะ .NET หรือ SQL Server  
เมื่อสงสัยว่า DB จริงมี table/column อะไร, ความสัมพันธ์จริงเป็นอย่างไร, record จริงหน้าตาแบบไหน, หรือ config ใน code ชี้ไป DB ใด ให้ใช้ skill นี้เพื่อพิสูจน์จาก DB จริงแบบ read-only ก่อนตอบ ก่อนออกแบบ หรือก่อนเขียนโค้ด

## ใช้เมื่อไร

ใช้ skill นี้ทันทีเมื่อมีสัญญาณแบบใดแบบหนึ่ง:

- ไม่แน่ใจว่า DB จริงมี table/column/relationship ตามที่จำได้หรือไม่
- ต้องยืนยันข้อมูลจริงก่อนแก้ bug หรือก่อนทำ data-driven feature
- route, UI, report, API, migration, integration หรือ cron job พึ่งข้อมูลจาก DB และมีโอกาสตีความ schema ผิด
- ชื่อ class/DAO/entity/model ในโค้ดอาจไม่ตรงกับข้อมูลจริงใน DB
- ต้องเทียบว่าค่าที่หน้าเว็บหรือ API ส่งออกมานั้นมาจาก table ไหนหรือ row ไหน
- มีหลาย environment และต้องเช็กว่าโปรเจกต์กำลังชี้ไป DB ตัวไหนกันแน่
- เจอ logic ที่พึ่งค่า config/secret แต่ยังไม่แน่ใจว่า source of truth อยู่ไฟล์ไหน

ไม่ต้องใช้ skill นี้ถ้า:

- คำถามตอบได้จากโค้ดล้วน ๆ โดยไม่ขึ้นกับข้อมูลจริงใน DB
- โปรเจกต์ใช้ data mock / in-memory / fixture อย่างเดียว และผู้ใช้ไม่ได้ต้องการดู DB จริง

## หลักการสำคัญ

- ห้ามเดา schema หรือข้อมูล ถ้ายังพิสูจน์จาก DB ไม่ได้
- เริ่มจากหา source of truth ของ credentials หรือ connection source ในโปรเจกต์เสมอ
- ใช้ query แบบ read-only เป็นค่าเริ่มต้น เช่น `SELECT`, ตรวจ schema, นับจำนวน, ดู sample rows
- การกระทำใดที่เปลี่ยนข้อมูลหรือโครงสร้างฐานข้อมูล เช่น `UPDATE`, `DELETE`, `INSERT`, `ALTER`, `DROP`, หรือ `TRUNCATE` ต้องได้รับอนุญาตจากผู้ใช้ก่อน
- เมื่อ schema/migrations ถูกเทียบกับ live DB ของ target เดิมใน session นี้แล้วและยังไม่มี deployment, migration, target change หรือหลักฐานขัดแย้ง ให้ reuse ผลนั้นสำหรับคำถาม schema ถัดไปแทนการ query ซ้ำ
- ถ้ายังหา cred/source ไม่เจอ หรือมีหลายแหล่งที่ขัดกัน ให้ถามผู้ใช้หรือขอให้ dev ชี้ source of truth แทนการเดา
- เมื่อรายงานผล ต้องบอกด้วยว่าอ้างอิงจาก DB ไหน, source ไหน, และใช้เครื่องมืออะไร

## Workflow

### Step 1: หา source of truth ของ credentials และ connection

เริ่มจากสำรวจไฟล์/จุดที่มักเก็บ credentials หรือ connection source:

- `appsettings.json`
- `appsettings.*.json`
- `.env`
- `.env.local`
- `.env.production`
- `docker-compose.yml`
- `docker-compose.yaml`
- `compose.yml`
- `compose.yaml`
- `secrets.*`
- `.devcontainer/*`
- `application.properties`
- `application.yml`
- `web.config`
- `settings.py`
- `config/*.json`
- เอกสาร deploy / runbook / README / scripts ที่ inject env vars

สิ่งที่ต้องสรุปก่อน query เสมอ:

1. กำลังจะ query DB ตัวไหน
2. credentials / connection source มาจากไฟล์หรือระบบไหน
3. environment สมเหตุสมผลกับโจทย์หรือไม่
4. มีจุดไหนยังไม่แน่ใจจนควรถาม dev หรือไม่

ถ้ายัง trace ไม่ชัด:

- ถามผู้ใช้ตรง ๆ ว่า source of truth สำหรับ DB credentials อยู่ตรงไหน
- หรือขอให้ dev ชี้ไฟล์/secret manager/compose service ที่ถูกต้อง

## Step 2: ระบุชนิดฐานข้อมูลก่อนเลือกเครื่องมือ

ก่อน query ให้แยกก่อนว่าเป็น DB อะไร:

- SQL Server
- PostgreSQL
- MySQL / MariaDB
- SQLite
- อื่น ๆ

เลือกเครื่องมือ native ที่ตรงชนิด DB เสมอ  
สำหรับ SQL Server ใช้แนวทางด้านล่างได้เลย

### SQL Server: ทางเลือก A `sqlcmd`

ใช้เมื่อเครื่องมี `sqlcmd` อยู่แล้ว

```powershell
# โหลดรหัสผ่านจาก environment variable แทนการส่งผ่าน command-line argument (ห้าม echo ค่าออกหน้าจอ)
$env:SQLCMDPASSWORD = "<loaded-from-secret-source>"
sqlcmd -S "server,1433" -d "database_name" -U "user" -Q "SELECT TOP 5 * FROM dbo.SomeTable"
```

### SQL Server: ทางเลือก B PowerShell `SqlServer` module

ถ้าไม่มี `sqlcmd` ให้ใช้ `Invoke-Sqlcmd`

เช็ก module:

```powershell
Get-Module -ListAvailable SqlServer
```

ถ้ายังไม่มี ให้ขออนุญาตผู้ใช้ก่อนติดตั้ง:

```powershell
Install-Module SqlServer -Scope CurrentUser
```

ตัวอย่าง:

```powershell
Import-Module SqlServer

# อ่าน connection string จาก environment variable หรือ secret source ที่ได้รับอนุญาต (ห้ามพิมพ์ค่าออก output)
$connectionString = $env:DB_CONNECTION

Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT TOP 5 *
FROM dbo.SomeTable
ORDER BY 1 DESC
"@
```

## Step 3: เลือกชนิดการพิสูจน์ให้ตรงโจทย์

### ดูว่ามี table/column จริงไหม

สำหรับ SQL Server:

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'SomeTable'
ORDER BY ORDINAL_POSITION
"@
```

### ดูความสัมพันธ์เบื้องต้นผ่าน foreign keys

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT fk.name AS foreign_key_name,
       tp.name AS parent_table,
       cp.name AS parent_column,
       tr.name AS referenced_table,
       cr.name AS referenced_column
FROM sys.foreign_keys fk
JOIN sys.foreign_key_columns fkc ON fk.object_id = fkc.constraint_object_id
JOIN sys.tables tp ON fkc.parent_object_id = tp.object_id
JOIN sys.columns cp ON fkc.parent_object_id = cp.object_id AND fkc.parent_column_id = cp.column_id
JOIN sys.tables tr ON fkc.referenced_object_id = tr.object_id
JOIN sys.columns cr ON fkc.referenced_object_id = cr.object_id AND fkc.referenced_column_id = cr.column_id
ORDER BY tp.name, fk.name
"@
```

### ดู sample rows เพื่อยืนยันข้อมูลจริง

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT TOP 10 *
FROM dbo.SomeTable
ORDER BY 1
"@
```

### เช็กจำนวนข้อมูลจริง

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT COUNT(*) AS RowCount
FROM dbo.SomeTable
"@
```

### ไล่หาว่า value ที่ระบบใช้มาจากไหน

เริ่มจากคำค้นแคบ ๆ แล้วค่อยขยาย:

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT TOP 20 *
FROM dbo.SomeTable
WHERE SomeNameColumn LIKE N'%keyword%'
ORDER BY 1
"@
```

## Step 4: ถ้า source หรือ cred ไม่ชัด ให้หยุดถาม

ให้ถามผู้ใช้หรือ dev ทันทีเมื่อ:

- เจอหลาย connection string แล้วไม่รู้ตัวไหน active
- ตัวแอปดึง cred จาก secret manager ภายนอก แต่ repo ไม่มีค่า
- มี `.env` หรือ compose หลายไฟล์และไม่รู้ว่าตัวไหนใช้จริง
- มี placeholder password / template config แต่ไม่มีค่าจริง
- มีทั้ง local DB และ remote DB แต่โจทย์ไม่ชัดว่าต้องพิสูจน์ตัวไหน

ตัวอย่างคำถามที่ดี:

`ตอนนี้ผมเจอทั้ง appsettings.json และ docker-compose.yml ที่ชี้คนละ DB กัน ถ้าจะเช็กข้อมูลจริง ขอให้คุณชี้ source of truth ของ environment ที่ต้องการก่อนครับ`

## Step 5: รายงานผลอย่างมีที่มา

เมื่อใช้ skill นี้แล้ว คำตอบควรบอกอย่างน้อย:

- ใช้ DB ตัวไหน
- connection/config มาจากไฟล์หรือระบบไหน
- ใช้เครื่องมืออะไร
- query ประเภทไหน
- สิ่งที่พิสูจน์ได้จริงจาก DB
- สิ่งที่ยังไม่พิสูจน์และไม่ควรเดา

ตัวอย่างสรุปที่ดี:

`ผมเช็กจาก SQL Server ผ่าน connection string ที่ได้จาก appsettings.json แบบ read-only แล้ว พบว่า SomeTable มีคอลัมน์ StatusCode แต่ไม่มี StatusLabel ดังนั้นถ้าจะอ้างอิงสถานะจาก DB จริงควรใช้ StatusCode ไม่ควรเดาว่ามี StatusLabel`

## ตัวอย่างการใช้งานจริง

### เคส 1: สงสัยว่า schema ใน DB ไม่ตรงกับที่โค้ดสื่อ

คำขอจากผู้ใช้:

`ช่วยดูให้หน่อยว่าทำไมหน้า order fail ตอน save เหมือนจะหา ORDER_STATUS ไม่เจอ`

วิธีใช้ skill:

- หา source of truth ของ DB credentials จากไฟล์ config หรือ env
- เช็กก่อนว่า table ที่เกี่ยวข้องมีจริงไหม
- ตรวจว่ามีคอลัมน์ `ORDER_STATUS` จริงหรือไม่
- ถ้าไม่มี ให้รายงานจาก DB จริง ไม่เดาว่าชื่อคอลัมน์ควรเป็นอะไร

ผลลัพธ์ที่คาด:

`ผมเช็กจาก DB จริงแล้ว table Orders ไม่มีคอลัมน์ ORDER_STATUS แต่มี StatusCode ดังนั้น bug นี้น่าจะมาจากโค้ดอ้างชื่อคอลัมน์ผิด ไม่ใช่จากข้อมูลใน DB`

### เคส 2: หน้าเว็บแสดง label แปลกและอยากรู้ว่ามาจาก table ไหน

คำขอจากผู้ใช้:

`คำว่า Premium Set บนหน้า product list มาจากไหน ช่วยดูว่าอยู่ table ไหน`

วิธีใช้ skill:

- ค้นหา keyword ใน table ที่น่าจะเกี่ยวก่อน
- ถ้ายังไม่เจอ ค่อยขยายไป metadata + sample rows
- สรุปจาก query จริงว่าเจอใน table ไหน/column ไหน หรือยังไม่เจอ

ผลลัพธ์ที่คาด:

`ผมค้นจาก DB จริงแบบ read-only แล้วเจอคำว่า Premium Set อยู่ใน ProductLabels.LabelName ไม่ได้อยู่ใน Products.Name ดังนั้นตัว label นี้น่าจะมาจากตาราง label mapping`

### เคส 3: มีหลาย connection source แล้วไม่รู้ตัวไหน active

คำขอจากผู้ใช้:

`ช่วยเช็ก DB จริงหน่อยว่ามี product นี้ไหม`

สิ่งที่พบ:

- เจอทั้ง `appsettings.json`
- เจอ `.env.production`
- เจอ `docker-compose.yml`
- ทั้งสามจุดชี้คนละ host

วิธีใช้ skill:

- หยุดก่อน
- สรุปให้ผู้ใช้เห็นว่าตอนนี้มีหลาย source ที่ขัดกัน
- ขอให้ dev หรือผู้ใช้ชี้ source of truth

คำตอบที่ควรใช้:

`ตอนนี้ผมเจอทั้ง appsettings, .env และ docker-compose ที่ชี้คนละ DB กัน ถ้าจะเช็กข้อมูลจริงโดยไม่เสี่ยงดูผิดฐาน ขอให้คุณชี้ก่อนว่าระบบที่ต้องการตรวจใช้ source ไหนเป็นหลักครับ`

### เคส 4: ต้องเช็กก่อนทำ migration หรือ data patch

คำขอจากผู้ใช้:

`จะเพิ่ม migration นี้ แต่ไม่แน่ใจว่า table ใน DB จริงตอนนี้หน้าตาเหมือน model หรือยัง`

วิธีใช้ skill:

- เช็ก schema จริงจาก metadata views
- เทียบกับ model หรือ migration plan
- ระบุให้ชัดว่าอะไรตรง อะไรไม่ตรง
- ห้ามเดาว่า environment ที่จะ migrate คือ DB เดียวกับ local ถ้ายังไม่ได้พิสูจน์

ผลลัพธ์ที่คาด:

`ผมเช็ก schema ใน DB เป้าหมายแล้ว พบว่าตารางมีคอลัมน์ CustomerCode อยู่แล้ว แต่ยังไม่มี index ตามที่ migration จะเพิ่ม ดังนั้น migration นี้เป็นการเพิ่ม index ไม่ใช่เพิ่มคอลัมน์ใหม่`

### เคส 5: route หรือ API พึ่งข้อมูลที่ยังไม่แน่ใจว่ามีจริง

คำขอจากผู้ใช้:

`ช่วยทำ sitemap generator ให้ดึงเฉพาะ blog ที่ publish แล้ว`

วิธีใช้ skill:

- อย่าเดาว่ามีคอลัมน์ `Published` หรือ `Status`
- query ดู schema และ sample rows ของตาราง blog ก่อน
- ค่อยสรุปว่าควร filter ด้วย field ไหน

ผลลัพธ์ที่คาด:

`ผมเช็กจาก DB จริงแล้ว table blog ไม่มีคอลัมน์ Published แต่มี BLOG_STATUS และค่าที่พบคือ A/I ดังนั้นถ้าจะดึงเฉพาะรายการที่เผยแพร่ ควร filter ตาม BLOG_STATUS ไม่ควรเดาว่ามี Published flag`

## ขอบเขตความปลอดภัย

- ใช้เฉพาะ query แบบอ่านอย่างเดียว
- ถ้าจำเป็นต้องดูข้อมูลตัวอย่าง ให้ใช้ `TOP`, `COUNT`, metadata views หรือ schema tables
- ระวังข้อมูลส่วนบุคคลและข้อมูลธุรกิจอ่อนไหว อย่าคัดลอกข้อมูลจำนวนมากโดยไม่จำเป็น
- ถ้าจะโชว์ผลลัพธ์ต่อผู้ใช้ ให้สรุปเชิงโครงสร้างก่อน และยก sample เท่าที่จำเป็น

## Reference

ดู checklist การหาแหล่ง credentials และแนวทาง query เพิ่มเติมที่:

- `references/db-access-discovery.md`
