import { create } from "zustand";

const useTheme = create((set) => ({
  theme: "dark",
  themeSwitch: () =>
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark",
    })),
}));

export default useTheme;
