# DB Access Discovery Notes

## เป้าหมาย

reference นี้ใช้ช่วยหา source of truth ของ credentials / connection source ในโปรเจกต์ใด ๆ ก่อน query DB จริง  
ถ้ายังหาไม่เจอ หรือเจอหลายแหล่งที่ขัดกัน ให้หยุดถามผู้ใช้หรือขอให้ dev ชี้แหล่งที่ถูกต้อง

## จุดที่ควรค้นหาก่อน

เช็กไฟล์และตำแหน่งต่อไปนี้ก่อนเสมอ:

- `appsettings.json`
- `appsettings.*.json`
- `.env`
- `.env.*`
- `docker-compose.yml`
- `docker-compose.yaml`
- `compose.yml`
- `compose.yaml`
- `Dockerfile`
- `.devcontainer/devcontainer.json`
- `application.properties`
- `application.yml`
- `web.config`
- `config/*.json`
- `config/*.yml`
- `scripts/*.sh`
- `scripts/*.ps1`
- `README.md`
- deploy scripts, infra docs, runbooks

## สิ่งที่ต้องมองหา

- connection string เต็ม
- host / port / database name
- username / password
- environment variable names เช่น `DB_HOST`, `DB_PORT`, `DATABASE_URL`, `SQLCONNSTR_*`
- docker service name ที่ทำตัวเป็น DB host
- secret file path หรือ external secret source
- placeholder values ที่บอกว่า repo นี้ไม่มี credential จริง

## ตัวอย่าง pattern ที่มักเจอ

### .NET

- `ConnectionStrings`
- `DefaultConnection`
- `connstr`
- `SqlConnection`

### Node / frontend-backend hybrid

- `DATABASE_URL`
- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`

### Docker Compose

- `environment:`
- `env_file:`
- service names เช่น `db`, `postgres`, `mysql`, `sqlserver`
- volume/port mapping ที่บอกว่า DB เปิดอยู่ที่ไหน

### Java / Spring

- `spring.datasource.url`
- `spring.datasource.username`
- `spring.datasource.password`

## Decision rules

### ถ้ามีหลายแหล่ง

ให้พิจารณาตามลำดับ:

1. source ที่ environment ปัจจุบันใช้จริง
2. source ที่ deploy/run script อ้างอิง
3. source ที่ README/runbook บอกชัด
4. ถ้ายังขัดกัน ให้ถาม dev

### ถ้าเจอ placeholder หรือ template

เช่น:

- `Password=PROD_PASSWORD`
- `your_password_here`
- `${DB_PASSWORD}`

อย่าเดาต่อ ให้หาว่าค่าจริงถูก inject มาจากไหน หรือถามผู้ใช้ทันที

## Tool choice

### SQL Server

ลำดับที่ควรใช้:

1. `sqlcmd` ถ้ามีอยู่แล้ว
2. `Invoke-Sqlcmd` จาก PowerShell `SqlServer` module
3. ถ้า module ไม่มี ให้ขออนุญาตผู้ใช้ก่อนสั่ง `Install-Module SqlServer -Scope CurrentUser`

### DB อื่น

ใช้ native client/read-only tooling ที่ตรงกับชนิด DB นั้น  
เป้าหมายคือพิสูจน์ schema/data จริง ไม่ใช่ยึดติดกับเครื่องมือชนิดเดียว

## Safe query checklist

เริ่มจาก query ประเภทนี้ก่อน:

- schema inspection
- metadata views
- `SELECT TOP`
- `LIMIT`
- `COUNT(*)`
- narrow sampling ด้วย filter ที่จำเป็น

หลีกเลี่ยง:

- คำสั่งแก้ข้อมูลทุกชนิด
- การ dump ทั้งตารางโดยไม่จำเป็น
- query หนักมากโดยไม่มี filter/limit

## Reporting template

เวลาสรุปผลให้พูดในรูปนี้:

1. เช็กจาก DB ไหน
2. source ของ cred/config มาจากไฟล์หรือระบบไหน
3. ใช้เครื่องมืออะไร
4. query ประเภทไหน
5. พิสูจน์ได้ว่าอะไรจริง
6. อะไรยังไม่รู้และควรถาม dev หรือ query เพิ่ม
