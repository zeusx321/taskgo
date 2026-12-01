"use client";

import React, { useState } from "react";
import Link from "next/link";
import { navItems } from "@/constants/index"
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MoreVertical,
  User,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const closeMobile = () => setIsMobileOpen(false);

  const [userName, setUserName] = useState("Ziad Elsayd");
  const [userEmail, setUserEmail] = useState("ziadelsayd@zeus.com");
  const nickName = (userName[0].toUpperCase()) + ( userName.indexOf(" ") === -1 ? "" : (userName[userName.indexOf(" ") + 1].toUpperCase()));

  const [isUserOpen, setUserOpen] = useState(false);

  const renderNavLinks = () => (
    <nav className="flex-1 px-3.5 space-y-1.5" aria-label="Main Navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname === item.href ||
          (item.href !== "/dashboard" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={closeMobile}
            className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-[var(--radius-md)] text-sm transition-all duration-150 ${
              isActive
                ? "bg-surface-hover text-text-primary font-medium"
                : "text-text-secondary hover:text-text-primary hover:bg-surface-hover/60"
            }`}
          >
            {isActive && (
              <span
                className="absolute -left-3.5 top-2 bottom-2 w-1 rounded-r-full bg-white shadow-sm"
                aria-hidden="true"
              />
            )}

            <Icon
              className={`w-4 h-4 transition-colors shrink-0 ${
                isActive
                  ? "text-white"
                  : "text-text-secondary group-hover:text-text-primary"
              }`}
            />
            <span className="truncate">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );

  const renderUserProfile = () => (
    <div className="p-3 mt-auto relative">
      <div className="flex items-center gap-3 p-2 rounded-[var(--radius-md)] hover:bg-surface-hover transition-colors cursor-pointer group"
        onClick={() => setUserOpen(!isUserOpen)}
      >
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-full bg-surface-hover border border-border flex items-center justify-center text-xs font-semibold text-text-primary">
            {nickName}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-text-primary truncate">
            {userName}
          </p>
          <p className="text-xs text-text-muted truncate">
            {userEmail}
          </p>
        </div>

      </div>

      {isUserOpen && (
          <div className="absolute bottom-full left-3 right-3 mb-1 rounded-[var(--radius-md)] border border-border bg-surface p-1.5 shadow-lg z-50">
            <button
              type="button"
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius-sm)] text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors text-left"
            >
              <User className="w-4 h-4 shrink-0" />
              <span>Account</span>
            </button>
            <button
              type="button"
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius-sm)] text-sm text-red-400 hover:text-red-300 hover:bg-surface-hover transition-colors text-left"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Log Out</span>
            </button>
          </div>
        )}
    </div>
  );

  const renderBranding = (showCloseButton = false) => (
    <div className="px-5 py-6 flex items-center justify-between">
      <Link
        href="/dashboard"
        onClick={closeMobile}
        className="flex flex-col group focus:outline-none"
      >
        <span className="text-xl font-bold tracking-tight text-text-primary">
          TaskGo
        </span>
      </Link>

      {showCloseButton && (
        <button
          type="button"
          onClick={closeMobile}
          className="p-1.5 rounded-[var(--radius-sm)] text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors md:hidden"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );

  return (
    <>
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-background sticky top-0 z-20">
        <Link href="/dashboard" className="flex flex-col">
          <span className="text-lg font-medium tracking-tight text-text-primary">
            TaskGo
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          className="p-2 rounded-[var(--radius-sm)] text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 md:hidden transition-opacity"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 w-[250px] z-50 flex flex-col bg-sidebar md:hidden transform transition-transform duration-200 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Mobile Navigation Drawer"
      >
        {renderBranding(true)}
        {renderNavLinks()}
        {renderUserProfile()}
      </aside>

      <aside
        className="fixed inset-y-0 left-0 w-[250px] z-30 hidden md:flex flex-col bg-sidebar h-screen"
        aria-label="Main Sidebar"
      >
        {renderBranding(false)}
        {renderNavLinks()}
        {renderUserProfile()}
      </aside>
    </>
  );
}
