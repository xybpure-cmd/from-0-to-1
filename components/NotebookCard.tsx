export default function NotebookCard({ title, value }: { title: string; value: string | string[] }) {
  const empty = Array.isArray(value) ? value.length === 0 : !value;
  return <div className="bg-white rounded-xl border p-3"><h4 className="font-semibold text-sm text-primary">{title}</h4><div className="text-sm mt-2 text-slate-700">{empty ? '尚未形成' : Array.isArray(value) ? value.join('；') : value}</div></div>;
}
