export default function UploadEvidence() {
  return (
    <div className="rounded-xl border bg-gray-50 p-6">

      <h2 className="mb-6 text-2xl font-bold text-green-700">
        Evidence & Attachments
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        {/* Images */}

        <div>

          <label className="mb-2 block font-semibold">
            Upload Images
          </label>

          <input
            type="file"
            accept="image/*"
            multiple
            className="w-full rounded-lg border p-3"
          />

          <p className="mt-2 text-sm text-gray-500">
            You can upload multiple images.
          </p>

        </div>

        {/* Video */}

        <div>

          <label className="mb-2 block font-semibold">
            Upload Video
          </label>

          <input
            type="file"
            accept="video/*"
            className="w-full rounded-lg border p-3"
          />

          <p className="mt-2 text-sm text-gray-500">
            Maximum file size will be applied later.
          </p>

        </div>

        {/* PDF */}

        <div>

          <label className="mb-2 block font-semibold">
            Supporting Document (PDF)
          </label>

          <input
            type="file"
            accept=".pdf"
            className="w-full rounded-lg border p-3"
          />

        </div>

        {/* Google Maps */}

        <div>

          <label className="mb-2 block font-semibold">
            Complaint Location
          </label>

          <button
            type="button"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            📍 Select Location on Google Maps
          </button>

          <p className="mt-2 text-sm text-gray-500">
            Google Maps integration will be connected in a later phase.
          </p>

        </div>

      </div>

    </div>
  );
}