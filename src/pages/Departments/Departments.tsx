import { Link } from "react-router-dom";

const departments = [
  "Municipal Committee",
  "Health Department",
  "Education Department",
  "Revenue Department",
  "Agriculture Department",
  "Civil Defence",
  "Rescue 1122",
  "Local Government",
  "Public Health Engineering",
  "Social Welfare Department",
  "Livestock Department",
];

export default function Departments() {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-green-700 md:text-4xl">
            Departments
          </h1>

          <p className="mt-3 text-gray-600">
            Select the relevant department for your complaint.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <div
              key={department}
              className="rounded-xl bg-white p-6 shadow transition hover:shadow-lg"
            >
              <h2 className="text-xl font-bold text-gray-800">
                {department}
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Submit a complaint related to this department.
              </p>

              <Link
                to="/submit"
                className="mt-5 inline-block rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800"
              >
                Submit Complaint
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}