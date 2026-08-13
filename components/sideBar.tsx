"use client";

import { useProfile } from "@/contexts/profileContext";
import { useSidebar } from "@/contexts/sidebarContext";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface SidebarProps {
  menuName?: string;
  isMobileOpen?: boolean;
  onClose?: () => void;
}

export default function SideBar({ menuName, isMobileOpen, onClose }: SidebarProps) {
  const { isPinned, setIsPinned } = useSidebar();
  const [isHovered, setIsHovered] = useState(false);

  const isExpanded = Boolean(isPinned || isMobileOpen || isHovered);
  const activeItem = menuName ?? null;

  return (
    <>
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-gray-200 bg-white transition-all duration-200 dark:border-gray-700 dark:bg-gray-900 ${
          isExpanded ? "w-64" : "w-16"
        } ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex h-16 items-center justify-between gap-2 px-3">
          <Link href="/" className="flex min-w-0 items-center gap-2" onClick={onClose}>
            <Image
              src="/assets/img/brand.svg"
              alt="VMS Plus"
              width={32}
              height={32}
            />
            {isExpanded && (
              <span className="truncate text-sm font-semibold text-brand-800 dark:text-brand-100">
                Maintain-D
              </span>
            )}
          </Link>
          {isExpanded && (
            <button
              type="button"
              className="hidden rounded p-1 text-gray-500 hover:bg-gray-100 lg:inline-flex dark:hover:bg-gray-800"
              onClick={() => setIsPinned(!isPinned)}
              aria-label={isPinned ? "Unpin sidebar" : "Pin sidebar"}
            >
              <span className="material-symbols-rounded text-xl">
                {isPinned ? "keep" : "keep_off"}
              </span>
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-2">
          <Link
            href="/"
            onClick={onClose}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
              activeItem === "หน้าหลัก" || !activeItem
                ? "bg-brand-50 font-medium text-brand-800 dark:bg-brand-900/40 dark:text-brand-100"
                : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
            }`}
          >
            <span className="material-symbols-rounded text-xl">home</span>
            {isExpanded && <span>หน้าหลัก</span>}
          </Link>
        </nav>
      </aside>
    </>
  );
}
