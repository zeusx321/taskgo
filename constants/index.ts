import type { NavItem } from "@/types/navigation.types";
import {
  LayoutDashboard,
  CheckSquare,
  Folder,
  Settings,
} from "lucide-react";

export const navItems: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Tasks",
    href: "/tasks",
    icon: CheckSquare,
  },
  {
    name: "Categories",
    href: "/categories",
    icon: Folder,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];