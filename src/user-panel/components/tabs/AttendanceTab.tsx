import React, { useState } from 'react';
import type { AttendanceRecord } from '../../types';
import { formatShortDate } from '../../utils';

interface AttendanceTabProps {
  records: AttendanceRecord[];
}

export const AttendanceTab: React.FC<AttendanceTabProps> = ({ records }) => {
  const [filter, setFilter] = useState<'all' | 'present' | 'absent' | 'late'>('all');

  const sorted = [...records].sort((a, b) => b.date.localeCompare(a.date));
  const filtered = filter === 'all' ? sorted : sorted.filter((r) => r.status === filter);

  const presentCount = records.filter((r) => r.status === 'present').length;
  const absentCount = records.filter((r) => r.status === 'absent').length;
  const lateCount = records.filter((r) => r.status === 'late').length;
  const rate = records.length > 0 ? Math.round((presentCount / records.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* KPI Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="editorial-surface rounded-xl p-5">
          <p className="text-xs text-[#576763] dark:text-slate-400">মোট রেকর্ড</p>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#112420] dark:text-white">
            {records.length}
          </p>
        </div>
        <div className="editorial-surface rounded-xl p-5">
          <p className="text-xs text-[#576763] dark:text-slate-400">উপস্থিত</p>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
            {presentCount}
          </p>
        </div>
        <div className="editorial-surface rounded-xl p-5">
          <p className="text-xs text-[#576763] dark:text-slate-400">অনুপস্থিত / বিলম্ব</p>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-rose-700 dark:text-rose-400">
            {absentCount} <span className="text-sm text-amber-700 dark:text-amber-400">/ {lateCount}</span>
          </p>
        </div>
        <div className="editorial-surface rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-[#576763] dark:text-slate-400">
            <span>উপস্থিতির হার</span>
            <span className="font-mono font-bold tabular-nums text-[#0f766e] dark:text-teal-400">{rate}%</span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-[#e4e0d5] dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0f766e] dark:bg-teal-400 transition-all"
              style={{ width: `${rate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <section className="editorial-surface rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#e4e0d5] dark:border-white/10">
          <div>
            <h2 className="text-lg font-bold text-[#112420] dark:text-white">দৈনিক হাজিরা তালিকা</h2>
            <p className="text-xs text-[#576763] dark:text-slate-400 mt-0.5">
              এডমিন প্যানেল থেকে সংরক্ষিত প্রতিটি কার্যদিবসের উপস্থিতি সরাসরি এখানে আপডেট হয়।
            </p>
          </div>

          <div className="editorial-inset p-1 rounded-lg inline-flex items-center gap-1 self-start">
            {(
              [
                ['all', 'সকল'],
                ['present', 'উপস্থিত'],
                ['late', 'বিলম্ব'],
                ['absent', 'অনুপস্থিত'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === key
                    ? 'bg-[#0a2e2a] text-white dark:bg-[#0f766e]'
                    : 'text-[#576763] dark:text-slate-300 hover:text-[#112420] dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#576763] dark:text-slate-400">
            নির্বাচিত ফিল্টারে কোনো হাজিরা রেকর্ড পাওয়া যায়নি।
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e4e0d5] dark:border-white/10 text-xs font-semibold text-[#576763] dark:text-slate-400">
                  <th className="py-3 pr-4">তারিখ</th>
                  <th className="py-3 px-4">জামাত / বিভাগ</th>
                  <th className="py-3 pl-4 text-right">অবস্থা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e0d5]/60 dark:divide-white/6 text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#f9f8f4] dark:hover:bg-white/3 transition-colors">
                    <td className="py-3 pr-4 font-mono tabular-nums text-[#112420] dark:text-slate-100">
                      {formatShortDate(item.date)}
                    </td>
                    <td className="py-3 px-4 text-[#576763] dark:text-slate-300">
                      {item.classNameBn}
                    </td>
                    <td className="py-3 pl-4 text-right">
                      <span
                        className={`text-xs font-semibold ${
                          item.status === 'present'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : item.status === 'late'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {item.status === 'present'
                          ? 'উপস্থিত'
                          : item.status === 'late'
                          ? 'বিলম্বে উপস্থিত'
                          : 'অনুপস্থিত'}
                      </span>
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
