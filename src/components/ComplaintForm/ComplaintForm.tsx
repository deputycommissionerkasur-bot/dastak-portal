import { useState } from "react";

import FormProgress from "./FormProgress";
import ComplaintSummary from "./ComplaintSummary";

import PersonalInfo from "./FormSections/PersonalInfo";
import LocationInfo from "./FormSections/LocationInfo";
import ComplaintInfo from "./FormSections/ComplaintInfo";
import UploadEvidence from "./FormSections/UploadEvidence";
import Declaration from "./FormSections/Declaration";

export default function ComplaintForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      alert("Complaint Submitted Successfully!");
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-5xl space-y-8"
    >
      {/* Progress */}
      <FormProgress />

      {/* Personal Information */}
      <PersonalInfo />

      {/* Location Information */}
      <LocationInfo />

      {/* Complaint Information */}
      <ComplaintInfo />

      {/* Upload Evidence */}
      <UploadEvidence />

      {/* Declaration */}
      <Declaration />

      {/* Complaint Summary */}
      <ComplaintSummary />

      {/* Submit Button */}
      <div className="flex justify-center">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-green-700 px-8 py-3 text-lg font-semibold text-white transition hover:bg-green-800 disabled:bg-gray-500"
        >
          {loading ? "Submitting..." : "Submit Complaint"}
        </button>
      </div>
    </form>
  );
}