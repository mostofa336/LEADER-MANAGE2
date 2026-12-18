import React from 'react';
import type { HifzRecord } from '../../types';
import { formatShortDate } from '../../utils';

interface HifzTabProps {
  logs: HifzRecord[];
}

export const HifzTab: React.FC<HifzTabProps> = ({ logs }) => {
  const sorted = [...logs].sort((a, b) => b.date.localeCompare(a.date));
  const loggedParas = new Set(sorted.map((l) => Number(l.paraNo)));
  const currentMaxPara = sorted.reduce((m, l) => Math.max(m, Number(l.paraNo || 0)), 0);
  const pct = Math.min(100, Math.round((currentMaxPara / 30) * 100));

  return (
    <div className="space-y-6">
      {/* 30 Para Progress Matrix */}
      <section className="editorial-surface rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#112420] dark:text-white">৩০ পারা হিফজ ট্র্যাকার</h2>
            <p className="text-xs text-[#576763] dark:text-slate-400 mt-0.5">
              সবক ও সবকী রেকর্ডের ভিত্তিতে বর্তমান পারা অগ্রগতি
            </p>
          </div>
          <div className="text-sm font-mono font-bold tabular-nums text-[#0f766e] dark:text-teal-400">
            বর্তমান সর্বোচ্চ পারা: {currentMaxPara > 0 ? `${currentMaxPara} / 30 (${pct}%)` : '—'}
          </div>
        </div>

        <div className="h-2 w-full rounded-full bg-[#e4e0d5] dark:bg-white/10 overflow-hidden mb-5">
          <div
            className="h-full rounded-full bg-[#0a2e2a] dark:bg-[#0f766e] transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-10 lg:grid-cols-15 gap-2">
          {Array.from({ length: 30 }, (_, idx) => {
            const para = idx + 1;
            const isRecorded = loggedParas.has(para);
            const isPrior = currentMaxPara > 0 && para < currentMaxPara;

            return (
              <div
                key={para}
                className={`rounded-lg py-2.5 text-center font-mono text-xs font-semibold tabular-nums transition-colors ${
                  isRecorded
                    ? 'bg-[#0a2e2a] text-amber-300 dark:bg-[#0f766e] dark:text-white'
                    : isPrior
                    ? 'bg-[#eef6f4] text-[#0f766e] border border-[#0f766e]/30 dark:bg-teal-900/30 dark:text-teal-300'
                    : 'editorial-inset text-[#576763] dark:text-slate-400'
                }`}
              >
                {para}
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-[#576763] dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-[#0a2e2a] dark:bg-[#0f766e]" />
            চলমান / রেকর্ডকৃত পারা
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-3 rounded border border-[#0f766e]/40 bg-[#eef6f4] dark:bg-teal-900/30" />
            সম্পন্নকৃত পূর্ববর্তী পারা
          </span>
        </div>
      </section>

      {/* Detailed Daily Sabaq Log */}
      <section className="editorial-surface rounded-xl p-6">
        <h3 className="text-base font-bold text-[#112420] dark:text-white pb-4 border-b border-[#e4e0d5] dark:border-white/10">
          দৈনিক সবক, সবকী ও আমুক্তা লগ
        </h3>

        {sorted.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#576763] dark:text-slate-400">
            এই শিক্ষার্থীর জন্য এখনো কোনো হিফজ সবক লগ যুক্ত করা হয়নি।
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e4e0d5] dark:border-white/10 text-xs font-semibold text-[#576763] dark:text-slate-400">
                  <th className="py-3 pr-4">তারিখ</th>
                  <th className="py-3 px-3">পারা</th>
                  <th className="py-3 px-3">সবক</th>
                  <th className="py-3 px-3">সবকী</th>
                  <th className="py-3 px-3">আমুক্তা</th>
                  <th className="py-3 pl-3">উস্তাদের মন্তব্য</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e0d5]/60 dark:divide-white/6 text-sm">
                {sorted.map((log) => (
                  <tr key={log.id} className="hover:bg-[#f9f8f4] dark:hover:bg-white/3 transition-colors">
                    <td className="py-3.5 pr-4 font-mono tabular-nums text-[#576763] dark:text-slate-300 whitespace-nowrap">
                      {formatShortDate(log.date)}
                    </td>
                    <td className="py-3.5 px-3 font-mono font-bold tabular-nums text-[#0f766e] dark:text-teal-400">
                      {log.paraNo}
                    </td>
                    <td className="py-3.5 px-3 font-medium text-[#112420] dark:text-white">
                      {log.sabaq}
                    </td>
                    <td className="py-3.5 px-3 text-[#576763] dark:text-slate-300">
                      {log.sabqi}
                    </td>
                    <td className="py-3.5 px-3 text-[#576763] dark:text-slate-300">
                      {log.amukhta}
                    </td>
                    <td className="py-3.5 pl-3 text-[#576763] dark:text-slate-300">
                      {log.remarks || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
