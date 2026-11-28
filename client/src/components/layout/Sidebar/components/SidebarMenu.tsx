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

const menuItems: SidebarItemProps[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Timeline", href: "/timeline", icon: Briefcase },
  { label: "Search", href: "/search", icon: Search },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Users", href: "/users", icon: User },
  { label: "Teams", href: "/teams", icon: Users },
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
