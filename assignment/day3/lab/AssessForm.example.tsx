// ===== ตัวอย่าง: ฟอร์มประเมิน หน้าตาเดียวกับเว็บของผู้สอน (diabetes-risk) =====
// เป้าหมาย: เริ่มจากฟอร์มที่หน้าตาดีอยู่แล้ว แล้วแก้ให้เป็นฟอร์มของโครงงานเรา ไม่ต้องเริ่มจากหน้าเปล่า
// ทำอะไร:
//   1. คัดลอกไฟล์นี้ไปเป็น src/app/assess/AssessForm.tsx แล้วใช้ใน src/app/assess/page.tsx (<AssessForm />)
//   2. แก้ช่องให้ตรงกับตารางข้อมูลใน assignment/day1/homework/design.md ส่วน 2 (เพิ่ม ลบ เปลี่ยนชื่อ หน่วย ได้ตามใจ)
//      name ของทุกช่องต้องตรงกับคีย์ใน src/lib/validation.ts และใน Server Action ของเรา
//   3. แก้ข้อความ สี และหน้าตาได้ตามต้องการ ไม่มีข้อผูกมัด (ทุกอย่างที่เห็นเป็นแค่ Tailwind class)
// ผ่านเมื่อ: เห็นฟอร์มที่มีครบทุกช่องของโครงงานเรา และแสดงข้อความ error ใต้ช่องที่ผิดได้
// หมายเหตุ: ไฟล์นี้เรียก saveAssessment จาก "./actions" ซึ่งแล็บ 4 ค่อยเขียนของจริง ระหว่างแล็บ 1 ให้สร้าง src/app/assess/actions.ts
// ชั่วคราวด้วยโค้ดนี้ก่อน (ไม่อย่างนั้นหน้าจะ error) แล้วแล็บ 4 เขียนทับทั้งไฟล์:
//   "use server";
//   export type FormState = { errors?: Record<string, string[] | undefined>; message?: string; values?: Record<string, string> };
//   export async function saveAssessment(prev: FormState, formData: FormData): Promise<FormState> { void formData; return prev; }

"use client";

import { useActionState } from "react";
import { saveAssessment, type FormState } from "./actions";

const inputClass =
  "mt-1 w-full rounded-lg border border-[#8A938F] bg-white px-3 py-2.5 text-base font-semibold text-[#111817] tabular-nums";

function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  if (!messages?.length) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm font-medium text-rose-700">
      {messages[0]}
    </p>
  );
}

const CHECKBOXES = [
  { name: "hypertension", label: "มีภาวะความดันโลหิตสูง" },
  { name: "dailyActivity", label: "ออกกำลังกายสม่ำเสมอ" },
  { name: "dailyVeggies", label: "กินผักและผลไม้ทุกวัน" },
];

export function AssessForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(saveAssessment, {});
  const errs = state.errors ?? {};
  // React ล้างฟอร์มหลัง action ทำงานเสร็จ จึงส่งค่าที่กรอกกลับมาใส่ใหม่ (ผู้ใช้ไม่ต้องกรอกซ้ำ)
  const v = state.values ?? {};

  return (
    <section className="rounded-xl border border-[#E4E7E2] bg-white p-4 sm:p-5">
      <h2 className="text-base font-bold text-[#111817]">บันทึกค่าสุขภาพของคุณ</h2>

      <form action={formAction} className="mt-3 flex flex-col gap-3" noValidate>
        <fieldset className="grid grid-cols-2 gap-3 rounded-lg border border-[#E4E7E2] bg-[#F7F8F6]/60 p-3">
          <legend className="px-1 text-sm font-semibold text-[#3F4947]">ข้อมูลพื้นฐานและสัดส่วนร่างกาย</legend>

          <div className="col-span-2">
            <label htmlFor="familyHistory" className="block text-sm font-semibold text-[#111817]">
              ประวัติเบาหวานในครอบครัว
            </label>
            <select
              id="familyHistory"
              name="familyHistory"
              defaultValue={v.familyHistory ?? ""}
              aria-invalid={Boolean(errs.familyHistory)}
              aria-describedby={errs.familyHistory ? "family-error" : undefined}
              className={inputClass}
            >
              <option value="" disabled>
                เลือก...
              </option>
              <option value="NONE">ไม่มี</option>
              <option value="SECOND_DEGREE">ญาติห่างออกไป (ปู่ย่าตายาย ลุง ป้า)</option>
              <option value="FIRST_DEGREE">พ่อ แม่ หรือพี่น้อง</option>
            </select>
            <FieldError id="family-error" messages={errs.familyHistory} />
          </div>

          <div>
            <label htmlFor="age" className="block text-sm font-semibold text-[#111817]">
              อายุ (ปี)
            </label>
            <input
              id="age"
              name="age"
              inputMode="numeric"
              autoComplete="off"
              defaultValue={v.age}
              aria-invalid={Boolean(errs.age)}
              aria-describedby={errs.age ? "age-error" : undefined}
              className={inputClass}
            />
            <FieldError id="age-error" messages={errs.age} />
          </div>

          <div>
            <label htmlFor="waistCm" className="block text-sm font-semibold text-[#111817]">
              รอบเอว (ซม.)
            </label>
            <input
              id="waistCm"
              name="waistCm"
              inputMode="decimal"
              autoComplete="off"
              defaultValue={v.waistCm}
              aria-invalid={Boolean(errs.waistCm)}
              aria-describedby={errs.waistCm ? "waist-error" : undefined}
              className={inputClass}
            />
            <FieldError id="waist-error" messages={errs.waistCm} />
          </div>

          <div className="col-span-2">
            <label htmlFor="bmi" className="block text-sm font-semibold text-[#111817]">
              BMI (กก./ม.²)
            </label>
            <input
              id="bmi"
              name="bmi"
              inputMode="decimal"
              autoComplete="off"
              defaultValue={v.bmi}
              aria-invalid={Boolean(errs.bmi)}
              aria-describedby={errs.bmi ? "bmi-error" : undefined}
              className={inputClass}
            />
            <FieldError id="bmi-error" messages={errs.bmi} />
          </div>
        </fieldset>

        <fieldset className="space-y-2 rounded-lg border border-[#E4E7E2] bg-[#F7F8F6]/60 p-3">
          <legend className="px-1 text-sm font-semibold text-[#3F4947]">สุขภาพและพฤติกรรม</legend>
          {CHECKBOXES.map((c) => (
            <label
              key={c.name}
              className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-base text-[#111817]"
            >
              <span>{c.label}</span>
              <input
                type="checkbox"
                name={c.name}
                defaultChecked={v[c.name] === "on"}
                className="h-5 w-5 shrink-0 accent-teal-700"
              />
            </label>
          ))}
        </fieldset>

        {state.message && (
          <p role="alert" className="rounded-lg border border-rose-300 bg-rose-50 p-2.5 text-sm text-rose-900">
            {state.message}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-teal-700 px-5 py-3 text-base font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
        >
          {pending ? "กำลังบันทึก..." : "บันทึกและดูผล"}
        </button>
      </form>
    </section>
  );
}
