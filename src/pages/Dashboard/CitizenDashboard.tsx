import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getCurrentCitizen,
  logoutCitizen,
} from "../../services/authService";

export default function CitizenDashboard() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("Citizen");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCitizen = async () => {
      const { data, error } = await getCurrentCitizen();

      if (error || !data.user) {
        navigate("/login");
        return;
      }

      const user = data.user;

      setFullName(user.user_metadata?.full_name || "Citizen");
      setMobile(user.user_metadata?.mobile || "");
      setEmail(user.email || "");
      setLoading(false);
    };

    loadCitizen();
  }, [navigate]);

  const handleLogout = async () => {
    const { error } = await logoutCitizen();

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/login");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-lg font-semibold text-green-700">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Dashboard Header */}
      <div className="bg-green-700 px-4 py-6 text-white shadow-lg md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>
            <h1 className="text-2xl font-bold md:text-3xl">
              Citizen Dashboard
            </h1>

            <p className="mt-1 text-green-100">
              Welcome, {fullName}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded-lg bg-red-600 px-5 py-2 font-semibold hover:bg-red-700 md:w-auto"
          >
            Logout
          </button>

        </div>
      </div>

      <main className="mx-auto max-w-7xl p-4 md:p-8">

        {/* Citizen Information */}
        <div className="mb-8 rounded-xl bg-white p-6 shadow">

          <h2 className="mb-5 text-2xl font-bold text-green-700">
            My Profile
          </h2>

          <div className="grid gap-5 md:grid-cols-3">

            <div>
              <p className="text-sm text-gray-500">
                Full Name
              </p>

              <p className="mt-1 font-semibold text-gray-800">
                {fullName}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Email Address
              </p>

              <p className="mt-1 break-all font-semibold text-gray-800">
                {email}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Mobile Number
              </p>

              <p className="mt-1 font-semibold text-gray-800">
                {mobile || "Not available"}
              </p>
            </div>

          </div>
        </div>

        {/* Complaint Statistics */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-4xl font-bold text-blue-600">
              05
            </h2>

            <p className="mt-2 font-semibold text-gray-600">
              Total Complaints
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-4xl font-bold text-yellow-600">
              02
            </h2>

            <p className="mt-2 font-semibold text-gray-600">
              Pending
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-4xl font-bold text-blue-700">
              01
            </h2>

            <p className="mt-2 font-semibold text-gray-600">
              In Progress
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-4xl font-bold text-green-700">
              02
            </h2>

            <p className="mt-2 font-semibold text-gray-600">
              Resolved
            </p>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="mt-10 rounded-xl bg-white p-6 shadow">

          <h2 className="mb-6 text-2xl font-bold text-green-700">
            Quick Actions
          </h2>

          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">

            <Link
              to="/submit"
              className="rounded-lg bg-green-700 px-6 py-3 text-center font-semibold text-white hover:bg-green-800"
            >
              Submit Complaint
            </Link>

            <Link
              to="/track"
              className="rounded-lg bg-blue-700 px-6 py-3 text-center font-semibold text-white hover:bg-blue-800"
            >
              Track Complaint
            </Link>

            <button
              type="button"
              className="rounded-lg bg-gray-700 px-6 py-3 font-semibold text-white hover:bg-gray-800"
            >
              Edit Profile
            </button>

          </div>
        </div>

        {/* Recent Complaints */}
        <div className="mt-10 rounded-xl bg-white p-6 shadow">

          <h2 className="mb-6 text-2xl font-bold text-green-700">
            My Recent Complaints
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[700px] border-collapse">

              <thead>
                <tr className="bg-green-700 text-white">

                  <th className="p-3 text-left">
                    Complaint ID
                  </th>

                  <th className="p-3 text-left">
                    Department
                  </th>

                  <th className="p-3 text-left">
                    Status
                  </th>

                  <th className="p-3 text-left">
                    Date
                  </th>

                  <th className="p-3 text-left">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>
                <tr className="border-b">

                  <td className="p-3">
                    DASTAK001
                  </td>

                  <td className="p-3">
                    Municipal Committee
                  </td>

                  <td className="p-3">
                    <span className="rounded bg-yellow-100 px-3 py-1 text-yellow-700">
                      Pending
                    </span>
                  </td>

                  <td className="p-3">
                    12 Jul 2026
                  </td>

                  <td className="p-3">
                    <button
                      type="button"
                      className="rounded bg-green-700 px-4 py-2 text-white hover:bg-green-800"
                    >
                      View
                    </button>
                  </td>

                </tr>
              </tbody>

            </table>

          </div>
        </div>

      </main>
    </div>
  );
}