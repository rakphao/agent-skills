# Rationalizations & Anti-patterns

> โหลดเมื่อ agent กำลังจะลดมาตรฐานใต้แรงกดดัน (deadline, MVP, authority)  
> กฎหลักอยู่ที่ [SKILL.md](SKILL.md)

## เลือก filter interaction จากต้นทุนและวิธีทำงาน

| แบบ | พฤติกรรม | เลือกเมื่อ |
|-----|----------|-----------|
| **Auto-apply** | ช่องข้อความ debounce ก่อน commit; finite select อาจ commit ทันทีหรือ coalesce ช่วงสั้น; effective filter อยู่ใน URL และกลับหน้า 1 | เงื่อนไขเรียบง่าย, query เบา/เร็ว, ผลลัพธ์ทันทีช่วยงานผู้ใช้ และ request rate ควบคุมได้ |
| **Explicit-submit** | ผู้ใช้จัด draft หลายช่องแล้วกด "ค้นหา" หรือ Enter จึง commit effective filters เข้า URL และยิง query | หลายเงื่อนไขต้องตีความร่วมกัน, ข้อมูลมาก, query แพง, latency สูง หรือต้องให้ผู้ใช้ยืนยันชุดเงื่อนไข |

**Debounce** = หน่วง commit หลังผู้ใช้หยุดพิมพ์เพื่อลด request ต่อเนื่อง; debounce เป็นกลไกของ auto-apply ไม่ใช่เหตุผลว่าหน้านั้นควรใช้ auto-apply

ให้พิจารณาเป็น **surface contract** ไม่ใช่รสนิยมของผู้พัฒนา. หน้าในเมนูเดียวกันควรใช้ commit behavior เดียวกันเมื่อ query cost ใกล้กัน; ความต่างต้องมี evidence จาก volume/performance/contract และถูกบันทึกใน acceptance หรือ parity matrix

---

## Rationalizations

| ข้ออ้าง | ความจริง |
|---------|----------|
| "หน้าอื่น debounce ก็ทำตามได้เลย" | เลือกจาก complexity, volume, query cost และ latency ของ surface นี้ แล้วคง consistency ภายในเมนู; รูปแบบจากหน้าอื่นเป็น evidence ได้แต่ไม่แทน contract |
| "มี debounce แล้ว request คงไม่รัว" | Debounce ลดความถี่แต่ไม่พิสูจน์ว่า query เบาหรือผู้ใช้ไม่ต้องจัดหลายเงื่อนไข; auto-apply ต้องมี rate/latency ที่รับได้และ public-seam test |
| "ทำปุ่มค้นหาไว้ก่อนปลอดภัยกว่า" | ปุ่มค้นหาที่ไม่มีเหตุผลเพิ่มขั้นตอนและทำให้เมนูเดียวกันไม่สม่ำเสมอ; ใช้ explicit-submit เมื่อ draft/commit boundary มีคุณค่าจริง |
| "ใส่ soft-delete ใน dialog เพื่อ compliance" | Compliance อยู่ backend/รายงาน — **UI ต้องภาษาคน** |
| "มีแต่ปุ่มดู ลด clutter" | บังคับเข้า view ก่อนแก้ = คลิกเกิน — row actions ดู/แก้/ลบเป็นมาตรฐาน list |
| "โยน exception แล้ว error boundary จับ" | ผู้ใช้เห็นหน้า error = ระบบพัง; business error ต้องคืน state ให้ฟอร์ม |
| "แจ้งสำเร็จหลัง redirect ยาก ข้ามไป" | ผู้ใช้ไม่เดา — ต้องมี flash จริงหรือ fallback ที่ระบุชัด |
| "ไม่มีเวลาทำ page size / empty state" | ตารางว่างและหน้าที่กระโดด = support ticket; ใช้ checklist ทีละข้อที่เกี่ยว task |
| "หัวหน้าสั่งข้ามได้" | Skill นี้คือ acceptance ของงาน UI — ถ้าขัด ให้แจและขอตัดสินใจชัด ไม่เงียบ ๆ ลดมาตรฐาน |
| "มี reference แล้ว เดี๋ยวดูเฉพาะหน้าที่คล้ายกัน" | Reference เป็น contract ไม่ใช่ mood board — ต้อง pin revision, ตรวจ complete relevant tree และทำ parity matrix ก่อน implement |
| "stack คนละตัว เลยข้าม behavior ได้" | เปลี่ยน implementation ได้ แต่ contract ต้องถูกจัดเป็น stack-native substitute หรือขอ owner ตัดออก ห้าม omission เงียบ ๆ |
| "ทำ checkbox ไว้ก่อนแล้วให้ user เปิดเอง" | Selection เป็น capability ของ resource ไม่ใช่ preference ของผู้ใช้ — backend ต้องเปิดเมื่อมี batch operation จริง; starter เก็บ implementation แบบปิดได้ |
| "wrapper บาง ๆ ช่วยให้ชื่ออ่านง่าย" | ถ้าไม่มี behavior ใหม่ wrapper ทำให้ทุก clone เพิ่มจุดแก้ style/contract; ส่ง props ให้ shared component โดยตรง |
| "กดกลับ browser ก็น่าจะคืนหน้าเดิม" | Navigation contract ต้องส่งและ validate return URL/state อย่างตั้งใจ; browser history ไม่รับประกัน save/redirect/direct-entry |
| "package ใหม่ทำงาน แปลว่า substitute ครบ" | Package identity/health ไม่พิสูจน์ behavior parity — stack-native substitute ต้องผ่าน test oracle เดียวกับ intent ที่แทน |
| "matrix เคยผ่านแล้ว ใช้ต่อได้" | เมื่อ reference revision หรือ approved decision เปลี่ยน หลักฐานแถวที่ได้รับผลหมดอายุและต้อง review ใหม่ |

## Anti-patterns

- ❌ เลือก auto-apply/explicit-submit ตามความชอบรายหน้า โดยไม่มี cost/latency evidence หรือทำให้เมนูเดียวกัน commit คนละแบบโดยไม่บันทึก exception
- ❌ ตารางมีแต่ "ดู" ต้องเข้าไปก่อนแก้  
- ❌ ฟอร์มแก้บนหน้า "ดู"  
- ❌ ลบไม่มียืนยัน / ยืนยันมี soft-delete  
- ❌ บันทึกเงียบ ไม่มีแจ้งผล  
- ❌ พิมพ์ ID ในช่องข้อความ  
- ❌ ข้อความ dev/sprint โชว์ผู้ใช้  
- ❌ exception สำหรับ validation  
- ❌ รหัสภายใน / stack ถึง end user  
- ❌ sort เฉพาะ rows ในหน้าปัจจุบันร่วมกับ server pagination
- ❌ checkbox/toggle batch ที่ backend ยังไม่มี operation รองรับ
- ❌ thin `Delete*Dialog` wrapper ที่มีแต่เปลี่ยนข้อความ
- ❌ business-model component ปะปนกับ UI primitive โดยไม่แบ่ง ownership
- ❌ ใช้ reference repo แล้วไม่มี revision + parity matrix
