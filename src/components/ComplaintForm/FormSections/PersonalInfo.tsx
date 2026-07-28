export default function PersonalInfo() {
  return (
    <div className="rounded-xl border bg-gray-50 p-6">

      <h2 className="mb-6 text-2xl font-bold text-green-700">
        Personal Information
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <div>
          <label className="mb-2 block font-semibold">
            Full Name *
          </label>

          <input
            type="text"
            placeholder="Enter Full Name"
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Mobile Number *
          </label>

          <input
            type="tel"
            placeholder="03XXXXXXXXX"
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            CNIC (Optional)
          </label>

          <input
            type="text"
            placeholder="35202XXXXXXXXX"
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Email (Optional)
          </label>

          <input
            type="email"
            placeholder="example@email.com"
            className="w-full rounded-lg border p-3"
          />
        </div>

      </div>

    </div>
  );
}