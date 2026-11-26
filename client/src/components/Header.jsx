import { LogOut, UserRound } from "lucide-react";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { logoutUser } from "../lib/api";

const roleNames = { student: "طالب", lecturer: "محاضر", admin: "مسؤول" };

export default function Header({ user }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function handleLogout() {
    try {
      await logoutUser();
    } finally {
      queryClient.clear();
      navigate("/login", { replace: true });
    }
  }

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-5 lg:px-8 py-4">
      <div className="flex items-center justify-end gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center">
            <UserRound size={21} />
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-slate-800">{user?.fullName || "منارة"}</p>
            <p className="text-xs text-slate-500">{roleNames[user?.role] || user?.role || ""}</p>
          </div>
        </div>
        <button type="button" onClick={handleLogout} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg" aria-label="تسجيل الخروج" title="تسجيل الخروج">
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
