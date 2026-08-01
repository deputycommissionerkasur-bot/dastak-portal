import { useEffect, useState } from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  Building2,
  Users,
  Activity,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import StatCard from "../../components/Admin/StatCard";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    resolved: 0,
    departments: 0,
    users: 0,
    activeToday: 0,
  });

  async function loadStats() {
    try {
      const [
        total,
        pending,
        resolved,
        departments,
        users,
      ] = await Promise.all([
        supabase
          .from("complaints")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("complaints")
          .select("*", { count: "exact", head: true })
          .eq("status", "Pending"),

        supabase
          .from("complaints")
          .select("*", { count: "exact", head: true })
          .eq("status", "Resolved"),

        supabase
          .from("departments")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("profiles")
          .select("*", { count: "exact", head: true }),
      ]);

      setStats({
        total: total.count || 0,
        pending: pending.count || 0,
        resolved: resolved.count || 0,
        departments: departments.count || 0,
        users: users.count || 0,
        activeToday: pending.count || 0,
      });
    } catch (err) {
      console.error("Dashboard Error:", err);
    }
  }

  useEffect(() => {
    loadStats();

    const channel = supabase
      .channel("dashboard-realtime")

      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "complaints",
        },
        () => {
          loadStats();
        }
      )

      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "profiles",
        },
        () => {
          loadStats();
        }
      )

      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "departments",
        },
        () => {
          loadStats();
        }
      )

      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <main className="flex-1 p-8">

      <h1 className="mb-8 text-3xl font-bold text-green-700">
        Dashboard
      </h1>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Total Complaints"
          value={stats.total.toString()}
          icon={<ClipboardList size={30} />}
          color="bg-green-700"
        />

        <StatCard
          title="Pending"
          value={stats.pending.toString()}
          icon={<Clock size={30} />}
          color="bg-yellow-500"
        />

        <StatCard
          title="Resolved"
          value={stats.resolved.toString()}
          icon={<CheckCircle size={30} />}
          color="bg-blue-600"
        />

        <StatCard
          title="Departments"
          value={stats.departments.toString()}
          icon={<Building2 size={30} />}
          color="bg-purple-600"
        />

        <StatCard
          title="Users"
          value={stats.users.toString()}
          icon={<Users size={30} />}
          color="bg-pink-600"
        />

        <StatCard
          title="Active Today"
          value={stats.activeToday.toString()}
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