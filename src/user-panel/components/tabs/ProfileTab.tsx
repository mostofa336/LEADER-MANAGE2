import React, { useState, useEffect } from 'react';
import { CheckCircle2, Phone, Save, Users } from 'lucide-react';
import type { MadrasaRecord, StudentRecord, TeacherRecord } from '../../types';
import { updateStudentPhone } from '../../firebase';

interface ProfileTabProps {
  student: StudentRecord;
  madrasa: MadrasaRecord | null;
  teachers: TeacherRecord[];
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ student, madrasa, teachers }) => {
  const [phone, setPhone] = useState(student.phone || '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    setPhone(student.phone || '');
  }, [student.phone]);

  const handleSavePhone = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!phone.trim() || phone.trim().length < 8) {
      setFeedback({ type: 'err', msg: 'সঠিক মোবাইল নম্বর প্রদান করুন।' });
      return;
    }

    setSaving(true);
    try {
      const ok = await updateStudentPhone(student.studentId, phone);
      if (ok) {
        setFeedback({ type: 'ok', msg: 'অভিভাবকের মোবাইল নম্বর লাইভ ডেটাবেসে হালনাগাদ হয়েছে।' });
      } else {
        setFeedback({ type: 'err', msg: 'শিক্ষার্থীর রেকর্ড পাওয়া যায়নি।' });
      }
    } catch (err) {
      setFeedback({
        type: 'err',
        msg: err instanceof Error ? err.message : 'নম্বর আপডেট করতে সমস্যা হয়েছে।',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Student Details + Phone Update */}
        <section className="lg:col-span-6 editorial-surface rounded-xl p-6 space-y-5">
          <div className="pb-4 border-b border-[#e4e0d5] dark:border-white/10">
            <h2 className="text-lg font-bold text-[#112420] dark:text-white">শিক্ষার্থীর প্রোফাইল</h2>
            <p className="text-xs text-[#576763] dark:text-slate-400 mt-0.5">
              প্রতিষ্ঠানের নথিতে সংরক্ষিত আপনার ব্যক্তিগত ও অভিভাবকের তথ্য
            </p>
          </div>

          <dl className="divide-y divide-[#e4e0d5]/70 dark:divide-white/8 text-sm">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#576763] dark:text-slate-400">নাম</dt>
              <dd className="font-semibold text-[#112420] dark:text-white text-right">{student.nameBn}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#576763] dark:text-slate-400">পিতার নাম</dt>
              <dd className="font-medium text-[#112420] dark:text-slate-200 text-right">{student.fatherNameBn}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#576763] dark:text-slate-400">স্টুডেন্ট আইডি / রেজি</dt>
              <dd className="font-mono font-semibold tabular-nums text-[#112420] dark:text-white text-right">
                {student.studentId} · {student.regNo}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#576763] dark:text-slate-400">জামাত ও রোল</dt>
              <dd className="font-medium text-[#112420] dark:text-slate-200 text-right">
                {student.classNameBn} · রোল <span className="font-mono tabular-nums">{student.rollNo}</span>
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#576763] dark:text-slate-400">প্রতিষ্ঠান</dt>
              <dd className="font-medium text-[#112420] dark:text-slate-200 text-right">
                {madrasa ? madrasa.madrasaName : student.madrasaName}
              </dd>
            </div>
            {madrasa && (
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#576763] dark:text-slate-400">ঠিকানা ও মুহতামিম</dt>
                <dd className="text-[#576763] dark:text-slate-300 text-right">
                  {madrasa.address} · {madrasa.adminName}
                </dd>
              </div>
            )}
          </dl>

          <form onSubmit={handleSavePhone} className="pt-4 border-t border-[#e4e0d5] dark:border-white/10 space-y-3">
            <label className="block text-xs font-semibold text-[#112420] dark:text-slate-300">
              অভিভাবকের যোগাযোগ নম্বর হালনাগাদ করুন
            </label>
            <div className="flex gap-2">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="017XXXXXXXX"
                className="editorial-inset flex-1 px-3.5 py-2 rounded-lg text-sm font-mono text-[#112420] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0f766e]/40"
              />
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-[#0a2e2a] hover:bg-[#0f766e] dark:bg-[#0f766e] dark:hover:bg-teal-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                {saving ? 'সংরক্ষণ...' : 'সংরক্ষণ'}
              </button>
            </div>
            {feedback && (
              <p
                className={`text-xs font-medium flex items-center gap-1.5 ${
                  feedback.type === 'ok'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {feedback.type === 'ok' && <CheckCircle2 className="w-3.5 h-3.5" />}
                {feedback.msg}
              </p>
            )}
          </form>
        </section>

        {/* Institution Teachers Directory */}
        <section className="lg:col-span-6 editorial-surface rounded-xl p-6">
          <div className="flex items-center gap-2 pb-4 border-b border-[#e4e0d5] dark:border-white/10">
            <Users className="w-4 h-4 text-[#0f766e] dark:text-teal-400" />
            <h2 className="text-lg font-bold text-[#112420] dark:text-white">
              সম্মানিত উস্তাদ ও শিক্ষকবৃন্দ
            </h2>
          </div>

          {teachers.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#576763] dark:text-slate-400">
              কোনো শিক্ষকের তথ্য পাওয়া যায়নি।
            </p>
          ) : (
            <div className="divide-y divide-[#e4e0d5]/70 dark:divide-white/8">
              {teachers.map((t) => (
                <div
                  key={t.id}
                  className="py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-bold text-[#112420] dark:text-white">{t.nameBn}</p>
                    <p className="text-xs text-[#576763] dark:text-slate-300 mt-0.5">
                      {t.designation} · {t.department}
                    </p>
                  </div>
                  <a
                    href={`tel:${t.phone}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold tabular-nums text-[#0f766e] dark:text-teal-400 hover:underline shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {t.phone}
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
