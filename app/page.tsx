"use client";

import { useState } from "react";
import Image from "next/image";
import { procedureImages } from "@/lib/procedureImages";
import type { ProcedureKey } from "@/lib/procedureImages";

const PROCEDURE_OPTIONS = Object.entries(procedureImages).map(([key, val]) => ({
  value: key as ProcedureKey,
  label: val.label,
}));

export default function Home() {
  const [selected, setSelected] = useState<ProcedureKey | "">("");

  const entry = selected ? procedureImages[selected] : null;

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-2xl space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Treatment Explainer
          </h1>
          <p className="mt-1 text-lg text-slate-500">
            Select a procedure to see the diagram.
          </p>
        </div>

        {/* Dropdown card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7">
          <label
            htmlFor="procedure"
            className="block text-xl font-semibold text-slate-800 mb-3"
          >
            Procedure type
          </label>
          <div className="relative">
            <select
              id="procedure"
              value={selected}
              onChange={(e) => setSelected(e.target.value as ProcedureKey)}
              className="w-full appearance-none bg-slate-50 border-2 border-slate-300 text-slate-900 text-xl rounded-2xl py-4 pl-5 pr-12 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
            >
              <option value="" disabled>
                Select a procedure…
              </option>
              {PROCEDURE_OPTIONS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
              <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </div>
        </div>

        {/* Diagram card */}
        {entry && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-7 py-5 border-b border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900">{entry.label}</h2>
            </div>

            {entry.imagePath && (
              <div className="relative w-full h-80 bg-slate-50 border-b border-slate-100">
                <Image
                  src={entry.imagePath}
                  alt={entry.altText}
                  fill
                  className="object-contain p-6"
                  priority
                />
              </div>
            )}

            <div className="px-7 py-6">
              <p className="text-[17px] leading-relaxed text-slate-700">
                {entry.explanation}
              </p>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
