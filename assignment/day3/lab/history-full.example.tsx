// ===== ตัวอย่าง: หน้าประวัติ /history แบบเต็ม หน้าตาเดียวกับเว็บของผู้สอน (diabetes-risk) =====
// เป้าหมาย: ต่อยอดหน้าประวัติของวันที่ 2 (history.example.tsx) ให้มีการ์ดสรุป กราฟแนวโน้ม รายการ กราฟ BMI/รอบเอว และสัดส่วนระดับความเสี่ยง
// ใช้เมื่อไร: ไม่บังคับ ทำเมื่อมีเวลาว่าง (ส่วนเสริมของวันที่ 3) ถ้าอยากได้หน้าประวัติที่สวยแบบนี้
// ทำอะไร:
//   1. คัดลอกไฟล์นี้ไปทับ src/app/history/page.tsx
//   2. แก้ prisma.assessment เป็นชื่อ model ของเรา และฟิลด์ที่กราฟ MetricChart ใช้ (r.bmi, r.waistCm) ให้เป็นค่าของเรา (หรือลบกราฟนั้นออก)
//   3. แก้ import "@/lib/diabetes" และ "@/lib/diabetes-ui" ให้ชี้ไปที่ฟังก์ชันและข้อความของเรา
//   4. วันที่ 4: ใส่ const user = await requireUser() และ where: { userId: user.id } ให้เห็นเฉพาะแถวของตัวเอง
// ผ่านเมื่อ: เห็นหน้าประวัติที่มีกราฟและรายการของโครงงานเรา และไม่มีข้อมูลก็ไม่พัง (มีข้อความสถานะว่าง)

import Link from "next/link";
import { RISK_CUTOFF } from "@/lib/diabetes";
import { RISK_ACTIONS, RISK_BADGES, RISK_LABELS } from "@/lib/diabetes-ui";
import { prisma } from "@/lib/db";
import { ActivityIcon, ChartLineIcon, ChevronRightIcon } from "../Icons";
import { MetricChart } from "./MetricChart";
import { RiskChart } from "./RiskChart";

export const dynamic = "force-dynamic";

const shortDate = (d: Date) => d.toLocaleDateString("th-TH", { day: "numeric", month: "short" });

type Rec = Awaited<ReturnType<typeof prisma.assessment.findMany>>;

function SummaryTiles({ records }: { records: Rec }) {
  const latest = records[records.length - 1];
  const previous = records.length > 1 ? records[records.length - 2] : null;
  const diff = previous ? (latest.probability - previous.probability) * 100 : null;
  const peak = records.reduce((a, b) => (b.probability > a.probability ? b : a));
  const badge = RISK_BADGES[latest.riskLevel];
  const tile = "rounded-xl border border-[#E4E7E2] bg-white p-4 sm:p-5";
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <div className={tile}>
        <p className="text-sm text-[#5C6663]">ประเมินแล้ว</p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-[#111817]">
          {records.length} <span className="text-base font-medium text-[#5C6663]">ครั้ง</span>
        </p>
        <p className="mt-1 text-sm text-[#5C6663]">ล่าสุด {latest.createdAt.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "2-digit" })}</p>
      </div>
      <div className={tile}>
        <p className="text-sm text-[#5C6663]">ความเสี่ยงล่าสุด</p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-[#111817]">{(latest.probability * 100).toFixed(1)}%</p>
        <span className={`mt-1 inline-block rounded-md border px-2 py-0.5 text-sm font-semibold ${badge.style}`}>{RISK_LABELS[latest.riskLevel]}</span>
      </div>
      <div className={tile}>
        <p className="text-sm text-[#5C6663]">เทียบครั้งก่อน</p>
        {diff === null ? (
          <p className="mt-1 text-base text-[#5C6663]">ยังไม่มีครั้งก่อนให้เทียบ</p>
        ) : (
          <>
            <p className={`mt-1 text-3xl font-bold tabular-nums ${diff > 0 ? "text-rose-700" : diff < 0 ? "text-emerald-700" : "text-[#111817]"}`}>
              {diff > 0 ? "+" : ""}
              {diff.toFixed(1)} <span className="text-base font-medium">จุด</span>
            </p>
            <p className="mt-1 text-sm text-[#5C6663]">{diff > 0 ? "ความเสี่ยงเพิ่มขึ้น" : diff < 0 ? "ความเสี่ยงลดลง" : "เท่าเดิม"}</p>
          </>
        )}
      </div>
      <div className={tile}>
        <p className="text-sm text-[#5C6663]">สูงสุดที่เคยได้</p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-[#111817]">{(peak.probability * 100).toFixed(1)}%</p>
        <p className="mt-1 text-sm text-[#5C6663]">{peak.createdAt.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "2-digit" })}</p>
      </div>
    </div>
  );
}

