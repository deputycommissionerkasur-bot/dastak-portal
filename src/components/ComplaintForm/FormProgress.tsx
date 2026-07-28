export default function FormProgress() {
  const steps = [
    "Personal",
    "Location",
    "Complaint",
    "Upload",
    "Submit",
  ];

  return (
    <div className="mb-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {steps.map((step, index) => (
          <div
            key={index}
            className="rounded-xl border bg-green-50 p-4 text-center shadow-sm"
          >
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-green-700 font-bold text-white">
              {index + 1}
            </div>

            <p className="font-semibold text-green-800">
              {step}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}