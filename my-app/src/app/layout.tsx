import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import Link from "next/link";
import { BrandMarkIcon } from "./Icons";
import "./globals.css";

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

// [แก้] วัน 3: ตั้งชื่อเว็บและคำอธิบายของโครงงานคุณ (ที่นี่และในแท็ก <span> ด้านล่าง)
export const metadata: Metadata = {
  // TODO: ใส่ชื่อเว็บของโครงงานคุณ
  title: "Stroke Risk Assessment",
  // TODO: เขียนคำอธิบายสั้นๆ ของเว็บ
  description: "เว็บประเมินความเสี่ยงโรคหลอดเลือดสมองตีบเบื้องต้น",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={plexThai.variable}>
      <body suppressHydrationWarning className="flex min-h-screen flex-col bg-[#F7F8F6] text-[#111817]">
        <header className="sticky top-0 z-20 border-b border-[#E4E7E2] bg-white/95 backdrop-blur-md print:hidden">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <Link href="/" className="flex items-center gap-2.5 rounded-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white">
                <BrandMarkIcon className="h-4 w-4" />
              </span>
              {/* TODO: ใส่ชื่อเว็บของโครงงานคุณ (ให้ตรงกับ title ด้านบน) */}
              <span className="text-sm font-bold text-[#111817]">Stroke Risk Assessment</span>
            </Link>
            <nav className="flex gap-4 text-sm font-semibold">
              <Link href="/assess" className="hover:text-teal-700">ประเมิน</Link>
              <Link href="/history" className="hover:text-teal-700">ประวัติ</Link>
            </nav>
          </div>
        </header>

        <div id="main" className="mx-auto w-full flex-1">{children}</div>

        <footer className="border-t border-[#E4E7E2] bg-white px-4 py-3 text-center text-sm text-[#5C6663] print:hidden">
          ผลเป็นการประเมินเบื้องต้นจากโมเดลงานวิจัย ไม่ใช่การวินิจฉัยทางการแพทย์ ควรปรึกษาแพทย์
        </footer>
      </body>
    </html>
  );
}
