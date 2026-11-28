"use client";

import { useAppSelector } from "@/store/hooks";
import React from "react";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import { cn } from "@/lib/utils";

const DashboardShell = ({ children }: { children: React.ReactNode }) => {
  const { isSidebarCollapsed } = useAppSelector(({ global }) => global);

  return (
    <div className="flex min-h-screen w-full bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <Sidebar />

      <main
        className={cn(
          "flex w-full flex-col bg-gray-50 dark:bg-dark-bg",
          !isSidebarCollapsed && "md:pl-64",
        )}
      >
        {/* Navbar */}
        <Navbar />

        {children}
      </main>
    </div>
  );
};

export default DashboardShell;
