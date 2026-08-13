"use client";

import Header from "@/components/header";
import PageHeaderSection from "@/components/pageHeaderSection";
import SideBar from "@/components/sideBar";
import { useProfile } from "@/contexts/profileContext";
import { useSidebar } from "@/contexts/sidebarContext";

const breadcrumbs = [{ title: "หน้าหลัก", link: "/" }];
const title = "หน้าหลัก";

export default function Home() {
  const { isPinned } = useSidebar();
  const { profile } = useProfile();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <SideBar menuName="หน้าหลัก" />
      <div className={`transition-all duration-200 ${isPinned ? "lg:pl-64" : "lg:pl-16"}`}>
        <Header />
        <main className="p-4 md:p-6">
          <PageHeaderSection title={title} items={breadcrumbs} />
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Maintain-D scaffold
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              แอปนี้ยังเป็น scaffold ว่าง — ใช้ session จาก VMS Plus หลัก
              {profile?.full_name ? (
                <>
                  {" "}
                  (เข้าสู่ระบบแล้วในชื่อ <span className="font-medium">{profile.full_name}</span>)
                </>
              ) : null}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
