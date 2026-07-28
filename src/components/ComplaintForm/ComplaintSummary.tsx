export default function ComplaintSummary() {
  return (
    <div className="rounded-xl border border-green-200 bg-green-50 p-6">
      <h2 className="mb-4 text-2xl font-bold text-green-700">
        Complaint Summary
      </h2>

      <div className="grid gap-4 md:grid-cols-2">

        <div>
          <span className="font-semibold">Full Name:</span>
          <p className="text-gray-600">Will appear here</p>
        </div>

        <div>
          <span className="font-semibold">Mobile:</span>
          <p className="text-gray-600">Will appear here</p>
        </div>

        <div>
          <span className="font-semibold">Department:</span>
          <p className="text-gray-600">Will appear here</p>
        </div>

        <div>
          <span className="font-semibold">Tehsil:</span>
          <p className="text-gray-600">Will appear here</p>
        </div>

        <div>
          <span className="font-semibold">Category:</span>
          <p className="text-gray-600">Will appear here</p>
        </div>

        <div>
          <span className="font-semibold">Priority:</span>
          <p className="text-gray-600">Medium</p>
        </div>

      </div>
    </div>
  );
}
