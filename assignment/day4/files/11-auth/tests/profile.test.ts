import { describe, expect, it } from "vitest";
import { ageFromBirthDate, formatBirthDate, maskBirthDate, parseBirthDate } from "../src/lib/profile";

describe("ageFromBirthDate", () => {
  const today = new Date(2026, 10, 28); // 28 Nov 2026

  it("counts the birthday on the day itself", () => {
    expect(ageFromBirthDate(new Date(Date.UTC(1990, 10, 28)), today)).toBe(36);
  });

  it("does not count a birthday that has not happened yet this year", () => {
    expect(ageFromBirthDate(new Date(Date.UTC(1990, 10, 29)), today)).toBe(35);
  });

  it("counts a birthday earlier this year", () => {
    expect(ageFromBirthDate(new Date(Date.UTC(1990, 0, 1)), today)).toBe(36);
  });
});

describe("parseBirthDate", () => {
  it("reads DD/MM/YYYY", () => {
    expect(formatBirthDate(parseBirthDate("15/06/1980")!)).toBe("15/06/1980");
  });

  it("reads a Buddhist Era year", () => {
    expect(formatBirthDate(parseBirthDate("15/06/2523")!)).toBe("15/06/1980");
  });

  it("rejects dates that do not exist", () => {
    expect(parseBirthDate("31/02/1990")).toBeNull();
    expect(parseBirthDate("1990-06-15")).toBeNull();
    expect(parseBirthDate("")).toBeNull();
  });
});

describe("maskBirthDate", () => {
  it("inserts slashes while typing and drops non-digits", () => {
    expect(maskBirthDate("2")).toBe("2");
    expect(maskBirthDate("281")).toBe("28/1");
    expect(maskBirthDate("28112530")).toBe("28/11/2530");
    expect(maskBirthDate("28/11/25301234")).toBe("28/11/2530");
  });
});
