---
name: ui-ux-best-practice
description: >
  Use whenever building, scaffolding, implementing, reviewing, or refactoring
  CRUD/admin screens, including list, view, edit, form, table, dialog,
  search/filter, pagination, row actions, loading/empty/error/success states,
  microcopy, permissions, or destructive actions; also use when defining CRUD
  acceptance criteria or kickoff checklists.
---

# UI/UX Best Practice — Thai Enterprise Admin / CRUD

มาตรฐาน UI สำหรับหน้า **list / view / edit / form / table / dialog** ในระบบ admin องค์กรที่ผู้ใช้เป็นเจ้าหน้าที่/ผู้บริหาร (ไม่ใช่ dev).

**Core principle:** ทุกอย่างต้อง **อ่านรู้เรื่องเป็นภาษาคน, ทำผิดแล้วกู้ได้, รู้ว่าระบบกำลังทำอะไรอยู่**. เมื่อมีหน้า/คอมโพเนนต์ต้นแบบที่ verify แล้วในโปรเจกต์ → **clone รูปแบบนั้น** อย่าประดิษฐ์ UX ใหม่ทุกโมดูล.

**กฎทุกข้อด้านล่างเป็นเกณฑ์บังคับที่ห้ามตัดทอนเอง** คำอ้างอย่าง "MVP / polish later / senior said so" ไม่ยกเว้นกฎด้านล่าง

Skill นี้เป็น **Owner Acceptance Standard** สำหรับงาน CRUD — ไม่ผูก framework หรือ component library. เมื่อ trigger ให้โหลด [CHECKLIST.md](CHECKLIST.md) และใช้ทุกข้อในหมวดที่เกี่ยวข้องเป็น acceptance criteria โดยอัตโนมัติ Agent ห้ามตัดข้อเอง; ถ้าข้อจำกัดหน้างานขัด ให้รายงาน conflict และรอ owner ตัดสิน. ผ่อนได้เฉพาะเมื่อ owner สั่ง override ในงานปัจจุบันโดยตรง.

## When to use / not use

**Use:** admin/CRUD list·view·edit·form·table·dialog·search; kickoff acceptance; รีวิว UI ของ flow เหล่านี้ในระบบองค์กรภาษาไทย

**Not:** landing / marketing / ดีไซน์เปิดกว้าง → `frontend-design` เมื่อ runtime ค้นพบ
**Not:** design tokens / sizing / สี / ฟอนต์ → design system ของโปรเจกต์

**Supporting files:** [CHECKLIST.md](CHECKLIST.md) (acceptance) · [RATIONALES.md](RATIONALES.md) (ข้ออ้างที่ห้ามใช้ / อธิบายทำไม)

## Routing

| สถานการณ์ | ทำอะไร |
|-----------|--------|
| หน้า list หลัก | ครบ §1–2 (search, numbered pagination, row actions, states) |
| ตารางย่อย / sub-resource ในหน้า detail | empty, permission-aware action, pending/error — **ไม่บังคับ** numbered pagination ถ้าข้อมูลน้อย |
| Token / สี / ฟอนต์ / ขนาด control | design system ของโปรเจกต์ — skill นี้ไม่นิยาม |

---

## 1) List page

