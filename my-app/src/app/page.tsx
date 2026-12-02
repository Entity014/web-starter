import { redirect } from "next/navigation";

// หน้าแรกชั่วคราว: ไปหน้าประเมินเลย (วันที่ 4 มีหน้าแรกเต็มรูปแบบ)
export default function Home() {
  redirect("/assess");
}
