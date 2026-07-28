import { Link } from "react-router-dom";

export default function Departments() {
  const departments = [
    {
      name: "Municipal Committee",
      description: "Cleanliness, Sewerage & Street Lights",
      icon: "🏛️",
    },
    {
      name: "Health Department",
      description: "Hospitals, BHUs & Health Services",
      icon: "🏥",
    },
    {
      name: "Education Department",
      description: "Schools & Colleges",
      icon: "🎓",
    },
    {
      name: "Revenue Department",
      description: "Land Record & Domicile",
      icon: "📑",
    },
    {
      name: "Agriculture Department",
      description: "Farmer & Crop Services",
      icon: "🌾",
    },
    {
      name: "Livestock Department",
      description: "Animal Health Services",
      icon: "🐄",
    },
    {
      name: "Irrigation Department",
      description: "Canals & Water Distribution",
      icon: "💧",
    },
    {
      name: "Rescue 1122",
      description: "Emergency Rescue Services",
      icon: "🚑",
    },
    {
      name: "Civil Defence",
      description: "Public Safety & Emergency",
      icon: "🛡️",
    },
    {
      name: "Social Welfare",
      description: "Social Protection Services",
      icon: "🤝",
    },
    {
      name: "Environment Department",
      description: "Environmental Protection",
      icon: "🌳",
    },
    {
      name: "Highways Department",
      description: "Roads & Infrastructure",
      icon: "🛣️",
    },
    {
      name: "Food Department",
      description: "Price Control & Food Safety",
      icon: "🍚",
    },
    {
      name: "Local Government",
      description: "Public Administration",
      icon: "🏢",
    },
    {
      name: "WASA Kasur",
      description: "Water Supply & Sewerage",
      icon: "🚰",
    },
    {
      name: "NADRA",
      description: "Identity & Registration",
      icon: "🪪",
    },
    {
      name: "Suthra Punjab Kasur",
      description: "Clean Punjab Initiative",
      icon: "🧹",
    },
    {
      name: "Other Department",
      description: "Department Not Listed",
      icon: "📂",
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-3 text-center text-4xl font-bold text-green-700">
          Government Departments
        </h2>

        <p className="mb-12 text-center text-gray-600">
          Select the relevant department while submitting your complaint.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {departments.map((department, index) => (
            <div
              key={index}
              className="rounded-xl border bg-white p-6 shadow-md transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-4 text-5xl">
                {department.icon}
              </div>

              <h3 className="text-xl font-bold text-green-700">
                {department.name}
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                {department.description}
              </p>

              <Link
                to={`/submit?department=${encodeURIComponent(department.name)}`}
                className="mt-6 block w-full rounded-lg bg-green-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-green-800"
              >
                Submit Complaint
              </Link>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}