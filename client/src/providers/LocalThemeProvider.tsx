"use client";

import { useAppSelector } from "@/store/hooks";
import { useEffect, type ReactNode } from "react";

const LocalThemeProvider = ({ children }: { children: ReactNode }) => {
  const { isDarkMode } = useAppSelector(({ global }) => global);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  return children;
};

export default LocalThemeProvider;