- **Search / filter section** ด้านบน (§2)
- **Pagination แบบเลขหน้าเรียงกัน** (ไม่ใช่แค่ ก่อนหน้า/ถัดไป) + **จำนวนต่อหน้าเริ่มต้น 10** ตัวเลือก 10 / 20 / 50
- แสดง **จำนวนรวม + ช่วงที่เห็น** (`1–10 จาก 57`)
- แต่ละแถวมี **row actions: ดู / แก้ไข / ลบ (หรือปิดใช้งาน)** — **ห้ามบังคับเข้าหน้าดูก่อนถึงจะแก้ได้**
- **ชื่อ/หัวข้อในแถวคลิกไปหน้า "ดู" ได้** (เป็นลิงก์)
- action ที่ไม่มีสิทธิ์ → **ซ่อนหรือ disable** (§8) — ห้ามโชว์แล้ว error ตอนกด
- ไม่มีข้อมูล → **empty state + CTA** ไม่ใช่ตารางว่าง
- การเรียงลำดับต้องทำฝั่งเซิร์ฟเวอร์ด้วย field ที่ whitelist, เก็บ `sort` / `direction` ใน URL และแสดงทิศทางที่กำลังเรียง; **ห้าม sort เฉพาะข้อมูลในหน้าปัจจุบันเมื่อ pagination อยู่ฝั่งเซิร์ฟเวอร์**
- แถวสลับพื้นหลังคู่/คี่และมี hover; คอลัมน์สถานะ วันที่ และจัดการใช้ความกว้างเท่าที่เนื้อหาต้องการ ไม่กินพื้นที่ว่าง; คอลัมน์จัดการชิดขวาและ action อยู่แถวเดียวเมื่อพื้นที่พอ
- จำนวนต่อหน้าอยู่กลุ่มเดียวกับ pagination และเมนูต้องไม่ถูกตัดด้วยขอบ container/viewport
- checkbox เลือกหลายรายการ render เฉพาะเมื่อ backend ส่ง capability ว่า resource นี้มี batch operation จริง; **ห้ามมี toggle ให้ผู้ใช้เปิดโหมดเอง**. Starter เก็บ implementation แบบปิดไว้เพื่อ clone ภายหลังได้ แต่ห้ามแสดง UI ที่ยังไม่มีงาน batch รองรับ

## 2) Search / Filter

- เลือก **interaction strategy ต่อ surface** จาก complexity, data volume, query cost และ latency แล้วใช้ให้สม่ำเสมอภายในเมนูเดียวกัน:
  - **Auto-apply:** filter เรียบง่ายและ query เบา/เร็ว. ช่องข้อความ debounce ก่อน commit; select ค่าจำกัดอาจ commit ทันทีหรือ coalesce ช่วงสั้นเมื่อยังไม่ทำให้ request รัว
  - **Explicit-submit:** filter หลายเงื่อนไข, ผู้ใช้ต้องจัดชุดเงื่อนไขร่วมกัน, ข้อมูลมาก, query แพง หรือ latency สูง. เก็บ draft แยกจาก effective filters แล้ว commit เมื่อกด **"ค้นหา"** หรือ Enter ในฟอร์มค้นหา
- บันทึก strategy และเหตุผลใน acceptance/parity evidence ของหน้า. ถ้าหน้าในเมนูเดียวกันใช้ต่างกัน ต้องมี exception จาก volume/performance/contract ที่ตรวจได้
- มีปุ่ม **"รีเซ็ต"** = ล้างทุกช่อง + กลับหน้า 1
- **ทุกตัวกรองมี label** (ไม่พึ่ง placeholder อย่างเดียว)
- ช่องข้อความ = **กลุ่ม input + ปุ่ม ✕ ล้างเฉพาะช่องนั้น**. Auto-apply commit การล้างด้วย strategy เดียวกับช่องนั้น; explicit-submit ล้างเฉพาะ draft จนกดค้นหา ส่วนรีเซ็ต commit การล้างทั้งหมดทันที
- เก็บ effective filter / หน้า / ขนาดหน้า **ใน URL (หรือ state ที่แชร์/ย้อนกลับได้เทียบเท่า)**; เมื่อ effective filter เปลี่ยนให้กลับหน้า 1
- เก็บ sort และ filter แบบหลายค่าใน URL ด้วย; การเลือกหลาย tag โดยทั่วไปใช้ OR เว้นแต่ domain ระบุอย่างอื่น
- Explicit-submit วางปุ่มค้นหา/รีเซ็ตชิดขวาและอยู่บรรทัดเดียวกับ input เมื่อพื้นที่พอ; auto-apply ไม่ต้องสร้างปุ่มค้นหาเทียม

เกณฑ์ตัดสินและข้ออ้างที่พบบ่อย: [RATIONALES.md](RATIONALES.md)

