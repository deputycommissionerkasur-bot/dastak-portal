import { useState } from "react";

export default function Settings() {
  const [portalName, setPortalName] = useState("DC Kasur Complaint Portal");
  const [dcName, setDcName] = useState("Deputy Commissioner Kasur");
  const [email, setEmail] = useState("info@dckasur.gov.pk");
  const [phone, setPhone] = useState("0316-4522601");
  const [address, setAddress] = useState("Deputy Commissioner Office, Kasur");

  const handleSave = () => {
    alert("Settings saved successfully.");
  };

  return (
    <div className="p-8">
      <h1 className="mb-8 text-3xl font-bold text-green-700">
        Portal Settings
      </h1>

      <div className="rounded-xl bg-white p-8 shadow-lg">

        <div className="mb-6">
          <label className="mb-2 block font-semibold">
            Portal Name
          </label>

          <input
            type="text"
            value={portalName}
            onChange={(e) => setPortalName(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="mb-6">
          <label className="mb-2 block font-semibold">
            Deputy Commissioner
          </label>

          <input
            type="text"
            value={dcName}
            onChange={(e) => setDcName(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="mb-6">
          <label className="mb-2 block font-semibold">
            Official Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="mb-6">
          <label className="mb-2 block font-semibold">
            Contact Number
          </label>

          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="mb-8">
          <label className="mb-2 block font-semibold">
            Office Address
          </label>

          <textarea
            rows={4}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <button
          onClick={handleSave}
          className="rounded-lg bg-green-700 px-8 py-3 font-semibold text-white hover:bg-green-800"
        >
          Save Settings
        </button>

      </div>
    </div>
  );
}