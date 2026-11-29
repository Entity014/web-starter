"use client";

import { DownloadIcon } from "./Icons";

// The button opens the browser print dialog; "Save as PDF" there produces the file. No dependency needed.
// shortcut: a one-click PDF download needs a PDF library, add one if the print dialog step is too much for users.

export function DownloadPdfButton({ filename }: { filename: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        // The print dialog proposes the page title as the PDF file name.
        const previous = document.title;
        document.title = filename;
        window.print();
        document.title = previous;
      }}
      className="inline-flex h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800"
    >
      <DownloadIcon className="h-4 w-4" />
      <span>ดาวน์โหลด PDF</span>
    </button>
  );
}
