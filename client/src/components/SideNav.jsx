import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router";

const navigation = [
  ["الرئيسية", "/", LayoutDashboard],
  ["المقررات", "/courses", BookOpen],
  ["الإعلانات", "/announcements", Megaphone],
  ["الجدول", "/timetable", CalendarDays],
  ["الواجبات", "/assignments", ClipboardList],
  ["الملفات", "/files", FolderOpen],
];

const linkClass = (active) =>
  `flex items-center gap-3 rounded-lg px-4 py-3 text-slate-200 hover:bg-slate-800 ${
    active ? "bg-slate-800 text-white" : ""
  }`;

export default function SideNav() {
  return (
    <aside className="sticky top-0 hidden h-screen flex-col bg-slate-900 p-5 text-white lg:flex">
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-blue-600 p-2">
          <GraduationCap size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-bold">منارة</h1>
          <p className="text-sm text-slate-400">إدارة التعليم الإلكتروني</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {navigation.map(([name, to, Icon]) => (
          <NavLink
            end={to === "/"}
            key={to}
            to={to}
            className={({ isActive }) => linkClass(isActive)}
          >
            <Icon size={20} />
            <span className="font-medium">{name}</span>
          </NavLink>
        ))}
      </nav>

      <NavLink
        to="/settings"
        className={({ isActive }) => linkClass(isActive)}
      >
        <Settings size={20} />
        <span>الإعدادات</span>
      </NavLink>
    </aside>
  );
}
