# UI/UX Acceptance Checklist — Thai Enterprise Admin / CRUD

> **Owner Acceptance Standard:** ใช้คู่กับ [SKILL.md](SKILL.md). เมื่อสร้างหรือ review หน้า CRUD ให้โหลด checklist นี้โดยอัตโนมัติ แล้วใช้ทุกข้อในหมวดที่เกี่ยวข้องเป็น Acceptance. Agent ห้ามตัดข้อเอง; conflict ต้องส่งให้ owner ตัดสิน. ทุก `[x]` ต้องแนบ evidence (path/line, ชื่อเทส, screenshot, หรือผลคำสั่ง).

## List page
- [ ] มี Search section ด้านบน (ดูหมวด Search / Filter bar) ทำงานจริง
- [ ] pagination เป็น **เลขหน้าเรียงกัน** (ไม่ใช่แค่ ก่อนหน้า/ถัดไป)
- [ ] เลือก **จำนวนต่อหน้าได้ (เริ่มต้น 10)** — ตัวเลือก 10/20/50
- [ ] แสดง **จำนวนรวม + ช่วง** ("1–10 จาก N")
- [ ] แต่ละแถวมี row actions **ดู / แก้ไข / ลบ(หรือปิดใช้งาน)** — ไม่ต้องเข้าหน้าดูก่อนถึงแก้ได้
- [ ] **ชื่อ/หัวข้อในแถวคลิกไปหน้า "ดู" ได้** (เป็นลิงก์)
- [ ] action ที่ไม่มีสิทธิ์ถูก **ซ่อน/disable** (ไม่ใช่กดแล้ว error)
- [ ] ไม่มีข้อมูล → empty state + CTA (ไม่ใช่ตารางเปล่า)
- [ ] สถานะ filter/หน้า/ขนาดหน้า แชร์/ย้อนกลับได้ (เช่น ใน URL)
- [ ] sort ทำฝั่งเซิร์ฟเวอร์ด้วย whitelist; URL เก็บ field/direction และ header แสดงทิศทาง
- [ ] แถวคู่/คี่และ hover เห็นชัด; status/date/action กว้างพอดี และ actions ชิดขวาอยู่แถวเดียวเมื่อพื้นที่พอ
- [ ] จำนวนต่อหน้าอยู่กับ pagination; popup เปิดได้โดยไม่ถูกขอบ container/viewport ตัด
- [ ] row selection แสดงเฉพาะเมื่อ backend capability เปิดให้ resource ที่มี batch operation จริง; ไม่มี UI toggle เปิดโหมดเอง

## Search / Filter bar
- [ ] ระบุ strategy เป็น **auto-apply** หรือ **explicit-submit** พร้อมหลักฐาน complexity / volume / query cost / latency; หน้าในเมนูเดียวกันสม่ำเสมอหรือมี exception ที่พิสูจน์ได้
- [ ] Auto-apply: ช่องข้อความ debounce, finite select commit/coalesce โดยไม่ยิง request รัว และ effective filter ทุกครั้งกลับหน้า 1
- [ ] Explicit-submit: draft ไม่เปลี่ยน URL/query จนกด **"ค้นหา"** หรือ Enter; submit แล้วกลับหน้า 1
- [ ] มีปุ่ม **"รีเซ็ต"** — ล้างทุกช่อง + กลับหน้า 1
- [ ] **ทุกตัวกรองมี label** (ไม่พึ่ง placeholder อย่างเดียว)
- [ ] ช่องข้อความเป็น **กลุ่ม input มีปุ่ม ✕ ล้างเฉพาะช่อง**; clear ใช้ commit semantics ตาม strategy และ Reset commit การล้างทั้งหมดทันที
- [ ] เมื่อ effective filter เปลี่ยน → กลับหน้า 1
- [ ] URL เก็บ sort และ filter หลายค่า; semantics แบบ AND/OR ถูกกำหนดตาม domain
- [ ] Explicit-submit วางปุ่มค้นหา/รีเซ็ตชิดขวาและอยู่ row เดียวกับ input เมื่อพื้นที่พอ; auto-apply ไม่แสดงปุ่มค้นหาที่ไม่มีหน้าที่

