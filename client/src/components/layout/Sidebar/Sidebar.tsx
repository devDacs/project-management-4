"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSidebarCollapsed } from "@/store/slices/globalSlice";
import { LockIcon, User, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { PrioritySidebarList } from "@/features/tasks";
import { ProjectSidebarList } from "@/features/projects";
import Accordion from "./components/Accordion";
import SidebarMenu from "./components/SidebarMenu";
import { useGetAuthUserQuery } from "@/features/users";
import { signOut } from "aws-amplify/auth";

const Sidebar = () => {
  const [showProjects, setShowProjects] = useState(false);
  const [showPriority, setShowPriority] = useState(false);

  const dispatch = useAppDispatch();

  const { isSidebarCollapsed } = useAppSelector(({ global }) => global);

  const handleSidebarCollapsed = () => {
    dispatch(toggleSidebarCollapsed());
  };

  const handleShowProjects = () => {
    setShowProjects((prev) => !prev);
  };

  const handleShowPriority = () => {
    setShowPriority((prev) => !prev);
  };

  const { data: currentUser } = useGetAuthUserQuery({});

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error: any) {
      console.error(`Error signing out: ${error}`);
    }
  };

  return (
    <div
      className={cn(
        "fixed z-40 flex h-full flex-col justify-between overflow-y-auto bg-white shadow-xl transition-transform duration-300 ease-in-out dark:bg-black",
        isSidebarCollapsed ? "-translate-x-full" : "translate-x-0",
      )}
    >
      <div className="flex h-full w-full flex-col justify-start">
        {/* TOP LOGO */}
        <div className="z-50 flex min-h-[56px] w-64 items-center justify-between bg-white px-6 pt-3 dark:bg-black">
          <div className="text-xl font-bold text-gray-800 dark:text-white">
            DACSLIST
          </div>

          {/* COLLAPSE / EXPAND BUTTON */}
          {!isSidebarCollapsed && (
            <button className="py-3" onClick={handleSidebarCollapsed}>
              <X className="h-6 w-6 text-gray-800 hover:text-gray-500 dark:text-white" />
            </button>
          )}
        </div>

        {/* TEAM */}
        <div className="flex items-center gap-5 border-y-[1.5px] border-gray-200 px-8 py-4 dark:border-gray-700">
          <Image src="/logo.jpg" alt="Logo" width={40} height={40} />

          <div>
            <h3 className="text-md font-bold tracking-wide dark:text-gray-200">
              DACS TEAM
            </h3>

            <div className="mt-1 flex items-start gap-2">
              <LockIcon className="mt-[0.1rem] h-3 w-3 text-gray-500 dark:text-gray-400" />
              <p className="text-xs text-gray-500">Private</p>
            </div>
          </div>
        </div>

        {/* NAVBAR LINKS */}
        <SidebarMenu />

        {/* PROJECT LINKS */}
        <Accordion
          label="Projects"
          show={showProjects}
          onToggle={handleShowProjects}
        >
          {/* PROJECT LIST */}
          <ProjectSidebarList />
        </Accordion>

        {/* PRIORITIES LINKS */}
        <Accordion
          label="Priority"
          show={showPriority}
          onToggle={handleShowPriority}
        >
          {/* PRIORITIES LIST */}
          <PrioritySidebarList />
        </Accordion>
      </div>

      {/* USER */}
      <div className="z-10 mt-32 flex w-full flex-col items-center gap-4 bg-white px-8 py-4 dark:bg-black md:hidden">
        <div className="flex w-full items-center gap-3">
          {/* AVATAR */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center">
            {currentUser?.userDetails?.profilePictureUrl ? (
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/${currentUser?.userDetails?.profilePictureUrl}`}
                alt={currentUser?.userDetails?.username}
                width={100}
                height={100}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <User className="h-6 w-6 cursor-pointer rounded-full dark:text-white" />
            )}
          </div>

          {/* USERNAME */}
          <span className="min-w-0 flex-1 truncate text-gray-800 dark:text-white">
            {currentUser?.userDetails?.username}
          </span>

          {/* LOGOUT BUTTON */}
          <button
            className="shrink-0 rounded bg-blue-400 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
            onClick={handleSignOut}
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
