export const dynamic = "force-dynamic";

// TODO (วันที่ 2): แสดงรายการประวัติ (prisma.<model>.findMany เรียงใหม่ → เก่า) ตอนนี้ยังไม่มี login จึงเห็นทุกแถว
// TODO (วันที่ 3): เพิ่มกราฟ (ใช้ RiskChart / MetricChart ที่เตรียมไว้)
// TODO (วันที่ 4): ใส่ await requireUser() และเพิ่ม where: { userId: user.id } ให้เห็นเฉพาะแถวของผู้ล็อกอิน
export default async function HistoryPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">ประวัติ</h1>
      <p className="mt-2 text-[#5C6663]">ยังไม่ได้ทำ: วันที่ 2 จะสร้างรายการ วันที่ 3 เพิ่มกราฟ</p>
    </main>
  );
}
