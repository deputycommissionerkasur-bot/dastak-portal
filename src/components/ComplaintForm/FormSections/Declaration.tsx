export default function Declaration() {
  return (
    <div className="rounded-xl border bg-gray-50 p-6">
      <h2 className="mb-6 text-2xl font-bold text-green-700">
        Declaration
      </h2>

      <div className="space-y-6">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5"
          />

          <span className="text-gray-700">
            I hereby declare that the information provided in this complaint is
            true and correct to the best of my knowledge. I understand that
            providing false information may result in rejection of my complaint.
          </span>
        </label>

        <div className="rounded-lg border border-yellow-300 bg-yellow-50 p-4">
          <h3 className="font-semibold text-yellow-700">
            Important Notice
          </h3>

          <p className="mt-2 text-sm text-gray-700">
            Your complaint will be forwarded to the concerned department of the
            Deputy Commissioner Office Kasur. You will receive updates through
            your registered mobile number or email.
          </p>
        </div>

        <div className="flex justify-center">
          <button
            type="reset"
            className="rounded-lg border border-red-600 px-8 py-3 font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            Reset Form
          </button>
        </div>
      </div>
    </div>
  );
}