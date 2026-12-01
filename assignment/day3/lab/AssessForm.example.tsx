// ===== ตัวอย่าง: หน้าประเมิน หน้าตาเดียวกับเว็บของผู้สอน (diabetes-risk) =====
// เป้าหมาย: เริ่มจากหน้าที่หน้าตาดีอยู่แล้ว แล้วแก้ให้เป็นของโครงงานเรา ไม่ต้องเริ่มจากหน้าเปล่า
// หน้านี้มี 3 ส่วน: ซ้าย = ฟอร์ม, กลาง = ผลแบบทันที (คำนวณฝั่งเบราว์เซอร์ด้วยฟังก์ชันสมการเดียวกับ server), ขวา = น้ำหนักปัจจัยและคำแนะนำ
// ทำอะไร:
//   1. ดูของจริงก่อน: คัดลอก diabetes.example.ts และ diabetes-ui.example.ts ไปไว้ใน src/lib/ ชื่อ diabetes.ts และ diabetes-ui.ts
//      (เป็นโมเดลตัวอย่างของผู้สอน ใช้ลองรันให้เห็นว่าหน้านี้ทำงานอย่างไร) แล้วคัดลอกไฟล์นี้ไปเป็น src/app/assess/AssessForm.tsx
//   2. เมื่อเข้าใจแล้ว แก้เป็นของเรา: เปลี่ยนช่องให้ตรงกับ design.md ส่วน 2 (เพิ่ม ลบ เปลี่ยนชื่อ หน่วย)
//      แก้ import ให้ชี้ไปที่ฟังก์ชันสมการและข้อความของเรา ลบส่วนที่ไม่ต้องการได้เลย (เช่น น้ำหนักปัจจัยฝั่งขวา)
//      name ของทุกช่องต้องตรงกับคีย์ใน src/lib/validation.ts และ Server Action
//   3. แก้ข้อความ สี และหน้าตาได้ตามต้องการ ไม่มีข้อผูกมัด ทุกอย่างเป็นแค่ Tailwind class
// ผ่านเมื่อ: เห็นหน้าประเมินที่มีครบทุกช่องของโครงงานเรา และแสดง error ใต้ช่องที่ผิดได้
//
// หมายเหตุ: ไฟล์นี้เรียก saveAssessment จาก "./actions" ซึ่งแล็บ 4 ค่อยเขียนของจริง ระหว่างแล็บ 1 ให้สร้าง src/app/assess/actions.ts
// ชั่วคราวด้วยโค้ดนี้ก่อน (ไม่อย่างนั้นหน้าจะ error) แล้วแล็บ 4 เขียนทับทั้งไฟล์:
//   "use server";
//   export type FormState = { errors?: Record<string, string[] | undefined>; message?: string; values?: Record<string, string> };
//   export async function saveAssessment(prev: FormState, formData: FormData): Promise<FormState> { void formData; return prev; }

"use client";

import { useActionState, useState } from "react";
import {
  calculateFactorImpacts,
  type FamilyHistory,
  MODEL_VERSION,
  predictDiabetesRisk,
} from "@/lib/diabetes";
import { FAMILY_HISTORY_LABELS, RECOMMENDATIONS, RISK_EXPLANATIONS, RISK_LABELS } from "@/lib/diabetes-ui";
import { CheckIcon } from "../Icons";
import { RiskGauge } from "../RiskGauge";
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

