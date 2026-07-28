import {
  ClipboardList,
  Clock,
  CheckCircle,
  Building2,
  Users,
  Activity,
} from "lucide-react";

import StatCard from "../../components/Admin/StatCard";

export default function Dashboard() {
  return (
    <main className="flex-1 p-8">

      <h1 className="mb-8 text-3xl font-bold text-green-700">
        Dashboard
      </h1>


      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Total Complaints"
          value="245"
          icon={<ClipboardList size={30} />}
          color="bg-green-700"
        />


        <StatCard
          title="Pending"
          value="38"
          icon={<Clock size={30} />}
          color="bg-yellow-500"
        />


        <StatCard
          title="Resolved"
          value="182"
          icon={<CheckCircle size={30} />}
          color="bg-blue-600"
        />


        <StatCard
          title="Departments"
          value="18"
          icon={<Building2 size={30} />}
          color="bg-purple-600"
        />


        <StatCard
          title="Users"
          value="26"
          icon={<Users size={30} />}
          color="bg-pink-600"
        />


        <StatCard
          title="Active Today"
          value="12"
          icon={<Activity size={30} />}
          color="bg-red-600"
        />

      </div>


      <div className="mt-10 grid gap-6 lg:grid-cols-2">

        <div className="rounded-xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold text-gray-800">
            Recent Complaints
          </h2>

          <p className="mt-3 text-gray-500">
            Latest complaints will appear here.
          </p>

        </div>


        <div className="rounded-xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold text-gray-800">
            Department Performance
          </h2>

          <p className="mt-3 text-gray-500">
            Department statistics will appear here.
          </p>

        </div>

      </div>

    </main>
  );
}