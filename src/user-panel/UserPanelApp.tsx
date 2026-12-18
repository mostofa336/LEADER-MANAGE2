import React, { useEffect, useState } from 'react';
import { subscribeLeaderDb } from './firebase';
import type { LeaderDbSnapshot, StudentRecord } from './types';
import { extractPortalSlugFromPath } from './utils';
import { UserLoginView } from './components/UserLoginView';
import { UserWorkspace } from './components/UserWorkspace';

const STORAGE_STUDENT_KEY = 'lm_portal_student_id';
const STORAGE_THEME_KEY = 'lm_portal_theme';

export const UserPanelApp: React.FC = () => {
  const [snapshot, setSnapshot] = useState<LeaderDbSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);
  const [activeStudentId, setActiveStudentId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_STUDENT_KEY);
    } catch {
      return null;
    }
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const initialSlug = extractPortalSlugFromPath();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage error in restricted contexts
    }
  }, [darkMode]);

  useEffect(() => {
    const unsubscribe = subscribeLeaderDb(
      (data) => {
        setSnapshot(data);
        setLoading(false);
        setFirebaseError(null);
      },
      (err) => {
        setLoading(false);
        setFirebaseError(err.message || 'ফায়ারবেস সার্ভারের সাথে সংযোগ করতে সমস্যা হয়েছে।');
      }
    );

    return () => unsubscribe();
  }, []);

  const handleLogin = (student: StudentRecord) => {
    setActiveStudentId(student.studentId);
    try {
      localStorage.setItem(STORAGE_STUDENT_KEY, student.studentId);
    } catch {
      // Ignore storage error
    }
  };

  const handleLogout = () => {
    setActiveStudentId(null);
    try {
      localStorage.removeItem(STORAGE_STUDENT_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const activeStudent =
    snapshot && activeStudentId
      ? snapshot.students.find(
          (s) => s.studentId.toUpperCase() === activeStudentId.toUpperCase()
        ) || null
      : null;

  if (loading && activeStudentId && !snapshot) {
    return (
      <div className="editorial-canvas min-h-screen flex items-center justify-center p-6">
        <div className="editorial-surface rounded-xl p-8 max-w-sm w-full text-center space-y-3">
          <div className="w-7 h-7 rounded-full border-2 border-[#0f766e] border-t-transparent animate-spin mx-auto" />
          <p className="text-sm font-semibold text-[#112420] dark:text-[#f1efe9]">
            শিক্ষার্থী পোর্টাল লোড হচ্ছে...
          </p>
          <p className="text-xs text-[#576763] dark:text-slate-400">
            রিয়েলটাইম ডেটাবেস থেকে তথ্য আনা হচ্ছে
          </p>
        </div>
      </div>
    );
  }

  if (firebaseError && !snapshot) {
    return (
      <div className="editorial-canvas min-h-screen flex items-center justify-center p-6">
        <div className="editorial-surface rounded-xl p-8 max-w-md w-full text-center space-y-4">
          <p className="text-base font-bold text-rose-700 dark:text-rose-400">
            সংযোগ বিচ্ছিন্ন হয়েছে
          </p>
          <p className="text-sm text-[#576763] dark:text-slate-300">{firebaseError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg bg-[#0a2e2a] hover:bg-[#0f766e] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            পুনরায় চেষ্টা করুন
          </button>
        </div>
      </div>
    );
  }

  if (!activeStudent || !snapshot) {
    return (
      <UserLoginView
        students={snapshot?.students || []}
        madrasas={snapshot?.madrasas || []}
        initialSlug={initialSlug}
        loading={loading}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onLogin={handleLogin}
      />
    );
  }

  return (
    <UserWorkspace
      db={snapshot}
      student={activeStudent}
      darkMode={darkMode}
      onToggleTheme={() => setDarkMode((prev) => !prev)}
      onLogout={handleLogout}
    />
  );
};
