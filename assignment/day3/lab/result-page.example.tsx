// ===== ตัวอย่าง: หน้าผล /result/[id] หน้าตาเดียวกับเว็บของผู้สอน (diabetes-risk) =====
// เป้าหมาย: เริ่มจากหน้าผลที่หน้าตาดีอยู่แล้ว แล้วแก้ให้เป็นของโครงงานเรา
// ทำอะไร:
//   1. คัดลอกไฟล์นี้ไปเป็น src/app/result/[id]/page.tsx (ต้องมี src/lib/diabetes.ts และ diabetes-ui.ts จาก AssessForm.example.tsx ก่อน หรือแก้ import เป็นของเรา)
//   2. แก้ prisma.assessment เป็นชื่อ model ของเรา และแก้ฟิลด์ที่แสดง (ส่วน "ค่าที่กรอก" ด้านล่าง) ให้ตรงกับของเรา
//   3. แก้ import ให้ชี้ไปที่ข้อความและฟังก์ชันของเรา เปิด src/app/RiskGauge.tsx แก้ SEGMENTS ให้ตรงกับจุดตัดของโมเดลเรา
//   4. แก้หน้าตา ข้อความ และสีได้ตามใจ ไม่มีข้อผูกมัด
// ผ่านเมื่อ: กรอกฟอร์มแล้วไปหน้าผลที่เห็นเกจ ระดับ ปัจจัย และข้อความ "ไม่ใช่การวินิจฉัย"

import Link from "next/link";
import { notFound } from "next/navigation";
import { calculateFactorImpacts } from "@/lib/diabetes";
import { FAMILY_HISTORY_LABELS, RECOMMENDATIONS, RISK_EXPLANATIONS, RISK_LABELS } from "@/lib/diabetes-ui";
import { prisma } from "@/lib/db";
import { CheckIcon } from "@/app/Icons";
import { RiskGauge } from "@/app/RiskGauge";

export const dynamic = "force-dynamic";

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // วันที่ 4: เปลี่ยนเป็น findFirst({ where: { id, userId: user.id } }) ให้เห็นเฉพาะผลของตัวเอง
  const record = await prisma.assessment.findUnique({ where: { id } });
  if (!record) notFound();

  const riskLabel = RISK_LABELS[record.riskLevel];
  const recommendations = RECOMMENDATIONS[record.riskLevel];
  const impacts = calculateFactorImpacts({
    age: record.age,
    familyHistory: record.familyHistory,
    bmi: record.bmi,
    waistCm: record.waistCm,
    hypertension: record.hypertension,
    dailyActivity: record.dailyActivity,
    dailyVeggies: record.dailyVeggies,
  });
  const maxImpact = Math.max(0.5, ...impacts.map((i) => Math.abs(i.contribution)));

  return (
    <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-[#111817] sm:text-2xl">
            ผลการประเมิน
          </h1>
          <p className="mt-0.5 text-sm text-[#5C6663] tabular-nums">
            บันทึกเมื่อ {record.createdAt.toLocaleDateString("th-TH", { dateStyle: "medium" })}
          </p>
        </div>
        <span className="rounded-md border border-[#E4E7E2] bg-white px-2.5 py-1 text-sm font-semibold text-[#5C6663]">
          {record.modelVersion}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="flex flex-col justify-between rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-5">
          <RiskGauge
            probability={record.probability}
            riskLevel={record.riskLevel}
            riskLabel={riskLabel}
          />
          <p className="mt-4 text-base leading-relaxed text-[#111817]">{RISK_EXPLANATIONS[record.riskLevel]}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E4E7E2] pt-4 text-center">
            <div className="rounded-lg bg-[#F7F8F6] p-3">
              <span className="block text-sm text-[#5C6663]">Risk Score (Z)</span>
              <span className="mt-1 block text-base font-bold text-[#111817] tabular-nums">
                {record.zScore.toFixed(2)}
              </span>
            </div>
            <div className="rounded-lg bg-[#F7F8F6] p-3">
              <span className="block text-sm text-[#5C6663]">BMI / รอบเอว</span>
              <span className="mt-1 block text-sm font-bold text-[#111817] tabular-nums">
                {record.bmi} / {record.waistCm} ซม.
              </span>
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-7">
          <div>
            <h2 className="mb-3 text-base font-bold text-[#111817]">น้ำหนักปัจจัยที่มีผลต่อคะแนน Z</h2>
            <div className="space-y-2.5">
              {impacts.map((item) => {
                const widthPct = Math.max(6, Math.round((Math.abs(item.contribution) / maxImpact) * 100));
                const barColor =
                  item.direction === "risk"
                    ? "bg-rose-500"
                    : item.direction === "protective"
                      ? "bg-emerald-600"
                      : "bg-[#D5DAD3]";
                return (
                  <div key={item.key} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#111817]">{item.label}</span>
                      <span className="font-semibold text-[#5C6663] tabular-nums">
                        {item.contribution > 0 ? `+${item.contribution.toFixed(2)}` : item.contribution.toFixed(2)}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAECE8]">
                      <div className={`h-full rounded-full ${barColor}`} style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#E4E7E2] pt-4 text-sm sm:grid-cols-3">
            {[
              ["อายุ", `${record.age} ปี`],
              ["ประวัติครอบครัว", FAMILY_HISTORY_LABELS[record.familyHistory]],
              ["ความดันโลหิตสูง", record.hypertension ? "มี" : "ไม่มี"],
              ["ออกกำลังกายสม่ำเสมอ", record.dailyActivity ? "ใช่" : "ไม่ใช่"],
              ["กินผักผลไม้ทุกวัน", record.dailyVeggies ? "ใช่" : "ไม่ใช่"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[#5C6663]">{k}</dt>
                <dd className="font-semibold text-[#111817]">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="flex flex-col justify-between gap-4 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-2">
          <h2 className="text-base font-bold text-[#111817]">คำแนะนำเบื้องต้น</h2>
          <ul className="space-y-1.5">
            {recommendations.map((item) => (
              <li key={item} className="flex items-start gap-2 text-base text-[#111817]">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-teal-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2.5">
          <Link
            href="/history"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#8A938F] bg-white px-4 text-sm font-semibold text-[#111817] hover:bg-[#F7F8F6]"
          >
            ดูประวัติ
          </Link>
          <Link
            href="/assess"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800"
          >
            ประเมินอีกครั้ง
          </Link>
        </div>
      </section>

      <p className="text-sm text-[#5C6663]">
        ผลเป็นการประเมินเบื้องต้นจากโมเดลงานวิจัย ไม่ใช่การวินิจฉัยทางการแพทย์ ควรปรึกษาแพทย์
      </p>
    </main>
  );
}
