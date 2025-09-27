"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [pdfId, setPdfId] = useState("");

  useEffect(() => {
    const id = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
      /[xy]/g,
      function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      }
    );
    setPdfId(id);
  }, []);

  if (!pdfId) return null; 

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-16">
        {/* PDF Link Button */}
        <div className="flex justify-center mb-12">
          <Link
            href={`/pdf/${pdfId}`}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-black"
          >
            <span className="mr-2">📄</span>
            Open PDF in Modal
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </Link>
        </div>

        {/* PDF ID Display */}
        <div className="text-center mb-8">
          <div className="text-sm text-white dark:text-gray-400">
            PDF ID:{" "}
            <code className="bg-gray-200 text-white dark:bg-gray-700 px-2 py-1 rounded text-xs font-mono">
              {pdfId}
            </code>
          </div>
        </div>
      </div>
    </main>
  );
}
