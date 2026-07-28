export default function Users() {
  return (
    <div className="p-8">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-green-700">
            User Management
          </h1>

          <p className="mt-2 text-gray-600">
            Manage citizens, handlers, admins and super admins.
          </p>
        </div>

      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search user..."
          className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
        />
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow">

        <table className="min-w-full">

          <thead className="bg-green-700 text-white">

            <tr>

              <th className="px-6 py-4 text-left">
                Name
              </th>

              <th className="px-6 py-4 text-left">
                Role
              </th>

              <th className="px-6 py-4 text-left">
                Department
              </th>

              <th className="px-6 py-4 text-left">
                Tehsil
              </th>

              <th className="px-6 py-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td className="px-6 py-5">
                No users found.
              </td>

              <td></td>

              <td></td>

              <td></td>

              <td></td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}