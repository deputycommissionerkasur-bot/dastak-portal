import { NavLink } from "react-router-dom";

export default function AdminSidebar() {

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: "📊",
    },
    {
      name: "Complaints",
      path: "/admin/complaints",
      icon: "📂",
    },
    {
      name: "User Management",
      path: "/admin/users",
      icon: "👥",
    },
    {
      name: "Reports",
      path: "/admin/reports",
      icon: "📈",
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: "⚙️",
    },
  ];

  return (
    <aside className="min-h-screen w-64 bg-green-800 p-5 text-white">

      <h2 className="mb-8 text-2xl font-bold">
        DC Kasur Admin
      </h2>


      <nav className="space-y-3">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-white text-green-800"
                  : "hover:bg-green-700"
              }`
            }
          >

            <span>
              {item.icon}
            </span>

            <span>
              {item.name}
            </span>

          </NavLink>
        ))}

      </nav>

    </aside>
  );
}