## 3) แยก List / View / Edit

| หน้า | ทำได้ | ห้าม |
|------|--------|------|
| **View** | อ่านอย่างเดียว + จัดการ sub-resource (เพิ่ม/ลบ + ยืนยัน + แจ้งผล); header: แก้ไข / ลบ / กลับ | ฟอร์มแก้ฟิลด์หลักบนหน้า view |
| **Edit** | ฟอร์มอย่างเดียว + **บันทึก / ยกเลิก** | ปุ่มลบ / ดู / action อื่นบน edit |
| **List** | search, pagination, row actions | ยัดฟอร์มทั้งก้อน |

เส้นทางหลังบันทึกต้องกำหนดโดยเจตนาและทดสอบตาม origin: edit ที่มาจาก list ต้องกลับ URL เดิมครบ search/filter/sort/page/page size; edit ที่เข้าตรงให้กลับ view. Create จะไป view หรือ list หน้า 1 พร้อม reset filter ให้เลือกตาม contract ของโปรเจกต์และต้องทดสอบ — ห้ามเดาจาก browser history

## 4) Dialog & destructive

- ลบ / ปิดใช้งาน / ปิดรายการ / อนุมัติที่ยกเลิกยาก ฯลฯ → **กล่องยืนยันก่อน** — ห้ามกดทีเดียวหาย
- ระบุ **ชื่อ entity** (`ลบผู้ใช้ **สมชาย ใจดี**?`) + ผลลัพธ์ภาษาคน
- ปุ่มยืนยัน = **คำกริยาจริง** (`ลบผู้ใช้`) ไม่ใช่ `ตกลง`
- **ห้าม jargon หลังบ้านใน UI:** soft-delete, revision/entity log, audit trail ชื่อเทคนิค, status code, stack — map เป็นผลที่ผู้ใช้เข้าใจ (เช่น "นำออกจากรายการ") เฉพาะเมื่อจริงและจำเป็น  
  งาน compliance / audit อยู่ที่ **backend และรายงาน** ไม่ใช่ข้อความใน dialog

## 5) Feedback & states

| State | ต้องมี |
|-------|--------|
| กำลังโหลดทั้งหน้า | skeleton / spinner / ข้อความ "กำลังโหลด…" |
| กำลังโหลดเฉพาะส่วน | skeleton/spinner เฉพาะส่วนนั้น |
| รายการว่าง | empty state + CTA ตามสิทธิ์ |
| ค้นแล้วไม่เจอ | บอกไม่พบผล + ทางล้างตัวกรอง (แยกจากรายการว่างจริง) |
| กำลังทำ action | disable ปุ่ม + ข้อความเช่น "กำลังบันทึก…" / "กำลังลบ…" |
| สำเร็จ | แสดง **toast/flash** ที่ระบุ action/entity ("บันทึกผู้ใช้สำเร็จ") — ห้าม "สำเร็จ" ลอย ๆ |
| ล้มเหลว | แจ้ง error แบบ toast หรือในหน้า — **ห้ามเงียบ** |

หลังเปลี่ยนหน้า/redirect แล้วจะโชว์ "สำเร็จ": ต้องมี **กลไก flash จริง** (query flag, session flash, หรือเทียบเท่า) — **ห้าม claim ว่ามี toast หลัง redirect ถ้ายังไม่มีกลไก**

## 6) Forms & errors

