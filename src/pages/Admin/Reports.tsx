import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Reports() {
  const [loading, setLoading] = useState(true);

  const [total, setTotal] = useState(0);
  const [pending, setPending] = useState(0);
  const [progress, setProgress] = useState(0);
  const [resolved, setResolved] = useState(0);

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    setLoading(true);

    const { data, error } = await supabase
      .from("complaints")
      .select("status");

    if (!error && data) {
      setTotal(data.length);

      setPending(
        data.filter((c) => c.status === "Pending").length
      );

      setProgress(
        data.filter((c) => c.status === "In Progress").length
      );

      setResolved(
        data.filter((c) => c.status === "Resolved").length
      );
    }

    setLoading(false);
  }

  const Card = ({
    title,
    value,
  }: {
    title: string;
    value: number;
  }) => (
    <div className="rounded-xl bg-white p-6 shadow">
      <h3 className="text-gray-500">{title}</h3>

      <p className="mt-3 text-4xl font-bold text-green-700">
        {value}
      </p>
    </div>
  );

  return (
    <div className="p-8">

      <h1 className="mb-8 text-3xl font-bold text-green-700">
        Reports
      </h1>

      {loading ? (
        <p>Loading Reports...</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <Card
            title="Total Complaints"
            value={total}
          />

          <Card
            title="Pending"
            value={pending}
          />

          <Card
            title="In Progress"
            value={progress}
          />

          <Card
            title="Resolved"
            value={resolved}
          />

        </div>
      )}

    </div>
  );
}