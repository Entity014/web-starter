import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

// TODO (วันที่ 4): แสดงประวัติของผู้ใช้คนนี้เท่านั้น + กราฟ (ใช้ RiskChart / MetricChart ที่เตรียมไว้)
export default async function HistoryPage() {
  await requireUser();
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">ประวัติ</h1>
      <p className="mt-2 text-[#5C6663]">ยังไม่ได้ทำ: วันที่ 4 จะสร้างหน้านี้</p>
    </main>
  );
}
