import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Users,
  Building2,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/admin",
  },
  {
    name: "Complaints",
    icon: FileText,
    path: "/admin/complaints",
  },
  {
    name: "Users",
    icon: Users,
    path: "/admin/users",
  },
  {
    name: "Departments",
    icon: Building2,
    path: "/admin/departments",
  },
  {
    name: "Reports",
    icon: BarChart3,
    path: "/admin/reports",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/admin/settings",
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="flex h-screen w-72 flex-col border-r bg-white shadow-lg">

      <div className="border-b p-6">
        <h2 className="text-2xl font-bold text-green-700">
          Admin Console
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Deputy Commissioner Kasur
        </p>
      </div>

      <nav className="flex-1 p-4">

        {menuItems.map((item) => {
          const Icon = item.icon;

          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                active
                  ? "bg-green-700 text-white"
                  : "text-gray-700 hover:bg-green-100"
              }`}
            >
              <Icon size={22} />

              <span>{item.name}</span>
            </Link>
          );
        })}

      </nav>

      <div className="border-t p-4">

        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-white transition hover:bg-red-700">
          <LogOut size={20} />

          Logout
        </button>

      </div>

    </aside>
  );
}