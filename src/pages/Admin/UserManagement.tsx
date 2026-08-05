import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type User = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  role: string;
  department: string | null;
  is_active: boolean;
};

type Department = {
  id: string;
  name: string;
  code: string;
};

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [selectedRole, setSelectedRole] = useState("citizen");

  const [selectedDepartment, setSelectedDepartment] = useState("");

  const [inviteEmail, setInviteEmail] = useState("");

  const [inviteRole, setInviteRole] = useState("admin");

  const [inviteDepartment, setInviteDepartment] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);

    await Promise.all([
      fetchUsers(),
      fetchDepartments(),
    ]);

    setLoading(false);
  }

  async function fetchUsers() {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("full_name");

    if (error) {
      console.error(error);
      return;
    }

    setUsers(data || []);
  }

  async function fetchDepartments() {
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .order("name");

    if (error) {
      console.error(error);
      return;
    }

    setDepartments(data || []);
  }
    async function sendInvitation() {
    if (!inviteEmail) {
      alert("Please enter user email.");
      return;
    }

    const token = crypto.randomUUID();

    const { error } = await supabase
      .from("role_invitations")
      .insert({
        email: inviteEmail,
        role: inviteRole,
        department: inviteDepartment,
        token,
        status: "pending",
      });

    if (error) {
      alert(error.message);
      return;
    }

    const { error: functionError } = await supabase.functions.invoke(
      "resend-email",
      {
        body: {
          email: inviteEmail,
          role: inviteRole,
          department: inviteDepartment,
          token,
        },
      }
    );

    if (functionError) {
      alert("Invitation saved but email could not be sent.");
      console.error(functionError);
      return;
    }

    alert("Invitation sent successfully.");

    setInviteEmail("");
    setInviteRole("admin");
    setInviteDepartment("");
  }

  async function assignRole() {
    if (!selectedUser) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        role: selectedRole,
        department: selectedDepartment,
      })
      .eq("id", selectedUser.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Role assigned successfully.");

    setShowModal(false);

    fetchUsers();
  }

  async function removeRole(userId: string) {
    const ok = window.confirm(
      "Are you sure you want to remove this user's role?"
    );

    if (!ok) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        role: "citizen",
        department: null,
      })
      .eq("id", userId);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Role removed successfully.");

    fetchUsers();
  }

  async function toggleUserStatus(user: User) {
    const { error } = await supabase
      .from("profiles")
      .update({
        is_active: !user.is_active,
      })
      .eq("id", user.id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchUsers();
  }

  async function deleteUser(userId: string) {
    const ok = window.confirm(
      "Are you sure you want to permanently delete this user?"
    );

    if (!ok) return;

    const { error } = await supabase
      .from("profiles")
      .delete()
      .eq("id", userId);

    if (error) {
      alert(error.message);
      return;
    }

    alert("User deleted successfully.");

    fetchUsers();
  }

  const filteredUsers = users.filter((user) => {
    const value =
      `${user.full_name ?? ""} ${user.email ?? ""} ${user.phone ?? ""} ${user.role}`
        .toLowerCase();

    return value.includes(search.toLowerCase());
  });
    return (
    <>
      <div className="p-8">

        {/* Invitation Section */}

        <div className="mb-8 rounded-xl bg-white p-6 shadow">

          <h2 className="mb-5 text-2xl font-bold text-green-700">
            Send Role Invitation
          </h2>

          <input
            type="email"
            placeholder="Enter User Email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            className="mb-4 w-full rounded-lg border p-3"
          />

          <select
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value)}
            className="mb-4 w-full rounded-lg border p-3"
          >
            <option value="admin">Admin</option>
            <option value="handler">Handler</option>
            <option value="super_admin">Super Admin</option>
          </select>

          <select
            value={inviteDepartment}
            onChange={(e) => setInviteDepartment(e.target.value)}
            className="mb-4 w-full rounded-lg border p-3"
          >
            <option value="">Select Department</option>

            {departments.map((dept) => (
              <option key={dept.id} value={dept.name}>
                {dept.name}
              </option>
            ))}

          </select>

          <button
            onClick={sendInvitation}
            className="rounded-lg bg-green-700 px-6 py-3 text-white hover:bg-green-800"
          >
            Send Invitation
          </button>

        </div>

        {/* Header */}

        <div className="mb-6">

          <h1 className="text-3xl font-bold text-green-700">
            User Management
          </h1>

          <p className="mt-2 text-gray-600">
            Manage Portal Users
          </p>

        </div>

        {/* Search */}

        <input
          type="text"
          placeholder="Search by Name, Email, Phone or Role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-6 w-full rounded-lg border p-3"
        />

        {loading ? (

          <div className="rounded-lg border bg-white p-10 text-center">
            Loading...
          </div>

        ) : (

          <table className="w-full overflow-hidden rounded-xl border bg-white">

            <thead className="bg-green-700 text-white">

              <tr>

                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Phone</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-left">Department</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-center">Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredUsers.map((user) => (
                                <tr
                  key={user.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">
                    {user.full_name || "-"}
                  </td>

                  <td className="p-3">
                    {user.email || "-"}
                  </td>

                  <td className="p-3">
                    {user.phone || "-"}
                  </td>

                  <td className="p-3 capitalize">
                    {user.role}
                  </td>

                  <td className="p-3">
                    {user.department || "-"}
                  </td>

                  <td className="p-3">
                    {user.is_active ? (
                      <span className="rounded bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                        Active
                      </span>
                    ) : (
                      <span className="rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                        Disabled
                      </span>
                    )}
                  </td>

                  <td className="p-3">

                    <div className="flex flex-wrap gap-2">

                      <button
                        onClick={() => {
                          setSelectedUser(user);
                          setSelectedRole(user.role);
                          setSelectedDepartment(user.department || "");
                          setShowModal(true);
                        }}
                        className="rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
                      >
                        Assign
                      </button>

                      <button
                        onClick={() => removeRole(user.id)}
                        className="rounded bg-yellow-500 px-3 py-1 text-sm text-white hover:bg-yellow-600"
                      >
                        Remove Role
                      </button>

                      <button
                        onClick={() => toggleUserStatus(user)}
                        className={`rounded px-3 py-1 text-sm text-white ${
                          user.is_active
                            ? "bg-orange-600 hover:bg-orange-700"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                      >
                        {user.is_active ? "Disable" : "Enable"}
                      </button>

                      <button
                        onClick={() => deleteUser(user.id)}
                        className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>
            {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <h2 className="mb-5 text-2xl font-bold text-green-700">
              Assign Role
            </h2>

            <p className="mb-4">
              <strong>User:</strong> {selectedUser?.full_name}
            </p>

            <p className="mb-4">
              <strong>Email:</strong> {selectedUser?.email}
            </p>

            <label className="mb-2 block font-semibold">
              Select Role
            </label>

            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="mb-4 w-full rounded-lg border p-3"
            >
              <option value="citizen">Citizen</option>
              <option value="handler">Handler</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>

            <label className="mb-2 block font-semibold">
              Department
            </label>

            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="mb-6 w-full rounded-lg border p-3"
            >
              <option value="">Select Department</option>

              {departments.map((dept) => (
                <option
                  key={dept.id}
                  value={dept.name}
                >
                  {dept.name}
                </option>
              ))}

            </select>

            <div className="flex justify-end gap-3">

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg bg-gray-500 px-4 py-2 text-white"
              >
                Cancel
              </button>

              <button
                onClick={assignRole}
                className="rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
}