import type { FamilyHistory, RiskLevel } from "./diabetes";

export const RISK_LABELS: Record<RiskLevel, string> = {
  LOW: "ความเสี่ยงต่ำ",
  MODERATE: "ความเสี่ยงปานกลาง",
  HIGH: "ความเสี่ยงสูง",
};

export const RISK_BADGES: Record<RiskLevel, { label: string; style: string }> = {
  LOW: { label: "ต่ำ", style: "bg-emerald-50 text-emerald-900 border-emerald-300" },
  MODERATE: { label: "ปานกลาง", style: "bg-amber-50 text-amber-900 border-amber-300" },
  HIGH: { label: "สูง", style: "bg-rose-50 text-rose-900 border-rose-300" },
};

export const FAMILY_HISTORY_LABELS: Record<FamilyHistory, string> = {
  NONE: "ไม่มีประวัติ",
  SECOND_DEGREE: "ญาติสายรอง",
  FIRST_DEGREE: "ญาติสายตรง",
};

export const RECOMMENDATIONS: Record<RiskLevel, string[]> = {
  LOW: [
    "รักษาพฤติกรรมการกินอาหารสมดุล ลดน้ำตาลและเครื่องดื่มรสหวาน",
    "ออกกำลังกายระดับปานกลางอย่างน้อย 150 นาทีต่อสัปดาห์",
    "ตรวจคัดกรองระดับน้ำตาลในเลือดซ้ำทุก 1-3 ปี",
  ],
  MODERATE: [
    "ควบคุมน้ำหนักและรอบเอวให้อยู่ในเกณฑ์มาตรฐาน",
    "เพิ่มการออกกำลังกายสม่ำเสมอและเพิ่มผักใบเขียวในมื้ออาหาร",
    "ควรตรวจระดับน้ำตาลในเลือด (FBS) เพื่อติดตามปีละ 1 ครั้ง",
  ],
  HIGH: [
    "แนะนำพบแพทย์หรือคลินิกใกล้บ้านเพื่อตรวจระดับน้ำตาลในเลือด (FBS / HbA1c)",
    "คุมความดันโลหิต ลดอาหารแป้งขัดสี หวาน และไขมันอิ่มตัว",
    "วางแผนปรับพฤติกรรมและติดตามผลสุขภาพอย่างใกล้ชิด",
  ],
};

/** Plain-language explanation shown next to the gauge. */
export const RISK_EXPLANATIONS: Record<RiskLevel, string> = {
  LOW: "จากข้อมูลที่กรอก โอกาสที่จะเป็นเบาหวานชนิดที่ 2 อยู่ในระดับต่ำ ขอให้รักษาพฤติกรรมที่ดีไว้ และตรวจสุขภาพตามนัดเป็นประจำ",
  MODERATE:
    "มีปัจจัยบางอย่างที่ทำให้โอกาสเป็นเบาหวานสูงกว่าคนทั่วไปเล็กน้อย การปรับอาหาร ลดรอบเอว และออกกำลังกายสม่ำเสมอช่วยลดความเสี่ยงได้",
  HIGH: "ปัจจัยที่กรอกรวมกันทำให้โอกาสเป็นเบาหวานค่อนข้างสูง ควรตรวจระดับน้ำตาลในเลือดกับสถานพยาบาล และเริ่มปรับพฤติกรรมตั้งแต่ตอนนี้",
};

/** Short follow-up action shown beside each assessment in the history lists. */
export const RISK_ACTIONS: Record<RiskLevel, string> = {
  LOW: "ตรวจน้ำตาลซ้ำทุก 1-3 ปี",
  MODERATE: "ตรวจน้ำตาลซ้ำทุกปี",
  HIGH: "ไปตรวจน้ำตาลที่สถานพยาบาล",
};

/** BMI reading for Asian adults (WHO Asia-Pacific cut-offs), used in the printed report. */
export function bmiInterpretation(bmi: number): string {
  if (bmi < 18.5) return "น้อย";
  if (bmi < 23) return "ปกติ";
  if (bmi < 25) return "เริ่มเกิน";
  return "เกิน";
}
