"use client";

import ThemeToggle from "@/components/themeToggle";
import ToggleSidebar from "@/components/toggleSideBar";
import { useProfile } from "@/contexts/profileContext";
import { getMainAppUrl } from "@/services/authService";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Header() {
  const { profile, setProfile } = useProfile();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    queueMicrotask(() => {
      setIsDarkMode(localStorage.getItem("theme") === "dark-mode");
    });

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logOutFunc = () => {
    setIsDropdownOpen(false);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setProfile(null);
    // No local login page: send the user back to vms-plus-main to sign in.
    window.location.href = getMainAppUrl();
  };

  return (
    <div className="header items-center z-[9999]">
      <div className="navbar p-0 items-center min-h-0">
        <div className="navbar-start">
          <div className="header-brand block md:hidden">
            <Link href="/">
              <Image
                src={isDarkMode ? "/assets/img/brand-dark.svg" : "/assets/img/brand.svg"}
                width={98}
                height={40}
                alt="VMS Plus"
              />
            </Link>
          </div>
          <ToggleSidebar />
        </div>

        <div className="navbar-end gap-2">
          <ThemeToggle />
          <div className="header-users" ref={dropdownRef}>
            <div className={`dropdown dropdown-end ${isDropdownOpen ? "dropdown-open" : ""}`}>
              <div
                tabIndex={0}
                role="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="cursor-pointer"
              >
                <Image
                  src="/assets/img/avatar.svg"
                  width={36}
                  height={36}
                  alt="User Avatar"
                  className="rounded-full"
                />
              </div>
              {isDropdownOpen && (
                <ul
                  tabIndex={0}
                  className="menu dropdown-content space-y-2 bg-base-100 rounded-box !z-80 mt-4 w-[280px] p-2 shadow"
                >
                  {profile && (
                    <li className="nav-item pointer-events-none">
                      <div className="nav-link sidebar-users">
                        <div className="avatar avatar-sm">
                          <Image
                            src="/assets/img/avatar.svg"
                            width={36}
                            height={36}
                            alt="Profile Avatar"
                          />
                        </div>
                        <div className="sidebar-users-content">
                          <div className="sidebar-users-name">{profile.full_name}</div>
                          <div className="sidebar-users-position">
                            รหัสพนักงาน : {profile.emp_id}
                          </div>
                        </div>
                      </div>
                    </li>
                  )}
                  <li className="nav-item">
                    <button type="button" className="nav-link w-full text-left" onClick={logOutFunc}>
                      <i className="material-symbols-outlined">logout</i>
                      <span className="nav-link-label">ออกจากระบบ</span>
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
