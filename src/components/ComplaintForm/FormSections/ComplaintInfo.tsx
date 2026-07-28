export default function ComplaintInfo() {
  return (
    <div className="rounded-xl border bg-gray-50 p-6">

      <h2 className="mb-6 text-2xl font-bold text-green-700">
        Complaint Information
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <div>

          <label className="mb-2 block font-semibold">
            Department *
          </label>

          <select className="w-full rounded-lg border p-3">

            <option>Select Department</option>

            <option>Municipal Committee</option>

            <option>Health Department</option>

            <option>Education Department</option>

            <option>Revenue Department</option>

            <option>Agriculture Department</option>

            <option>Livestock Department</option>

            <option>Irrigation Department</option>

            <option>Rescue 1122</option>

            <option>Civil Defence</option>

            <option>Social Welfare Department</option>

            <option>Environment Department</option>

            <option>Highways Department</option>

            <option>Food Department</option>

            <option>Local Government</option>

            <option>WASA Kasur</option>

            <option>NADRA</option>

            <option>Suthra Punjab Kasur</option>

            <option>Other Department</option>

          </select>

        </div>

        <div>

          <label className="mb-2 block font-semibold">
            Complaint Category *
          </label>

          <select className="w-full rounded-lg border p-3">

            <option>Select Category</option>

            <option>Cleanliness</option>

            <option>Sewerage</option>

            <option>Water Supply</option>

            <option>Road Damage</option>

            <option>Street Lights</option>

            <option>Encroachment</option>

            <option>Illegal Construction</option>

            <option>Health</option>

            <option>Education</option>

            <option>Agriculture</option>

            <option>Environment</option>

            <option>Other</option>

          </select>

        </div>

        <div>

          <label className="mb-2 block font-semibold">
            Priority Level *
          </label>

          <select className="w-full rounded-lg border p-3">

            <option>Medium</option>

            <option>Low</option>

            <option>High</option>

            <option>Emergency</option>

          </select>

        </div>

        <div>

          <label className="mb-2 block font-semibold">
            Complaint Subject *
          </label>

          <input
            type="text"
            placeholder="Enter Complaint Subject"
            className="w-full rounded-lg border p-3"
          />

        </div>

        <div className="md:col-span-2">

          <label className="mb-2 block font-semibold">
            Complaint Details *
          </label>

          <textarea
            rows={6}
            placeholder="Write your complaint in detail..."
            className="w-full rounded-lg border p-3"
          />

          <p className="mt-2 text-sm text-gray-500">
            Please provide complete details so the concerned department can resolve your complaint quickly.
          </p>

        </div>

      </div>

    </div>
  );
}