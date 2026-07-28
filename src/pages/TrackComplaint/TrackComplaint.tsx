import { useState } from "react";

export default function TrackComplaint() {
  const [complaintId, setComplaintId] = useState("");

  const handleTrack = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!complaintId.trim()) {
      alert("Please enter your Complaint ID.");
      return;
    }

    alert(`Tracking Complaint: ${complaintId}`);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-lg md:p-8">
        <h1 className="text-center text-3xl font-bold text-green-700">
          Track Your Complaint
        </h1>

        <p className="mt-2 text-center text-gray-600">
          Enter your DASTAK Complaint ID to check its current status.
        </p>

        <form onSubmit={handleTrack} className="mt-8 space-y-5">
          <input
            type="text"
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
            placeholder="Example: DASTAK001"
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-700"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800"
          >
            Track Complaint
          </button>
        </form>
      </div>
    </div>
  );
}