## View page (ดู)
- [ ] รายละเอียด **อ่านอย่างเดียว** (ไม่มีฟอร์มแก้ไขฟิลด์หลักบนหน้านี้)
- [ ] ส่วนจัดการ sub-resource แยกชัด มี **เพิ่ม(เลือก)/ลบ(ยืนยัน)/แจ้งผล**
- [ ] header มีปุ่ม **แก้ไข / ลบ(ปิดใช้งาน) / กลับ**
- [ ] ลบ/ปิดใช้งานบน header เปิด **กล่องยืนยัน**

## Edit page (แก้ไข)
- [ ] **ฟอร์มอย่างเดียว** + ปุ่ม **บันทึก / ยกเลิก** เท่านั้น (ไม่มีปุ่ม action อื่น)
- [ ] edit จาก list บันทึก/ยกเลิกแล้วกลับ list URL เดิมครบ search/filter/sort/page/page size; direct edit กลับ view เว้นแต่ project contract ที่อนุมัติระบุอย่างอื่น
- [ ] create ทั้ง success/cancel destination ถูกบันทึกเป็น project contract ที่ owner อนุมัติและทดสอบ (เช่น view หรือ list หน้า 1 reset filter)

## Form (ทุกฟอร์ม)
- [ ] คืน state ให้ UI + error ใต้ช่อง; **ไม่โยน exception เพื่อ validation**
- [ ] **คงค่าที่กรอกเมื่อ error**
- [ ] validation/business error คืน state ที่ UI แสดงได้ (รายช่อง / ทั้งฟอร์ม / สำเร็จ)
- [ ] รหัส error ภายในถูก map เป็นข้อความไทยก่อนแสดง UI
- [ ] อ้างถึง entity ด้วย **select/combobox ไม่ใช่พิมพ์ ID**
- [ ] ช่อง required มีเครื่องหมายบ่งชี้
- [ ] **disable submit ขณะ pending** + ข้อความ "กำลังบันทึก…"; Enter = submit
- [ ] สำเร็จหลังเปลี่ยนหน้ามี flash จริง หรือระบุ fallback ชัด — ไม่ claim แจ้งผลลอย ๆ
- [ ] field error ไม่ทำให้ input/control ข้างเคียงเสียแนว
- [ ] visible select/combobox/date/datetime ใช้ design-system component; native control มีเหตุผลที่บันทึกไว้ (ยกเว้น hidden input)

## Error handling
- [ ] field error แสดงใต้ field
- [ ] form error แสดงเหนือฟอร์ม
- [ ] error ของ action ในแถวแสดงในกล่องใกล้ action
- [ ] permission action ถูกซ่อน/disable ก่อน; หลุดแล้วจัดการตาม policy (ไม่อนุญาต / ไม่พบ / redirect)
- [ ] production system error ไม่แสดง stack/รหัสภายในต่อผู้ใช้
- [ ] ส่งฟอร์มแบบไม่มี state กลับ ใช้เฉพาะเมื่อไม่มี validation/business error ที่ผู้ใช้ต้องแก้ในหน้าเดิม

## Dialog / Destructive
- [ ] เปิดกล่องยืนยันก่อนทำลาย (ไม่กดทีเดียวหาย)
- [ ] **ระบุชื่อ entity** + ผลลัพธ์ภาษาคน; ปุ่มยืนยันเป็นคำกริยา ("ลบผู้ใช้")
- [ ] **ไม่มีข้อความเทคนิค/หลังบ้าน** (soft-delete, audit, revision, status code) ใน UI
- [ ] action สำคัญ disable ขณะ pending และมีแจ้งสำเร็จ/ล้มเหลว
- [ ] action สำคัญตรวจ permission ฝั่งเซิร์ฟเวอร์ และบันทึกประวัติตามกฎโปรเจกต์เมื่อ mutation สำเร็จ

