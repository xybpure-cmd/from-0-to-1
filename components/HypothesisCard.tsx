import { Hypothesis } from '@/lib/types';
export default function HypothesisCard({ hypotheses }: { hypotheses: Hypothesis[] }) {return <div className='bg-white border rounded-xl p-3'><h4 className='font-semibold text-sm text-primary'>研究假设</h4><ul className='text-sm mt-2 list-disc pl-5'>{hypotheses.length?hypotheses.map((h,i)=><li key={i}>{h.statement}</li>):<li>尚未形成</li>}</ul></div>;}
