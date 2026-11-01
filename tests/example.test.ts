import { describe, expect, it } from "vitest";

// test ตัวอย่าง: ไว้เช็กว่า npm test รันได้ ลบทิ้งได้เมื่อมี test จริง
describe("example", () => {
  it("1 + 1 = 2", () => {
    expect(1 + 1).toBe(2);
  });
});
