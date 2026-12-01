// ===== ตัวอย่าง: หน้าผล /result/[id] หน้าตาเดียวกับเว็บของผู้สอน (diabetes-risk) =====
// เป้าหมาย: เริ่มจากหน้าผลที่หน้าตาดีอยู่แล้ว แล้วแก้ให้เป็นของโครงงานเรา
// ทำอะไร:
//   1. คัดลอกไฟล์นี้ไปเป็น src/app/result/[id]/page.tsx
//   2. แก้ prisma.assessment เป็นชื่อ model ของเรา และแก้ฟิลด์ที่แสดง (ส่วน "ค่าที่กรอก") ให้ตรงกับของเรา
//   3. แก้ LABELS / EXPLAIN / TIPS ให้ตรงกับชื่อระดับความเสี่ยงของเรา (ถ้าไม่ใช่ LOW / MODERATE / HIGH ต้องแก้ทั้งหมด)
//   4. เปิด src/app/RiskGauge.tsx แก้ SEGMENTS ให้ตรงกับจุดตัดของโมเดลเรา
//   5. แก้หน้าตา ข้อความ และสีได้ตามใจ ไม่มีข้อผูกมัด
// ผ่านเมื่อ: กรอกฟอร์มแล้วไปหน้าผลที่เห็นเกจ ระดับ และข้อความ "ไม่ใช่การวินิจฉัย"
// (วันที่ 4 จะแก้ findUnique เป็น findFirst และกรองด้วย userId)

import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { RiskGauge } from "@/app/RiskGauge";

export const dynamic = "force-dynamic";

const LABELS = { LOW: "ต่ำ", MODERATE: "ปานกลาง", HIGH: "สูง" } as const;
const EXPLAIN = {
  LOW: "ปัจจัยที่กรอกยังไม่ชี้ว่าเสี่ยงสูง รักษาพฤติกรรมที่ดีไว้",
  MODERATE: "มีปัจจัยบางอย่างที่ควรระวัง ลองปรับพฤติกรรมและตรวจซ้ำ",
  HIGH: "ปัจจัยที่กรอกชี้ว่าเสี่ยงสูง ควรปรึกษาแพทย์เพื่อตรวจเพิ่มเติม",
} as const;
const TIPS = {
  LOW: ["รักษาพฤติกรรมการกินอาหารสมดุล", "ออกกำลังกายอย่างน้อย 150 นาทีต่อสัปดาห์", "ตรวจคัดกรองซ้ำทุก 1-3 ปี"],
  MODERATE: ["ควบคุมน้ำหนักและรอบเอว", "เพิ่มการออกกำลังกายและผักในมื้ออาหาร", "ตรวจน้ำตาลในเลือดปีละ 1 ครั้ง"],
  HIGH: ["พบแพทย์เพื่อตรวจน้ำตาลในเลือด", "ปรับอาหารและออกกำลังกายตามคำแนะนำของแพทย์", "ตรวจติดตามตามที่แพทย์นัด"],
} as const;
const FAMILY = { NONE: "ไม่มี", SECOND_DEGREE: "ญาติห่างออกไป", FIRST_DEGREE: "พ่อ แม่ หรือพี่น้อง" } as const;

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; // ใน Next 16 params เป็น Promise
  const record = await prisma.assessment.findUnique({ where: { id } });
  if (!record) notFound();

  return (
    <main className="mx-auto max-w-5xl space-y-5 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-[#111817] sm:text-2xl">ผลการประเมิน</h1>
          <p className="mt-0.5 text-sm tabular-nums text-[#5C6663]">
            บันทึกเมื่อ {record.createdAt.toLocaleDateString("th-TH", { dateStyle: "medium" })}
          </p>
        </div>
        <span className="rounded-md border border-[#E4E7E2] bg-white px-2.5 py-1 text-sm font-semibold text-[#5C6663]">
          {record.modelVersion}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="flex flex-col justify-between rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-5">
          <RiskGauge probability={record.probability} riskLevel={record.riskLevel} riskLabel={LABELS[record.riskLevel]} />
          <p className="mt-4 text-base leading-relaxed text-[#111817]">{EXPLAIN[record.riskLevel]}</p>
        </section>

        <section className="flex flex-col justify-between rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-7">
          <div>
            <h2 className="mb-3 text-base font-bold text-[#111817]">คำแนะนำเบื้องต้น</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-base text-[#111817]">
              {TIPS[record.riskLevel].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#E4E7E2] pt-4 text-sm sm:grid-cols-3">
            {[
              ["อายุ", `${record.age} ปี`],
              ["ประวัติครอบครัว", FAMILY[record.familyHistory]],
              ["BMI / รอบเอว", `${record.bmi} / ${record.waistCm} ซม.`],
              ["ความดันโลหิตสูง", record.hypertension ? "มี" : "ไม่มี"],
              ["ออกกำลังกายสม่ำเสมอ", record.dailyActivity ? "ใช่" : "ไม่ใช่"],
              ["กินผักผลไม้ทุกวัน", record.dailyVeggies ? "ใช่" : "ไม่ใช่"],
            ].map(([k, val]) => (
              <div key={k}>
                <dt className="text-[#5C6663]">{k}</dt>
                <dd className="font-semibold text-[#111817]">{val}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E7E2] bg-white p-5">
        <p className="text-sm text-[#5C6663]">
          ผลเป็นการประเมินเบื้องต้นจากโมเดลงานวิจัย ไม่ใช่การวินิจฉัยทางการแพทย์ ควรปรึกษาแพทย์
        </p>
        <div className="flex gap-3">
          <Link href="/history" className="font-semibold text-teal-800 underline">
            ดูประวัติ
          </Link>
          <Link href="/assess" className="font-semibold text-teal-800 underline">
            ประเมินอีกครั้ง
          </Link>
        </div>
      </section>
    </main>
  );
}