- ส่งฟอร์มแล้วฝั่งเซิร์ฟเวอร์คืน **state ที่ UI ใช้ได้**: ข้อผิดพลาดรายช่อง, ข้อผิดพลาดทั้งฟอร์ม, ค่าที่กรอกไว้, สถานะสำเร็จ
- **ห้ามโยน exception ไปหน้า error เต็มจอ** สำหรับ validation / business error ที่ผู้ใช้แก้ได้
- exception / 500 เฉพาะ system/invariant (บริการล่ม, bug)
- ชั้น service โยน error ภายในได้ แต่ **ชั้นที่คุยกับ UI ต้องแปลงเป็นข้อความผู้ใช้ก่อน**
- **คงค่าที่กรอกเมื่อ error**
- อ้างถึง entity อื่นด้วย **รายการเลือก (select / combobox)** — **ห้ามให้พิมพ์รหัสภายใน/ID เอง**
- ช่องบังคับมีเครื่องหมายบ่งชี้; Enter ในช่องข้อความ = submit; ปิดปุ่ม submit ขณะกำลังบันทึก
- error ใต้ field ต้องไม่ดัน control ข้างเคียงให้แนว input ไม่ตรงกัน; form layout ต้องรองรับพื้นที่ error อย่างสม่ำเสมอ
- visible control ใช้ design-system component เป็นค่าเริ่มต้น (เช่น select/combobox/date picker); ใช้ native control เฉพาะเมื่อเป็น decision ที่ตั้งใจและ behavior/appearance ตรงมาตรฐาน. hidden input ไม่อยู่ในข้อห้ามนี้

### Error taxonomy

| ประเภท | UI |
|--------|-----|
| รายช่อง | ใต้ช่องนั้น |
| ทั้งฟอร์ม | เหนือฟอร์ม ใกล้จุดที่แก้ได้ |
| รายการ/ปุ่มในแถว | กล่องใกล้ action นั้น + บอกวิธีแก้ |
| ไม่มีสิทธิ์ / ไม่พบ | ซ่อนหรือ disable ก่อน; ถ้าหลุดแล้วไปหน้าไม่อนุญาต / ไม่พบ / redirect ตาม policy |
| ระบบ (production) | ข้อความทั่วไป "เกิดข้อผิดพลาด กรุณาติดต่อผู้ดูแลระบบ" — **ห้าม** รหัสภายใน, SQL/ORM raw, stack, ID ดิบ |

## 7) Tables

- header คงที่เมื่อเลื่อน (ถ้าตารางสูง); แถวมี hover; กว้างเกิน → เลื่อนแนวนอนได้ ไม่ดันพัง layout
- วันที่แสดง **พ.ศ.** รูปแบบอ่านง่าย — ห้ามโชว์ ISO/timestamp ดิบให้ผู้ใช้
- ตัวเลขจัดรูปแบบ; คอลัมน์ "จัดการ" กว้างพอ; control ในตารางใช้ขนาดกะทัดรัดตาม design system โปรเจกต์
- status ที่แก้ได้ในตารางใช้ compact action menu/dropdown ที่แสดงสถานะปัจจุบันเป็น trigger; อย่าใช้ placeholder เช่น "เปลี่ยนสถานะ"

## 8) Permission-aware actions

- ไม่มีสิทธิ์ → **ซ่อนหรือ disable** (ถ้า disable ควรมีเหตุผลสั้น ๆ)
- ตรวจสิทธิ์ **ฝั่งเซิร์ฟเวอร์** ก่อน — การซ่อนปุ่มใน UI ไม่ใช่ security
- action ที่เปลี่ยนสถานะสำคัญ / ย้อนยาก: ยืนยัน + ปิดปุ่มตอน pending + แจ้งสำเร็จ/ล้มเหลว + ตรวจสิทธิ์ฝั่งเซิร์ฟเวอร์ + บันทึกประวัติตามกฎโปรเจกต์ (ไม่โชว์ศัพท์เทคนิคของประวัติใน UI)

## 9) Microcopy & a11y

