import KasurLogo from "../../assets/kasur/kasur-logo.jpg";
import { Bell, Search, UserCircle } from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-8 py-4 shadow-sm">

      {/* Left Side */}
      <div className="flex items-center gap-4">

        <img
          src={KasurLogo}
          alt="Kasur Logo"
          className="h-14 w-14 rounded-full border-2 border-green-700 object-contain"
        />

        <div>
          <h1 className="text-2xl font-bold text-green-700">
            DC Kasur Admin Console
          </h1>

          <p className="text-sm text-gray-500">
            Complaint Management System
          </p>
        </div>

      </div>

      {/* Center Search */}
      <div className="hidden w-96 items-center rounded-xl border bg-gray-50 px-4 py-2 lg:flex">

        <Search size={18} className="text-gray-500" />

        <input
          type="text"
          placeholder="Search complaints..."
          className="ml-3 w-full bg-transparent outline-none"
        />

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        <button className="relative rounded-full p-2 hover:bg-gray-100">
          <Bell size={24} />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="flex items-center gap-3">

          <UserCircle
            size={42}
            className="text-green-700"
          />

          <div>

            <p className="font-semibold">
              Muhammad Jamshaid
            </p>

            <p className="text-sm text-gray-500">
              Super Admin
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}