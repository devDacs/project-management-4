import React from "react";
import type { SidebarItemProps } from "./SidebarItem";
import {
  Briefcase,
  LayoutDashboard,
  Search,
  Settings,
  User,
  Users,
} from "lucide-react";
import SidebarItem from "./SidebarItem";
import { ROUTES } from "@/constants/routes";

const menuItems: SidebarItemProps[] = [
  { label: "Dashboard", href: ROUTES.HOME, icon: LayoutDashboard },
  { label: "Timeline", href: ROUTES.TIMELINE, icon: Briefcase },
  { label: "Search", href: ROUTES.SEARCH, icon: Search },
  { label: "Settings", href: ROUTES.SETTINGS, icon: Settings },
  { label: "Users", href: ROUTES.USERS, icon: User },
  { label: "Teams", href: ROUTES.TEAMS, icon: Users },
];

const SidebarMenu = () => {
  return (
    <nav className="z-10 w-full">
      {menuItems.map((item) => (
        <SidebarItem key={item.href} {...item} />
      ))}
    </nav>
  );
};

export default SidebarMenu;