- ภาษาไทยสำหรับ end user; **ห้าม** ข้อความ sprint / dev / internal
- ผูก label กับช่องกรอก; ปุ่มมีแต่ไอคอนต้องมีข้อความสำหรับ screen reader; focus มองเห็นชัด
- status ที่เปลี่ยนแบบ dynamic เช่น loading/success/error ต้องประกาศผ่าน live region, `role="status"`/`role="alert"` หรือกลไกเทียบเท่าตาม component framework
- **องค์ประกอบที่คลิกได้ทุกจุดมี `cursor-pointer`** — ห้ามพึ่ง default ของ browser หรือของ component library: `<button>` HTML มาตรฐานคือ arrow ไม่ใช่มือ, และ shadcn-vue/Radix component อย่าง `DropdownMenuItem`/`SelectItem`/`DropdownMenuSubTrigger`/`DropdownMenuCheckboxItem`/`DropdownMenuRadioItem` มา default เป็น `cursor-default` ตาม semantic ของ Radix เอง (menu item ไม่ใช่ hyperlink) ต้อง override เป็น `cursor-pointer` ทุกจุดที่ผู้ใช้คลิกได้จริง ไม่ใช่แค่ `<a>`; ปุ่มทำลายใช้สไตล์ destructive; ลำดับ primary / secondary ชัด

### ตัวอย่างข้อความ

| สถานการณ์ | ตัวอย่าง |
|-----------|----------|
| สำเร็จ | "บันทึกผู้ใช้สำเร็จ", "ลบเอกสารสำเร็จ" |
| business error | "เลขรายการนี้มีอยู่แล้ว", "สถานะปัจจุบันยังดำเนินการต่อไม่ได้" |
| ยืนยันลบ | "ลบผู้ใช้ **สมชาย ใจดี**? จะไม่แสดงในรายการใช้งานปกติ" |
| ระบบพัง | "เกิดข้อผิดพลาด กรุณาติดต่อผู้ดูแลระบบ" |

---

## ต้นแบบและ reference

เมื่อลงมือ implement ในโปรเจกต์จริง:

1. หา list / form / dialog ที่ **verify แล้วและตรงมาตรฐานนี้** แล้ว clone โครงสร้าง
2. ถ้ายังไม่มีส่วนประกอบที่ใช้ร่วม (เลขหน้า, เลือกจำนวนต่อหน้า, ปุ่ม ✕ ในช่องค้นหา, empty state, flash หลัง redirect) → **สร้างตอน apply** อย่า claim ว่ามีแล้ว
3. ยึด token/sizing จาก design system ของโปรเจกต์นั้น

### ชั้นของ component และการ clone

- UI primitive ที่ไม่รู้จัก business model อยู่ในชั้น design system; shared business component รับ type/contract ของ model ได้โดยตั้งใจ; page-specific composition อยู่ใต้ feature/page นั้น
- ใช้ shared behavior โดยตรงเมื่อ entity ต่างกันเพียงข้อความ/props; ห้ามสร้าง thin wrapper เช่น `DeletePostDialog` ที่ไม่มี behavior ใหม่ เพราะทุก clone จะเพิ่มจุดที่ต้องตามแก้
- รูปแบบ style/layout ที่ใช้ซ้ำให้รวมเป็น semantic CSS class; structure/state/behavior ที่ใช้ซ้ำให้รวมเป็น reusable component. Tailwind utility ในหน้าควรเป็น helper บาง ๆ สำหรับความต่างเฉพาะจุด

### Named-reference parity gate

เมื่อผู้ใช้ระบุ repo, starter, feature หรือเอกสารเป็นต้นแบบ ต้องทำก่อน implement:

1. ยืนยัน path/repository identity และ revision ที่ตรวจ
2. ตรวจ complete tree และอ่าน code/docs/ADR ที่เกี่ยวข้องทั้งหมด; ถ้า reference เป็น docs-only ให้ยอมรับว่าเอกสารคือ source และห้ามอ้างว่ามี code ให้ copy
3. เก็บ parity matrix ในเอกสารควบคุมที่ tracked ของโปรเจกต์ และแนบ inventory ของไฟล์/หัวข้อที่ใช้พิสูจน์ว่า review ครบ relevant scope. แยกทุก contract เป็น `adopt` (นำมาใช้), `stack-native substitute` (แทนด้วยกลไก native ของ stack), หรือ `explicitly excluded/superseded` (ตัดออก/แทนที่ด้วย decision ที่ owner อนุมัติ)
4. `stack-native substitute` ต้องมี test oracle (เกณฑ์ตรวจ behavior ภายนอก) เดียวกับ intent ของ reference ไม่ใช่แค่ใช้ package สำเร็จ
5. ก่อน ship ตรวจ matrix ซ้ำกับ implementation/tests; contract ที่ยังไม่จัดประเภทหรือไม่มี evidence ถือว่างานยังไม่ครบ. หาก reference revision หรือ approved decision เปลี่ยน ให้ invalidate แถวที่ได้รับผลกระทบและ review ใหม่ก่อนใช้หลักฐานเดิม