## States & Feedback
- [ ] **กำลังโหลด** มี spinner/skeleton/"กำลังโหลด…" ทุกหน้า/ส่วนที่ดึงข้อมูล
- [ ] **error** มีแจ้งผลที่บอกสาเหตุพอเข้าใจ (ไม่เงียบ)
- [ ] **สำเร็จ** แสดง toast/flash และบอกว่าอะไรสำเร็จ เช่น "บันทึกผู้ใช้สำเร็จ"
- [ ] ทุก list/ส่วนว่าง → empty state
- [ ] ค้นแล้วไม่เจอ แยกจากรายการว่าง และมีทางล้างตัวกรอง
- [ ] action ล้มเหลวไม่เงียบ และไม่เด้งหน้า error เต็มจอสำหรับ error ที่ผู้ใช้แก้ได้

## Test minimum (ฟอร์มสำคัญ / flow หลัก)
- [ ] invalid submit: ค่าที่กรอกยังอยู่ + แสดง field errors
- [ ] success path สร้าง/อัปเดตข้อมูลจริง
- [ ] business/duplicate แสดงข้อความในฟอร์มหรือกล่องใกล้ action
- [ ] ทดสอบสิทธิ์: ปุ่มถูกซ่อน/disable หรือถูกปฏิเสธ
- [ ] ถ้ารอบงานสั่งทดสอบเบราว์เซอร์: flow หลักไม่เด้งหน้า error เต็มจอจาก validation

## Microcopy & a11y
- [ ] ภาษาไทย end-user; **ไม่มีข้อความ dev/internal/ID ดิบ** หลุดออกจอ
- [ ] วันที่เป็น **พ.ศ.** อ่านง่าย
- [ ] label ผูกช่องกรอก; ปุ่มไอคอนอย่างเดียวมีข้อความสำหรับ screen reader; focus เห็นชัด
- [ ] loading/success/error ที่เปลี่ยนแบบ dynamic ประกาศผ่าน live region, `role="status"`/`role="alert"` หรือกลไกเทียบเท่า
- [ ] **องค์ประกอบคลิกได้ทุกจุดมี `cursor-pointer`** — รวม `<button>`, row action, menu/select item, tab, checkbox/switch label ที่คลิกได้; ห้ามปล่อยตาม default ของ browser (`<button>` = arrow) หรือ default ของ component library (shadcn-vue/Radix `DropdownMenuItem`, `SelectItem` ฯลฯ ใช้ `cursor-default` ตาม semantic ของ Radix เอง) ต้อง override เป็น `cursor-pointer` ทุกจุดที่คลิกจริง; ปุ่มทำลายใช้สไตล์ destructive
- [ ] ยึด sizing/tokens ตาม design system ของโปรเจกต์

## Cloneability & named-reference parity
- [ ] แยก UI primitive, shared business-model component และ page-specific composition ถูกชั้น
- [ ] ไม่มี thin entity wrapper รอบ shared behavior หากไม่มี behavior ใหม่
- [ ] style/layout ซ้ำรวมเป็น semantic class; structure/state/behavior ซ้ำรวมเป็น reusable component
- [ ] ระบุ reference identity/revision และแนบ inventory ที่พิสูจน์ว่าได้ตรวจ complete relevant tree/code/docs/ADR ใน scope
- [ ] parity matrix อยู่ในเอกสาร tracked และจัดทุก contractเป็น adopt / stack-native substitute / explicitly excluded or superseded พร้อม evidence; substitute มี test oracle เทียบ intent เดิม
- [ ] เมื่อ reference revision/decision เปลี่ยน แถวที่ได้รับผลถูก invalidate และ review ใหม่; ไม่มี gap ที่ไม่จัดประเภท
