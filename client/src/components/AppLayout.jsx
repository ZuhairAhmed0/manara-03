import SideNav from "./SideNav";
import Header from "./Header";
import { Navigate, Outlet } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../lib/api";

export default function AppLayout() {
  const { data: user, isPending, isError } = useQuery({
    queryKey: ["current-user"],
    queryFn: getCurrentUser,
    retry: false,
  });

  if (isPending) return <div className="min-h-screen bg-slate-50" />;
  if (isError || !user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] bg-slate-50">
      <SideNav />
      <div className="min-w-0 flex flex-col">
        <Header user={user} />
        <main className="flex-1 p-5 lg:p-8 min-w-0">
          <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
}
