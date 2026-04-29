import { create } from "zustand";

export const useThemeStore = create((set) => ({
  mode: localStorage.getItem("theme") || "light",
  setMode: (mode) => {
    localStorage.setItem("theme", mode);
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    set({ mode });
  },

  toggleMode: () =>
    set((state) => {
      const newMode = state.mode === "dark" ? "light" : "dark";
      localStorage.setItem("theme", newMode);
      if (newMode === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      return { mode: newMode };
    }),
}));