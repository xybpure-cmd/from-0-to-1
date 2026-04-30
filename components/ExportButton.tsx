'use client';
export default function ExportButton({ onExport }: { onExport: () => void }) { return <button className="bg-primary text-white text-sm px-3 py-2 rounded-lg" onClick={onExport}>导出 Markdown</button>; }
