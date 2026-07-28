export default function News() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero */}

      <section className="bg-green-700 py-20 text-white">

        <div className="mx-auto max-w-7xl px-6 text-center">

          <h1 className="text-5xl font-bold">
            Latest News & Announcements
          </h1>

          <p className="mt-5 text-lg">
            Deputy Commissioner Office Kasur
          </p>

        </div>

      </section>

      {/* News Cards */}

      <section className="py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-xl bg-white p-6 shadow-lg">

              <h2 className="text-2xl font-bold text-green-700">
                Public Notice
              </h2>

              <p className="mt-4 text-gray-600">
                Latest public notices and government announcements
                will appear here.
              </p>

            </div>

            <div className="rounded-xl bg-white p-6 shadow-lg">

              <h2 className="text-2xl font-bold text-green-700">
                Deputy Commissioner Updates
              </h2>

              <p className="mt-4 text-gray-600">
                Official activities and updates from DC Kasur.
              </p>

            </div>

            <div className="rounded-xl bg-white p-6 shadow-lg">

              <h2 className="text-2xl font-bold text-green-700">
                Emergency Alerts
              </h2>

              <p className="mt-4 text-gray-600">
                Weather alerts, emergency information and important
                notifications.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}