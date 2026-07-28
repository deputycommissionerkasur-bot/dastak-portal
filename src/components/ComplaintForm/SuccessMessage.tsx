interface SuccessMessageProps {
  complaintNumber: string;
}

export default function SuccessMessage({
  complaintNumber,
}: SuccessMessageProps) {
  return (
    <div className="rounded-2xl border border-green-300 bg-green-50 p-10 text-center shadow-xl">

      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-700 text-5xl text-white">
        ✓
      </div>

      <h1 className="mt-6 text-4xl font-extrabold text-green-700">
        Complaint Submitted Successfully
      </h1>

      <p className="mt-4 text-lg text-gray-700">
        Thank you for submitting your complaint through the
        <strong> DASTAK (District Administration Smart Tracking & Complaint Portal)</strong>.
      </p>

      <p className="mt-2 text-gray-600">
        Your complaint has been successfully received by the
        <strong> Deputy Commissioner Office Kasur</strong>.
        It will be reviewed by the concerned department shortly.
      </p>

      <div className="mt-8 rounded-xl border bg-white p-6 shadow">

        <p className="text-gray-600">
          Complaint Tracking Number
        </p>

        <h2 className="mt-2 text-3xl font-bold tracking-wider text-green-700">
          {complaintNumber}
        </h2>

      </div>

      <div className="mt-8 rounded-xl bg-yellow-50 p-5 text-left">

        <h3 className="mb-3 text-xl font-bold text-yellow-700">
          Important Instructions
        </h3>

        <ul className="list-disc space-y-2 pl-6 text-gray-700">
          <li>Please save your Complaint Tracking Number.</li>
          <li>You can track the status of your complaint anytime.</li>
          <li>The concerned department will review your complaint.</li>
          <li>You may be contacted if additional information is required.</li>
        </ul>

      </div>

      <div className="mt-10 rounded-xl bg-green-800 p-6 text-white">

        <h3 className="text-2xl font-bold">
          Deputy Commissioner Office Kasur
        </h3>

        <p className="mt-2">
          Under the Supervision of
        </p>

        <h2 className="mt-2 text-3xl font-bold text-yellow-300">
          Muhammad Asif Raza
        </h2>

        <p className="mt-2">
          Deputy Commissioner Kasur
        </p>

      </div>

      <p className="mt-8 text-sm text-gray-500">
        © 2026 DASTAK | District Administration Smart Tracking & Complaint Portal
      </p>

    </div>
  );
}