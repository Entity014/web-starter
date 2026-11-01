import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Starter",
  description: "Starter สำหรับคอร์ส From Idea to Live Web",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