การ clone ต้องคง behavior ที่พิสูจน์แล้ว ไม่ใช่แค่หน้าตา และห้ามปล่อย omission เงียบ ๆ เพราะ stack ต่างกัน

## Evidence rule

ทุก `[x]` ใน checklist ต้องมีหลักฐาน: path/line, ชื่อเทส, screenshot, หรือผลคำสั่ง  
**ห้าม** ติ๊กจาก "ดูเหมือนทำแล้ว"

## Test minimum (ฟอร์ม/flow หลัก)

- submit ไม่ผ่าน: ค่าที่กรอกยังอยู่ + แสดง error รายช่อง
- สำเร็จ: ข้อมูลถูกสร้าง/อัปเดตจริง หรือยืนยันผ่านชั้น service/ฐานข้อมูล
- business/duplicate: แสดงข้อความในฟอร์มหรือกล่องใกล้ action — ไม่มีหน้า error เต็มจอ
- สิทธิ์: ปุ่มถูกซ่อน/disable หรือถูกปฏิเสธตาม policy
- ถ้ารอบงานสั่งทดสอบเบราว์เซอร์: ยืนยันว่า flow หลักไม่เด้งหน้า error เต็มจอจาก validation

---

## Red flags — STOP แล้วแก้ก่อน ship

- filter strategy ไม่มีเหตุผล/evidence, ยิง request รัว, หรือใช้ไม่สม่ำเสมอในเมนูเดียวกันโดยไม่มี exception ที่พิสูจน์ได้
- pagination แค่ prev/next หรือจำนวนต่อหน้าตายตัวที่ไม่ตรงมาตรฐาน (เริ่ม 10)
- list มีแต่ปุ่ม **"ดู"** — ต้องเข้า view ก่อนถึงแก้/ลบ
- ยืนยันมี **soft-delete / revision / audit / status code** แบบศัพท์เทคนิค
- ปุ่มยืนยัน = **"ตกลง"** แทนคำกริยา
- validation โยน exception → หน้า error เต็มจอ
- ผู้ใช้พิมพ์ **ID/รหัสภายใน** เอง
- บันทึก/ลบแล้ว **เงียบ** (ไม่มีแจ้งผลที่มีกลไกจริง)
- โชว์ปุ่มที่ไม่มีสิทธิ์แล้วพึ่ง error ตอนกด
- ยัดฟอร์ม edit บนหน้า view หรือปุ่มลบบนหน้า edit
- sort เฉพาะหน้าปัจจุบันทั้งที่ pagination อยู่ฝั่งเซิร์ฟเวอร์
- checkbox เลือกหลายรายการหรือ toggle โหมด batch ทั้งที่ backend ไม่มี batch contract
- สร้าง thin entity wrapper รอบ shared dialog/component โดยไม่มี behavior ใหม่
- ใช้ named reference แล้วไม่มี parity matrix หรือยังมี contract ที่ไม่จัดประเภท
- "เดี๋ยว polish" / "MVP พอ" สำหรับข้อใน skill นี้

**เจอ red flag = ยังไม่ ship จุดนั้น — แก้ให้ตรงมาตรฐานก่อน**

ข้ออ้างใต้แรงกดดัน + anti-patterns เต็ม: [RATIONALES.md](RATIONALES.md)

## Quick acceptance paste

งาน list → หมวด List + Search จาก [CHECKLIST.md](CHECKLIST.md)  
งาน form → Form + Error handling  
งานลบ/ปิด → Dialog / Destructive  
ทุกงาน → States & Feedback ที่เกี่ยว + Evidence rule  
