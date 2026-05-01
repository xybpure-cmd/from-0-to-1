'use client';
export default function ExportButton({ onExport }: { onExport: () => void }) { return <button className="bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 text-white text-sm font-semibold px-3.5 py-2 rounded-xl shadow-[0_8px_20px_rgba(102,102,239,0.35)] ring-1 ring-white/50 hover:brightness-110 transition" onClick={onExport}>导出 Markdown</button>; }
