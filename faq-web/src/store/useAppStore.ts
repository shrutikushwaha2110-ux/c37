import { create } from "zustand";

export interface AppState {
  theme: "light" | "dark";
  adminKey: string;
  studentId: string;
  savedFaqs: string[];
  savedQuestions: string[];
  setTheme: (theme: "light" | "dark") => void;
  setAdminKey: (key: string) => void;
  setStudentId: (id: string) => void;
  toggleSavedFaq: (faqId: string) => void;
  toggleSavedQuestion: (questionId: string) => void;
  hydrate: () => void;
}

const storageKeys = {
  theme: "samagama_theme",
  adminKey: "samagama_admin_key",
  studentId: "samagama_student_id",
  savedFaqs: "samagama_saved_faqs",
  savedQuestions: "samagama_saved_questions",
};

const loadJson = <T>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const saveJson = <T>(key: string, value: T) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const useAppStore = create<AppState>((set) => ({
  theme: "dark",
  adminKey: "",
  studentId: "",
  savedFaqs: [],
  savedQuestions: [],
  setTheme: (theme) => {
    set(() => ({ theme }));
    saveJson(storageKeys.theme, theme);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  },
  setAdminKey: (adminKey) => {
    set(() => ({ adminKey }));
    saveJson(storageKeys.adminKey, adminKey);
  },
  setStudentId: (studentId) => {
    set(() => ({ studentId }));
    saveJson(storageKeys.studentId, studentId);
  },
  toggleSavedFaq: (faqId) =>
    set((state) => {
      const saved = state.savedFaqs.includes(faqId)
        ? state.savedFaqs.filter((id) => id !== faqId)
        : [...state.savedFaqs, faqId];
      saveJson(storageKeys.savedFaqs, saved);
      return { savedFaqs: saved };
    }),
  toggleSavedQuestion: (questionId) =>
    set((state) => {
      const saved = state.savedQuestions.includes(questionId)
        ? state.savedQuestions.filter((id) => id !== questionId)
        : [...state.savedQuestions, questionId];
      saveJson(storageKeys.savedQuestions, saved);
      return { savedQuestions: saved };
    }),
  hydrate: () => {
    const theme = loadJson<"light" | "dark">(storageKeys.theme, "dark");
    const adminKey = loadJson<string>(storageKeys.adminKey, "");
    const studentId = loadJson<string>(storageKeys.studentId, "");
    const savedFaqs = loadJson<string[]>(storageKeys.savedFaqs, []);
    const savedQuestions = loadJson<string[]>(storageKeys.savedQuestions, []);
    set({ theme, adminKey, studentId, savedFaqs, savedQuestions });
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  },
}));
