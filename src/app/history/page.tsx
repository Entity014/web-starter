export const dynamic = "force-dynamic";

// TODO (วันที่ 2): คัดลอก assignment/day2/lab/history.example.tsx มาทับไฟล์นี้ (ได้กราฟแนวโน้ม + รายการ) ตอนนี้ยังไม่มี login จึงเห็นทุกแถว
// TODO (วันที่ 3): เพิ่ม MetricChart อย่างน้อย 1 ตัว (ที่เตรียมไว้)
// TODO (วันที่ 4): ใส่ await requireUser() และเพิ่ม where: { userId: user.id } ให้เห็นเฉพาะแถวของผู้ล็อกอิน
export default async function HistoryPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">ประวัติ</h1>
      <p className="mt-2 text-[#5C6663]">ยังไม่ได้ทำ: วันที่ 2 จะได้กราฟแนวโน้มกับรายการ วันที่ 3 เพิ่มกราฟอื่น</p>
    </main>
  );
}
