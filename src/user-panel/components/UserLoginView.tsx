import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Lock,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  UserCheck,
} from 'lucide-react';
import type { MadrasaRecord, StudentRecord } from '../types';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../firebase';

interface UserLoginViewProps {
  students: StudentRecord[];
  madrasas: MadrasaRecord[];
  initialSlug: string | null;
  loading: boolean;
  darkMode: boolean;
  onToggleTheme: () => void;
  onLogin: (student: StudentRecord) => void;
}

export const UserLoginView: React.FC<UserLoginViewProps> = ({
  students,
  madrasas,
  initialSlug,
  loading,
  darkMode,
  onToggleTheme,
  onLogin,
}) => {
  const [selectedMadrasaId, setSelectedMadrasaId] = useState<string>('all');
  const [studentQuery, setStudentQuery] = useState<string>('');
  const [phoneVerify, setPhoneVerify] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    if (initialSlug && madrasas.length > 0) {
      const matched = madrasas.find(
        (m) => m.slug.toLowerCase() === initialSlug.toLowerCase()
      );
      if (matched) {
        setSelectedMadrasaId(String(matched.id));
      }
    }
  }, [initialSlug, madrasas]);

  const activeMadrasa =
    selectedMadrasaId !== 'all'
      ? madrasas.find((m) => String(m.id) === selectedMadrasaId) || null
      : null;

  const filteredDemoStudents =
    selectedMadrasaId === 'all'
      ? students.slice(0, 3)
      : students.filter((s) => String(s.madrasaId) === selectedMadrasaId).slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const q = studentQuery.trim().toLowerCase();
    if (!q) {
      setErrorMsg('অনুগ্রহ করে শিক্ষার্থীর আইডি বা রেজিস্ট্রেশন নম্বর লিখুন।');
      return;
    }

    const pool =
      selectedMadrasaId === 'all'
        ? students
        : students.filter((s) => String(s.madrasaId) === selectedMadrasaId);

    const match = pool.find(
      (s) => s.studentId.toLowerCase() === q || s.regNo.toLowerCase() === q
    );

    if (!match) {
      setErrorMsg('এই আইডি বা রেজিস্ট্রেশন নম্বরে কোনো শিক্ষার্থী পাওয়া যায়নি।');
      return;
    }

    if (phoneVerify.trim()) {
      const cleanInput = phoneVerify.replace(/\D/g, '');
      const cleanStored = (match.phone || '').replace(/\D/g, '');
      if (cleanStored && !cleanStored.endsWith(cleanInput.slice(-6))) {
        setErrorMsg('অভিভাবকের মোবাইল নম্বর মেলেনি। সঠিক নম্বর দিন অথবা খালি রেখে প্রবেশ করুন।');
        return;
      }
    }

    onLogin(match);
  };

  return (
    <div className="editorial-canvas min-h-screen flex flex-col justify-between transition-colors">
      {/* Clean 3-Zone Top Bar */}
      <header className="border-b border-[#e4e0d5] dark:border-white/10 bg-white/75 dark:bg-[#0c1f1c]/80 backdrop-blur-md">
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0a2e2a] dark:text-[#f6f4ee] whitespace-nowrap shrink-0"
          >
            LEADER MANAGEMENT
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#576763] dark:text-slate-300">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[#0a2e2a] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              মূল ওয়েবসাইট
            </a>
            <a
              href="/result.php"
              className="hover:text-[#0a2e2a] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              ফলাফল অনুসন্ধান
            </a>
            <a
              href="/login.php"
              className="hover:text-[#0a2e2a] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              এডমিন লগইন
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/login.php"
              className="md:hidden text-xs font-semibold text-[#0f766e] dark:text-teal-400 whitespace-nowrap shrink-0"
            >
              এডমিন
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Light or Dark Theme"
              className="editorial-inset p-2 rounded-lg text-[#112420] dark:text-slate-200 hover:border-[#0f766e] transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Split Editorial Login Canvas */}
      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#e4e0d5] dark:border-white/10 bg-white dark:bg-[#0c1f1c] shadow-sm items-stretch">
          {/* Left Executive Pine Showcase Panel */}
          <div className="lg:col-span-5 bg-[#0a2e2a] text-[#f6f4ee] p-7 sm:p-9 flex flex-col justify-between gap-8 relative">
            <div>
              <p className="text-xs font-medium text-amber-300/95 tracking-wide">
                শিক্ষার্থী ও অভিভাবক পোর্টাল · {loading ? 'সংযুক্ত হচ্ছে' : 'লাইভ'}
              </p>
              <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                {activeMadrasa ? activeMadrasa.madrasaName : 'প্রতিষ্ঠানের সম্পূর্ণ অগ্রগতি এক পোর্টালে'}
              </h1>
              <p className="mt-3 text-sm text-teal-100/80 leading-relaxed">
                দৈনিক হাজিরা, ৩০ পারা হিফজ ও সবক খাতা, পরীক্ষার মার্কশিট এবং ফি রশিদ তাৎক্ষণিকভাবে পর্যবেক্ষণ করুন।
              </p>

              <ol className="mt-7 space-y-3 border-t border-white/12 pt-6 text-xs text-teal-100/90">
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-amber-300">01.</span>
                  <span>প্রতিদিনের উপস্থিতি, বিলম্ব ও ছুটির আবেদন অবস্থা</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-amber-300">02.</span>
                  <span>পারা অনুযায়ী সবক, সবকী ও আমুক্তা অগ্রগতি ট্র্যাকিং</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-amber-300">03.</span>
                  <span>অফিশিয়াল মার্কশিট প্রিন্ট ও পেমেন্ট রশিদ যাচাই</span>
                </li>
              </ol>
            </div>

            {filteredDemoStudents.length > 0 && (
              <div className="border-t border-white/15 pt-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-amber-300">
                    দ্রুত ডেমো প্রবেশ
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-teal-100/75">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                    ১ ক্লিকে দেখুন
                  </span>
                </div>
                <div className="space-y-2">
                  {filteredDemoStudents.map((st) => (
                    <button
                      key={st.studentId}
                      type="button"
                      onClick={() => onLogin(st)}
                      className="w-full text-left px-3.5 py-2.5 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {st.nameBn}
                        </p>
                        <p className="text-[11px] text-teal-100/70 truncate">
                          {st.classNameBn} · {st.madrasaName}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-amber-300 shrink-0 tabular-nums">
                        {st.studentId}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <h2 className="text-xl sm:text-2xl font-bold text-[#112420] dark:text-white">
                পোর্টালে সাইন ইন করুন
              </h2>
              <p className="mt-1.5 text-sm text-[#576763] dark:text-slate-400">
                আপনার প্রতিষ্ঠানের প্রদত্ত স্টুডেন্ট আইডি বা রেজিস্ট্রেশন নম্বর দিয়ে প্রবেশ করুন।
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {madrasas.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-[#112420] dark:text-slate-300 mb-1.5">
                      প্রতিষ্ঠান নির্বাচন (ঐচ্ছিক)
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-[#576763] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={selectedMadrasaId}
                        onChange={(e) => setSelectedMadrasaId(e.target.value)}
                        className="editorial-inset w-full pl-10 pr-4 py-2.5 rounded-lg text-sm text-[#112420] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0f766e]/40"
                      >
                        <option value="all" className="bg-white dark:bg-[#0c1f1c]">
                          সকল নিবন্ধিত প্রতিষ্ঠান
                        </option>
                        {madrasas.map((m) => (
                          <option key={m.id} value={String(m.id)} className="bg-white dark:bg-[#0c1f1c]">
                            {m.madrasaName}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#112420] dark:text-slate-300 mb-1.5">
                    শিক্ষার্থী আইডি / রেজিস্ট্রেশন নম্বর
                  </label>
                  <div className="relative">
                    <UserCheck className="w-4 h-4 text-[#576763] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={studentQuery}
                      onChange={(e) => setStudentQuery(e.target.value)}
                      placeholder="যেমন: MM1001 বা 2026101"
                      className="editorial-inset w-full pl-10 pr-4 py-2.5 rounded-lg text-sm font-mono text-[#112420] dark:text-slate-100 placeholder:text-[#86938f] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/40"
                      autoComplete="username"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#112420] dark:text-slate-300 mb-1.5">
                    অভিভাবকের মোবাইল নম্বর (ঐচ্ছিক যাচাই)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#576763] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      value={phoneVerify}
                      onChange={(e) => setPhoneVerify(e.target.value)}
                      placeholder="যেমন: 01711223344"
                      className="editorial-inset w-full pl-10 pr-4 py-2.5 rounded-lg text-sm font-mono text-[#112420] dark:text-slate-100 placeholder:text-[#86938f] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/40"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading && students.length === 0}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0a2e2a] hover:bg-[#0f766e] dark:bg-[#0f766e] dark:hover:bg-teal-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  <span>পোর্টালে প্রবেশ করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-[#e4e0d5] dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#576763] dark:text-slate-400">
                <a href="/signup_madrasa.php" className="font-semibold text-[#0f766e] dark:text-teal-400 hover:underline">
                  নতুন মাদ্রাসা নিবন্ধন করুন
                </a>
                <a href="/login.php" className="hover:text-[#0a2e2a] dark:hover:text-white transition-colors">
                  অ্যাডমিন প্যানেলে যান →
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#e4e0d5] dark:border-white/10 py-4 px-4 sm:px-6">
        <div className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-[#576763] dark:text-slate-400">
          <span>LEADER MANAGEMENT · শিক্ষার্থী ও অভিভাবক পোর্টাল</span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono hover:text-[#0f766e] dark:hover:text-teal-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            হেল্পলাইন: {WHATSAPP_DISPLAY}
          </a>
        </div>
      </footer>
    </div>
  );
};