function LevelBreakdown({ records }: { records: Rec }) {
  const levels = ["LOW", "MODERATE", "HIGH"] as const;
  const bar = { LOW: "bg-emerald-600", MODERATE: "bg-amber-500", HIGH: "bg-rose-600" };
  return (
    <ul className="space-y-3">
      {levels.map((lv) => {
        const n = records.filter((r) => r.riskLevel === lv).length;
        return (
          <li key={lv}>
            <div className="flex justify-between text-sm">
              <span className="font-medium text-[#111817]">{RISK_LABELS[lv]}</span>
              <span className="tabular-nums text-[#5C6663]">{n} ครั้ง</span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[#EAECE8]">
              <div className={`h-full rounded-full ${bar[lv]}`} style={{ width: `${(n / records.length) * 100}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}


export default async function HistoryPage() {
  let records: Awaited<ReturnType<typeof prisma.assessment.findMany>> = [];
  try {
    records = await prisma.assessment.findMany({
      orderBy: { createdAt: "asc" },
    });
  } catch (error) {
    console.error("history query failed", error);
    records = [];
  }

  return (
    <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#111817] sm:text-2xl">
            ประวัติและแนวโน้มความเสี่ยงของคุณ
          </h1>
          <p className="mt-0.5 text-sm text-[#5C6663]">
            ติดตามความเปลี่ยนแปลงของระดับความเสี่ยงเบาหวานจากการประเมินแต่ละครั้งของคุณ
          </p>
        </div>
      </div>

      {records.length > 0 && <SummaryTiles records={records} />}

      {records.length === 0 ? (
        <section className="mx-auto max-w-md space-y-4 rounded-xl border border-[#E4E7E2] bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E4E7E2] bg-[#F7F8F6] text-teal-700">
            <ChartLineIcon className="h-6 w-6" />
          </div>
          <h2 className="text-base font-bold text-[#111817]">ยังไม่มีประวัติการบันทึก</h2>
          <p className="text-sm text-[#3F4947]">
            คุณยังไม่มีประวัติการประเมิน ลองเริ่มบันทึกครั้งแรกที่หน้าแรก
          </p>
          <Link
            href="/assess"
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            <ActivityIcon className="h-4 w-4" />
            <span>ไปหน้าประเมิน</span>
          </Link>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <section className="min-w-0 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#111817]">แนวโน้มความเสี่ยง</h2>
              <span className="rounded-md bg-rose-50 px-2 py-0.5 text-sm font-medium text-rose-900 tabular-nums">
                เกณฑ์เสี่ยงสูง {Math.round(RISK_CUTOFF * 100)}%
              </span>
            </div>
            <RiskChart
              cutoff={RISK_CUTOFF}
              data={records.map((r) => ({
                date: r.createdAt.toLocaleDateString("th-TH", { day: "numeric", month: "short" }),
                time: r.createdAt.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
                full: r.createdAt.toLocaleDateString("th-TH", {
                  day: "numeric",
                  month: "short",
                  year: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                percent: Number((r.probability * 100).toFixed(1)),
              }))}
            />
          </section>

          <section className="flex min-w-0 flex-col rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-5">
            <h2 className="mb-3 text-base font-bold text-[#111817]">ประวัติทั้งหมด ({records.length})</h2>
            <div
              className="max-h-[28rem] min-h-0 flex-1 divide-y divide-[#F0F2EF] overflow-y-auto"
              role="region"
              aria-label="ประวัติทั้งหมด เลื่อนดูได้"
              tabIndex={0}
            >
              {[...records].reverse().map((r) => {
                const badge = RISK_BADGES[r.riskLevel];
                return (
                  <div key={r.id} className="flex items-center justify-between py-3">
                    <div>
                                            <span className="text-sm text-[#5C6663] tabular-nums">
                        {r.createdAt.toLocaleDateString("th-TH", {
                          day: "numeric",
                          month: "short",
                          year: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      <span className="block text-sm font-medium text-[#111817]">
                        {RISK_ACTIONS[r.riskLevel]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className={`rounded-md border px-2 py-0.5 text-sm font-semibold tabular-nums ${badge.style}`}>
                        {(r.probability * 100).toFixed(1)}% · {badge.label}
                      </span>
                      <Link
                        href={`/result/${r.id}`}
                        className="inline-flex items-center gap-0.5 text-sm font-semibold text-teal-700 hover:text-teal-900"
                      >
                        <span>ดูผล</span>
                        <ChevronRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {records.length > 0 && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <section className="min-w-0 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-4">
            <h2 className="text-base font-bold text-[#111817]">ดัชนีมวลกาย (BMI)</h2>
            <p className="mb-2 text-sm text-[#5C6663]">ค่าปกติของคนเอเชีย 18.5 - 22.9</p>
            <MetricChart
              unit="BMI"
              band={[18.5, 22.9]}
              bandLabel="ปกติ"
              points={records.map((r) => ({ date: shortDate(r.createdAt), value: r.bmi }))}
            />
          </section>
          <section className="min-w-0 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-4">
            <h2 className="text-base font-bold text-[#111817]">รอบเอว (ซม.)</h2>
            <p className="mb-2 text-sm text-[#5C6663]">เปลี่ยนแปลงตามการประเมินแต่ละครั้ง</p>
            <MetricChart unit="ซม." points={records.map((r) => ({ date: shortDate(r.createdAt), value: r.waistCm }))} />
          </section>
          <section className="min-w-0 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-4">
            <h2 className="text-base font-bold text-[#111817]">สัดส่วนระดับความเสี่ยง</h2>
            <p className="mb-4 text-sm text-[#5C6663]">จากการประเมินทั้งหมด {records.length} ครั้ง</p>
            <LevelBreakdown records={records} />
          </section>
        </div>
      )}
    </main>
  );
}
