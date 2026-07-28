export default function LocationInfo() {
  return (
    <div className="rounded-xl border bg-gray-50 p-6">

      <h2 className="mb-6 text-2xl font-bold text-green-700">
        Location Information
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <div>
          <label className="mb-2 block font-semibold">
            Tehsil *
          </label>

          <select className="w-full rounded-lg border p-3">

            <option>Select Tehsil</option>

            <option>Kasur</option>

            <option>Chunian</option>

            <option>Pattoki</option>

            <option>Kot Radha Kishan</option>

          </select>
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Union Council / Area *
          </label>

          <input
            type="text"
            placeholder="Enter Area"
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="md:col-span-2">

          <label className="mb-2 block font-semibold">
            Complete Address *
          </label>

          <textarea
            rows={3}
            placeholder="Enter Complete Address"
            className="w-full rounded-lg border p-3"
          />

        </div>

        <div className="md:col-span-2">

          <label className="mb-2 block font-semibold">
            Nearby Landmark
          </label>

          <input
            type="text"
            placeholder="School, Mosque, Hospital etc."
            className="w-full rounded-lg border p-3"
          />

        </div>

      </div>

    </div>
  );
}