import React from 'react';
import { Award, Bell, BookOpen, CalendarCheck2, ArrowUpRight } from 'lucide-react';
import type {
  AttendanceRecord,
  FeeRequestRecord,
  HifzRecord,
  LeaveRequestRecord,
  NoticeRecord,
  PortalTab,
  StudentRecord,
} from '../../types';
import { computeOverallResultAvg, formatShortDate } from '../../utils';

interface OverviewTabProps {
  student: StudentRecord;
  attendance: AttendanceRecord[];
  hifzLogs: HifzRecord[];
  notices: NoticeRecord[];
  leaveRequests: LeaveRequestRecord[];
  feeRequests: FeeRequestRecord[];
  onNavigate: (tab: PortalTab) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  student,
  attendance,
  hifzLogs,
  notices,
  leaveRequests,
  feeRequests,
  onNavigate,
}) => {
  const presentCount = attendance.filter((a) => a.status === 'present').length;
  const attendancePct =
    attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : null;

  const sortedHifz = [...hifzLogs].sort((a, b) => b.date.localeCompare(a.date));
  const latestHifz = sortedHifz[0] || null;
  const maxPara = sortedHifz.reduce((max, r) => Math.max(max, Number(r.paraNo || 0)), 0);

  const avgResult = computeOverallResultAvg(student);
  const pendingRequestsCount =
    leaveRequests.filter((r) => r.status === 'pending').length +
    feeRequests.filter((f) => f.status === 'pending').length;

  const recentNotices = [...notices]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);

  const recentAttendance = [...attendance]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Editorial Identity Header Strip */}
      <section className="editorial-surface rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#576763] dark:text-slate-400">
              <span className="font-semibold text-[#0f766e] dark:text-teal-400">
                {student.madrasaName}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">আইডি: {student.studentId}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">রেজি: {student.regNo}</span>
            </div>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#112420] dark:text-white">
              {student.nameBn}
            </h1>
            <p className="mt-1.5 text-sm text-[#576763] dark:text-slate-400">
              জামাত: <span className="font-medium text-[#112420] dark:text-slate-200">{student.classNameBn}</span>
              <span className="mx-2 text-[#86938f]" aria-hidden="true">·</span>
              রোল: <span className="font-mono font-semibold text-[#112420] dark:text-slate-200 tabular-nums">{student.rollNo}</span>
              <span className="mx-2 text-[#86938f]" aria-hidden="true">·</span>
              পিতা: {student.fatherNameBn}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('results')}
              className="editorial-inset px-4 py-2 rounded-lg text-xs font-semibold text-[#112420] dark:text-slate-100 hover:border-[#0f766e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              মার্কশিট দেখুন
            </button>
            <button
              type="button"
              onClick={() => onNavigate('notices')}
              className="px-4 py-2 rounded-lg bg-[#0a2e2a] hover:bg-[#0f766e] dark:bg-[#0f766e] dark:hover:bg-teal-600 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ছুটির আবেদন
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Tabular KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('attendance')}
          className="editorial-surface rounded-xl p-5 text-left hover:border-[#0f766e] transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#576763] dark:text-slate-400">
            <span>উপস্থিতির হার</span>
            <CalendarCheck2 className="w-4 h-4 text-[#0f766e] dark:text-teal-400" />
          </div>
          <div className="mt-3 text-3xl font-bold font-mono tabular-nums text-[#112420] dark:text-white">
            {attendancePct !== null ? `${attendancePct}%` : '—'}
          </div>
          <p className="mt-1.5 text-xs text-[#576763] dark:text-slate-400">
            মোট <span className="font-mono tabular-nums">{attendance.length}</span> কার্যদিবসের মধ্যে{' '}
            <span className="font-mono tabular-nums">{presentCount}</span> দিন উপস্থিত
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('hifz')}
          className="editorial-surface rounded-xl p-5 text-left hover:border-[#0f766e] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#576763] dark:text-slate-400">
            <span>হিফজ ও সবক অগ্রগতি</span>
            <BookOpen className="w-4 h-4 text-[#0f766e] dark:text-teal-400" />
          </div>
          <div className="mt-3 text-3xl font-bold font-mono tabular-nums text-[#112420] dark:text-white">
            {maxPara > 0 ? `${maxPara}/30` : `${hifzLogs.length}`}
          </div>
          <p className="mt-1.5 text-xs text-[#576763] dark:text-slate-400 truncate">
            {latestHifz ? `সর্বশেষ: ${latestHifz.sabaq}` : 'এখনো কোনো সবক যুক্ত হয়নি'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('results')}
          className="editorial-surface rounded-xl p-5 text-left hover:border-[#0f766e] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#576763] dark:text-slate-400">
            <span>সর্বশেষ পরীক্ষার গড়</span>
            <Award className="w-4 h-4 text-[#b45309] dark:text-amber-400" />
          </div>
          <div className="mt-3 text-3xl font-bold font-mono tabular-nums text-[#112420] dark:text-white">
            {avgResult !== null ? `${avgResult}%` : '—'}
          </div>
          <p className="mt-1.5 text-xs text-[#576763] dark:text-slate-400">
            মোট <span className="font-mono tabular-nums">{student.exams.length}</span> টি প্রকাশিত পরীক্ষা
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('fees')}
          className="editorial-surface rounded-xl p-5 text-left hover:border-[#0f766e] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#576763] dark:text-slate-400">
            <span>আবেদন ও ফি রশিদ</span>
            <Bell className="w-4 h-4 text-[#576763] dark:text-slate-300" />
          </div>
          <div className="mt-3 text-3xl font-bold font-mono tabular-nums text-[#112420] dark:text-white">
            {leaveRequests.length + feeRequests.length}
          </div>
          <p className="mt-1.5 text-xs text-[#576763] dark:text-slate-400">
            অপেক্ষমাণ <span className="font-mono tabular-nums">{pendingRequestsCount}</span> টি আবেদন
          </p>
        </button>
      </section>

      {/* Split Panel: Recent Hifz & Attendance + Notice Board (zero nested cards) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 editorial-surface rounded-xl p-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#e4e0d5] dark:border-white/10">
            <h2 className="text-base font-bold text-[#112420] dark:text-white">
              সাম্প্রতিক হাজিরা ও সবক
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('attendance')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f766e] dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              সব দেখুন <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {latestHifz && (
            <div className="py-4 border-b border-[#e4e0d5] dark:border-white/10">
              <div className="flex items-center justify-between text-xs text-[#576763] dark:text-slate-400">
                <span className="font-medium text-[#b45309] dark:text-amber-300">
                  সর্বশেষ হিফজ রেকর্ড · পারা {latestHifz.paraNo}
                </span>
                <span className="font-mono tabular-nums">{formatShortDate(latestHifz.date)}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#112420] dark:text-white">
                সবক: {latestHifz.sabaq}
              </p>
              <p className="mt-0.5 text-xs text-[#576763] dark:text-slate-300">
                সবকী: {latestHifz.sabqi} · আমুক্তা: {latestHifz.amukhta}
              </p>
            </div>
          )}

          {recentAttendance.length === 0 ? (
            <p className="text-sm text-[#576763] dark:text-slate-400 py-8 text-center">
              এখনো কোনো হাজিরা রেকর্ড পাওয়া যায়নি।
            </p>
          ) : (
            <div className="divide-y divide-[#e4e0d5]/70 dark:divide-white/8">
              {recentAttendance.map((row) => (
                <div key={row.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                  <div>
                    <p className="font-medium text-[#112420] dark:text-slate-100">{row.classNameBn}</p>
                    <p className="text-xs font-mono tabular-nums text-[#576763] dark:text-slate-400">
                      {formatShortDate(row.date)}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      row.status === 'present'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : row.status === 'late'
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {row.status === 'present' ? 'উপস্থিত' : row.status === 'late' ? 'বিলম্বে' : 'অনুপস্থিত'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 editorial-surface rounded-xl p-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#e4e0d5] dark:border-white/10">
            <h2 className="text-base font-bold text-[#112420] dark:text-white">
              প্রতিষ্ঠানের নোটিশ বোর্ড
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('notices')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f766e] dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              সব নোটিশ <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentNotices.length === 0 ? (
            <p className="text-sm text-[#576763] dark:text-slate-400 py-8 text-center">
              কোনো নতুন নোটিশ নেই।
            </p>
          ) : (
            <div className="divide-y divide-[#e4e0d5]/70 dark:divide-white/8">
              {recentNotices.map((notice) => (
                <article key={notice.id} className="py-3.5 first:pt-4 last:pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#112420] dark:text-white leading-snug">
                      {notice.title}
                    </h3>
                    <span className="text-[11px] font-mono tabular-nums text-[#576763] dark:text-slate-400 shrink-0">
                      {formatShortDate(notice.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#576763] dark:text-slate-300 leading-relaxed">
                    {notice.body}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
