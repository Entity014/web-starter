import { PasswordForm } from "./PasswordForm";

export default function SecurityPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-[#111817]">ความปลอดภัย</h1>
      <p className="mt-1 text-base text-[#3F4947]">เปลี่ยนรหัสผ่านที่ใช้เข้าสู่ระบบ</p>
      <PasswordForm />
    </div>
  );
}
