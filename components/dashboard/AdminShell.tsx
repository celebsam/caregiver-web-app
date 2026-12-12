"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  MessageSquare,
  FileClock,
  LogOut,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { useAdminStore } from "@/store/useAdminStore";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/candidates", label: "Candidates & IDs", icon: Users },
  { href: "/admin/employers", label: "Employer Jobs", icon: Briefcase },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: FileClock },
];

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentAdmin, logout } = useAdminStore();

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (!isLoginPage && !currentAdmin) {
      router.replace("/admin/login");
    }
  }, [isLoginPage, currentAdmin, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!currentAdmin) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-tint/40">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-line bg-white md:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-line px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <span className="text-sm font-bold text-ink">CaregiverNG Admin</span>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-brand-soft text-brand"
                    : "text-muted hover:bg-tint hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-line p-4">
          <div className="mb-3 rounded-xl bg-tint/60 p-3">
            <p className="text-xs font-semibold text-ink">
              {currentAdmin.name}
            </p>
            <p className="text-[11px] text-brand">{currentAdmin.role}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted hover:bg-tint hover:text-ink"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Public Site
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/admin/login");
              }}
              className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-line bg-white px-4 sm:px-6 md:hidden">
          <span className="text-sm font-bold text-ink">CaregiverNG Admin</span>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/admin/login");
            }}
            className="text-xs font-semibold text-red-600"
          >
            Sign Out
          </button>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
