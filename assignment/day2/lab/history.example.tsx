// ===== ตัวอย่าง: หน้าประวัติ (แล็บวัน 2 ตอน "ดูผลที่บันทึก") =====
// เป้าหมาย: บันทึกจากเบราว์เซอร์แล้วเห็นกราฟกับรายการขึ้นในหน้า /history
// ทำอะไร:
//   1. คัดลอกไฟล์นี้ไปทับ src/app/history/page.tsx
//   2. ลบ // TODO ท้ายบรรทัดที่ต้องแก้ แล้วตั้ง CUTOFF เป็นจุดตัดของโมเดลเรา (ค่า 0 ถึง 1)
//   3. ถ้า model ของเราไม่ได้ชื่อ Assessment ให้แก้ prisma.assessment เป็นชื่อของเรา
//      (ต้องมีฟิลด์ probability เป็น Float และ createdAt เป็น DateTime ตามที่เขียนในแล็บ 4)
// ผ่านเมื่อ: หลัง POST /api/risk แถวใหม่ขึ้นในกราฟและในรายการ
// หมายเหตุ: ตอนนี้ยังไม่มี login ทุกคนเห็นทุกแถว วันที่ 4 จะใส่ requireUser() และ where: { userId }

import { prisma } from "@/lib/db";
import { RiskChart } from "./RiskChart";

export const dynamic = "force-dynamic";

const CUTOFF = 0.35; // TODO: จุดตัดของโมเดลเรา (0 ถึง 1)

const dateTime = (d: Date) =>
  d.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "2-digit", hour: "2-digit", minute: "2-digit" });

export default async function HistoryPage() {
  const records = await prisma.assessment.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6 lg:p-8">
      <h1 className="text-xl font-bold text-[#111817] sm:text-2xl">ประวัติและแนวโน้มความเสี่ยง</h1>

      {records.length === 0 ? (
        <section className="rounded-xl border border-[#E4E7E2] bg-white p-8 text-center">
          <h2 className="text-base font-bold text-[#111817]">ยังไม่มีประวัติการบันทึก</h2>
          <p className="mt-1 text-sm text-[#3F4947]">ลองส่ง POST /api/risk แล้วรีเฟรชหน้านี้</p>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <section className="min-w-0 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#111817]">แนวโน้มความเสี่ยง</h2>
              <span className="rounded-md bg-rose-50 px-2 py-0.5 text-sm font-medium text-rose-900 tabular-nums">
                เกณฑ์เสี่ยงสูง {Math.round(CUTOFF * 100)}%
              </span>
            </div>
            <RiskChart
              cutoff={CUTOFF}
              data={records.map((r) => ({
                date: r.createdAt.toLocaleDateString("th-TH", { day: "numeric", month: "short" }),
                time: r.createdAt.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
                full: dateTime(r.createdAt),
                percent: Number((r.probability * 100).toFixed(1)),
              }))}
            />
          </section>

          <section className="min-w-0 rounded-xl border border-[#E4E7E2] bg-white p-5 sm:p-6 lg:col-span-5">
            <h2 className="mb-3 text-base font-bold text-[#111817]">ประวัติทั้งหมด ({records.length})</h2>
            <ul className="max-h-[28rem] divide-y divide-[#F0F2EF] overflow-y-auto">
              {[...records].reverse().map((r) => (
                <li key={r.id} className="flex items-center justify-between py-3">
                  <span className="text-sm text-[#5C6663] tabular-nums">{dateTime(r.createdAt)}</span>
                  <span className="rounded-md border border-[#E4E7E2] px-2 py-0.5 text-sm font-semibold tabular-nums">
                    {(r.probability * 100).toFixed(1)}%
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </main>
  );
}