export function AssessForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(saveAssessment, {});
  const errs = state.errors ?? {};

  // ค่าที่ผู้ใช้กรอก เก็บใน state เพื่อคำนวณผลทันทีที่พิมพ์ (และไม่หายเมื่อ server ตอบ error)
  const [ageInput, setAgeInput] = useState("");
  const [familyHistory, setFamilyHistory] = useState<FamilyHistory>("NONE");
  const [heightInput, setHeightInput] = useState("");
  const [weightInput, setWeightInput] = useState("");
  const [waistInput, setWaistInput] = useState("");
  const [hypertension, setHypertension] = useState(false);
  const [dailyActivity, setDailyActivity] = useState(false);
  const [dailyVeggies, setDailyVeggies] = useState(false);

  const age = Number(ageInput);
  const weightKg = Number(weightInput);
  const heightCm = Number(heightInput);
  const waistCm = Number(waistInput);
  const weightOk = weightKg >= 20 && weightKg <= 300;
  const heightOk = heightCm >= 100 && heightCm <= 250;
  const rawBmi = weightOk && heightOk ? Math.round((weightKg / (heightCm / 100) ** 2) * 10) / 10 : NaN;
  const bmi = rawBmi >= 12 && rawBmi <= 80 ? rawBmi : null;
  const ageOk = ageInput !== "" && Number.isFinite(age) && age >= 18 && age <= 100;
  const waistOk = waistInput !== "" && Number.isFinite(waistCm) && waistCm >= 45 && waistCm <= 180;

  // ผลแบบทันที: ใช้ฟังก์ชันสมการเดียวกับที่ server ใช้ (ฟังก์ชันสมการเป็น pure จึงรันได้ทั้งสองฝั่ง)
  const live =
    ageOk && waistOk && bmi !== null
      ? (() => {
          const input = { age: Math.round(age), familyHistory, bmi, waistCm, hypertension, dailyActivity, dailyVeggies };
          const prediction = predictDiabetesRisk(input);
          const impacts = calculateFactorImpacts(input);
          return {
            ...prediction,
            riskLabel: RISK_LABELS[prediction.riskLevel],
            recommendations: RECOMMENDATIONS[prediction.riskLevel],
            impacts,
            maxImpact: Math.max(0.5, ...impacts.map((i) => Math.abs(i.contribution))),
          };
        })()
      : null;
  const idleImpacts = calculateFactorImpacts({
    age: 0,
    familyHistory: "NONE",
    bmi: 22,
    waistCm: 80,
    hypertension: false,
    dailyActivity: false,
    dailyVeggies: false,
  });

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* ซ้าย: ฟอร์ม */}
      <section className="rounded-xl border border-[#E4E7E2] bg-white p-4 sm:p-5 lg:col-span-4">
        <h2 className="text-base font-bold text-[#111817]">บันทึกค่าสุขภาพของคุณ</h2>

        <form action={formAction} className="mt-3 flex flex-col gap-3" noValidate>
          {/* BMI คำนวณจากน้ำหนักและส่วนสูง แล้วส่งไปกับฟอร์มเป็นช่องซ่อน */}
          <input type="hidden" name="bmi" value={bmi ?? ""} />

          <fieldset className="grid grid-cols-2 gap-3 rounded-lg border border-[#E4E7E2] bg-[#F7F8F6]/60 p-3">
            <legend className="px-1 text-sm font-semibold text-[#3F4947]">ข้อมูลพื้นฐานและสัดส่วนร่างกาย</legend>
            <div className="col-span-2">
              <label htmlFor="familyHistory" className="block text-sm font-semibold text-[#111817]">
                ประวัติเบาหวานในครอบครัว
              </label>
              <select
                id="familyHistory"
                name="familyHistory"
                value={familyHistory}
                onChange={(e) => setFamilyHistory(e.target.value as FamilyHistory)}
                aria-invalid={Boolean(errs.familyHistory)}
                aria-describedby={errs.familyHistory ? "family-error" : undefined}
                className={inputClass}
              >
                {(Object.keys(FAMILY_HISTORY_LABELS) as FamilyHistory[]).map((key) => (
                  <option key={key} value={key}>
                    {FAMILY_HISTORY_LABELS[key]}
                  </option>
                ))}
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
                value={ageInput}
                onChange={(e) => setAgeInput(e.target.value)}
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
                value={waistInput}
                onChange={(e) => setWaistInput(e.target.value)}
                aria-invalid={Boolean(errs.waistCm)}
                aria-describedby={errs.waistCm ? "waist-error" : undefined}
                className={inputClass}
              />
              <FieldError id="waist-error" messages={errs.waistCm} />
            </div>
            <div>
              <label htmlFor="weightKg" className="block text-sm font-semibold text-[#111817]">
                น้ำหนัก (กก.)
              </label>
              <input
                id="weightKg"
                name="weightKg"
                inputMode="decimal"
                autoComplete="off"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                aria-describedby="bmi-result"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="heightCm" className="block text-sm font-semibold text-[#111817]">
                ส่วนสูง (ซม.)
              </label>
              <input
                id="heightCm"
                name="heightCm"
                inputMode="decimal"
                autoComplete="off"
                value={heightInput}
                onChange={(e) => setHeightInput(e.target.value)}
                aria-describedby="bmi-result"
                className={inputClass}
              />
            </div>
            <div id="bmi-result" className="col-span-2 text-sm empty:hidden">
              {errs.bmi && bmi === null && (
                <span role="alert" className="font-medium text-rose-700">
                  กรอกน้ำหนัก 20 - 300 กก. และส่วนสูง 100 - 250 ซม. ให้ถูกต้อง
                </span>
              )}
              {bmi !== null && <span className="text-[#5C6663]">BMI ที่คำนวณได้ {bmi.toFixed(1)}</span>}
            </div>
          </fieldset>

          <fieldset className="space-y-2 rounded-lg border border-[#E4E7E2] bg-[#F7F8F6]/60 p-3">
            <legend className="px-1 text-sm font-semibold text-[#3F4947]">สุขภาพและพฤติกรรม</legend>
            {[
              { name: "hypertension", label: "มีภาวะความดันโลหิตสูง", checked: hypertension, set: setHypertension },
              { name: "dailyActivity", label: "ออกกำลังกายสม่ำเสมอ", checked: dailyActivity, set: setDailyActivity },
              { name: "dailyVeggies", label: "กินผักและผลไม้ทุกวัน", checked: dailyVeggies, set: setDailyVeggies },
            ].map((c) => (
              <label
                key={c.name}
                className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-base text-[#111817] lg:min-h-9"
              >
                <span>{c.label}</span>
                <input
                  type="checkbox"
                  name={c.name}
                  checked={c.checked}
                  onChange={(e) => c.set(e.target.checked)}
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
            className="w-full rounded-lg bg-teal-700 py-3 text-base font-semibold text-white transition-colors hover:bg-teal-800 disabled:opacity-60"
          >
            {pending ? "กำลังบันทึก..." : "บันทึกผลการประเมิน"}
          </button>
        </form>
      </section>

      {/* กลาง: ผลแบบทันที */}
      <section className="flex flex-col justify-between rounded-xl border border-[#E4E7E2] bg-white p-4 sm:p-5 lg:col-span-4">
        <h2 className="mb-2 text-base font-bold text-[#111817]">ผลการประเมินแบบทันที</h2>
        <div className="my-auto py-2">
          <RiskGauge
            probability={live ? live.probability : 0}
            riskLevel={live?.riskLevel}
            riskLabel={live?.riskLabel}
          />
        </div>
        {live && (
          <p className="mt-2 text-base leading-relaxed text-[#111817]">{RISK_EXPLANATIONS[live.riskLevel]}</p>
        )}
        {live && (
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E4E7E2] pt-4 text-center">
            <div className="rounded-lg bg-[#F7F8F6] p-3">
              <span className="block text-sm text-[#5C6663]">Risk Score (Z)</span>
              <span className="mt-1 block text-base font-bold tabular-nums text-[#111817]">{live.zScore.toFixed(2)}</span>
            </div>
            <div className="rounded-lg bg-[#F7F8F6] p-3">
              <span className="block text-sm text-[#5C6663]">เวอร์ชันโมเดล</span>
              <span className="mt-1 block text-sm font-bold text-teal-800">{MODEL_VERSION}</span>
            </div>
          </div>
        )}
      </section>

      {/* ขวา: น้ำหนักปัจจัยและคำแนะนำ */}
      <section className="flex flex-col justify-between gap-5 rounded-xl border border-[#E4E7E2] bg-white p-4 sm:p-5 lg:col-span-4">
        <div>
          <h2 className="mb-3 text-base font-bold text-[#111817]">น้ำหนักปัจจัยที่มีผล</h2>
          <div className="space-y-2">
            {(live?.impacts ?? idleImpacts).map((item) => {
              const widthPct = Math.max(6, Math.round((Math.abs(item.contribution) / (live?.maxImpact ?? 0.5)) * 100));
              const barColor =
                item.direction === "risk" ? "bg-rose-500" : item.direction === "protective" ? "bg-emerald-600" : "bg-[#D5DAD3]";
              return (
                <div key={item.key} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#111817]">{item.label}</span>
                    <span className="font-semibold tabular-nums text-[#5C6663]">
                      {item.contribution > 0 ? `+${item.contribution.toFixed(2)}` : item.contribution.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAECE8]">
                    <div
                      className={`h-full rounded-full transition-all duration-200 ${barColor}`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#E4E7E2] pt-4">
          <h2 className="mb-2.5 text-base font-bold text-[#111817]">คำแนะนำเบื้องต้น</h2>
          {!live && <p className="text-base text-[#5C6663]">จะแสดงเมื่อกรอกข้อมูลครบ</p>}
          <ul className="space-y-2">
            {(live?.recommendations ?? []).map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-[#111817]">
                <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                  <CheckIcon className="h-2.5 w-2.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
