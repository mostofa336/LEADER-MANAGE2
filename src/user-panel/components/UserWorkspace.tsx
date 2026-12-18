import React, { useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  CalendarCheck2,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import type { LeaderDbSnapshot, PortalTab, StudentRecord } from '../types';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../firebase';
import { OverviewTab } from './tabs/OverviewTab';
import { AttendanceTab } from './tabs/AttendanceTab';
import { HifzTab } from './tabs/HifzTab';
import { ResultsTab } from './tabs/ResultsTab';
import { FeesTab } from './tabs/FeesTab';
import { NoticesSupportTab } from './tabs/NoticesSupportTab';
import { ProfileTab } from './tabs/ProfileTab';

interface UserWorkspaceProps {
  db: LeaderDbSnapshot;
  student: StudentRecord;
  darkMode: boolean;
  onToggleTheme: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: PortalTab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'overview', label: 'সারসংক্ষেপ', icon: LayoutDashboard },
  { id: 'attendance', label: 'দৈনিক হাজিরা', icon: CalendarCheck2 },
  { id: 'hifz', label: 'হিফজ ও সবক', icon: BookOpen },
  { id: 'results', label: 'ফলাফল ও মার্কশিট', icon: Award },
  { id: 'fees', label: 'ফি ও রশিদ', icon: CreditCard },
  { id: 'notices', label: 'নোটিশ ও আবেদন', icon: Bell },
  { id: 'profile', label: 'প্রোফাইল ও উস্তাদ', icon: User },
];

export const UserWorkspace: React.FC<UserWorkspaceProps> = ({
  db,
  student,
  darkMode,
  onToggleTheme,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<PortalTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const madrasa = db.madrasas.find((m) => Number(m.id) === Number(student.madrasaId)) || null;

  const studentAttendance = db.attendance.filter(
    (a) => a.studentId.toUpperCase() === student.studentId.toUpperCase()
  );
  const studentHifz = db.hifzLogs.filter(
    (h) => h.studentId.toUpperCase() === student.studentId.toUpperCase()
  );
  const madrasaNotices = db.notices.filter(
    (n) => Number(n.madrasaId) === Number(student.madrasaId)
  );
  const madrasaTeachers = db.teachers.filter(
    (t) => Number(t.madrasaId) === Number(student.madrasaId)
  );
  const madrasaTransactions = db.transactions.filter(
    (t) => Number(t.madrasaId) === Number(student.madrasaId)
  );
  const studentLeaveRequests = db.leaveRequests.filter(
    (r) => r.studentId.toUpperCase() === student.studentId.toUpperCase()
  );
  const studentFeeRequests = db.feeRequests.filter(
    (f) => f.studentId.toUpperCase() === student.studentId.toUpperCase()
  );

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  const handleSelectTab = (tab: PortalTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <div className="editorial-canvas min-h-screen flex text-[#112420] dark:text-[#f1efe9] transition-colors">
      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden no-print"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Left Midnight Pine Structural Rail */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 w-[264px] shrink-0 bg-[#0a2e2a] text-[#d6e4e1] border-r border-white/10 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 flex-1 flex flex-col">
          {/* Brand Header */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/12">
            <div>
              <p className="font-display text-sm font-bold tracking-tight text-white whitespace-nowrap">
                LEADER MANAGEMENT
              </p>
              <p className="text-[11px] text-amber-300/90 mt-0.5">
                শিক্ষার্থী পোর্টাল
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-teal-100/75 hover:text-white cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Active Student Identity Strip (clean unboxed divider, no card-in-card) */}
          <div className="py-4 border-b border-white/12">
            <p className="text-sm font-semibold text-white truncate">
              {student.nameBn}
            </p>
            <p className="mt-0.5 text-xs text-teal-100/75 truncate">
              {student.classNameBn} · <span className="font-mono text-amber-300">{student.studentId}</span>
            </p>
          </div>

          {/* Primary Navigation */}
          <nav className="mt-4 space-y-1 flex-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = item.id === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0f766e] text-white'
                      : 'text-teal-100/80 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-amber-300' : 'text-teal-200/70'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="p-5 pt-4 border-t border-white/12 space-y-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/6 hover:bg-white/12 text-xs font-medium text-teal-100 transition-colors"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <MessageSquare className="w-3.5 h-3.5 text-amber-300" />
              হেল্পলাইন
            </span>
            <span className="font-mono text-[11px] tabular-nums">{WHATSAPP_DISPLAY}</span>
          </a>

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:bg-rose-500/15 transition-colors whitespace-nowrap cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            লগআউট করুন
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Top Header Bar */}
        <header className="no-print h-16 border-b border-[#e4e0d5] dark:border-white/10 bg-white/85 dark:bg-[#0c1f1c]/90 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden editorial-inset p-2 rounded-lg text-[#112420] dark:text-slate-200 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="min-w-0 flex items-center gap-2 text-xs sm:text-sm">
              <span className="hidden sm:inline font-medium text-[#576763] dark:text-slate-400 truncate">
                {madrasa ? madrasa.madrasaName : student.madrasaName}
              </span>
              <span className="hidden sm:inline text-[#86938f]" aria-hidden="true">/</span>
              <span className="font-display font-bold text-[#112420] dark:text-white truncate">
                {activeNav.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/"
              className="editorial-inset hidden sm:inline-flex px-3.5 py-1.5 rounded-lg text-xs font-semibold text-[#112420] dark:text-slate-200 hover:border-[#0f766e] transition-colors whitespace-nowrap shrink-0"
            >
              মূল ওয়েবসাইট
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
        </header>

        {/* Scrollable Workspace Content */}
        <main className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-8 flex-1">
          {activeTab === 'overview' && (
            <OverviewTab
              student={student}
              attendance={studentAttendance}
              hifzLogs={studentHifz}
              notices={madrasaNotices}
              leaveRequests={studentLeaveRequests}
              feeRequests={studentFeeRequests}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'attendance' && <AttendanceTab records={studentAttendance} />}

          {activeTab === 'hifz' && <HifzTab logs={studentHifz} />}

          {activeTab === 'results' && <ResultsTab student={student} />}

          {activeTab === 'fees' && (
            <FeesTab
              student={student}
              feeRequests={studentFeeRequests}
              transactions={madrasaTransactions}
            />
          )}

          {activeTab === 'notices' && (
            <NoticesSupportTab
              student={student}
              notices={madrasaNotices}
              leaveRequests={studentLeaveRequests}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileTab
              student={student}
              madrasa={madrasa}
              teachers={madrasaTeachers}
            />
          )}
        </main>
      </div>
    </div>
  );
};
