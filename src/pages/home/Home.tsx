import Navbar from "../../components/Navbar/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100">
        <section className="flex flex-col items-center justify-center py-20 px-6 text-center">

          <h1 className="text-6xl font-extrabold text-green-700">
            DASTAK
          </h1>

          <h2 className="mt-4 text-4xl font-bold text-gray-800">
            District Administration Smart Tracking & Complaint Portal
          </h2>

          <p className="mt-4 text-xl text-gray-600">
            Deputy Commissioner Office Kasur
          </p>

          <div className="mt-10 flex gap-5">

            <button className="rounded-lg bg-green-700 px-8 py-3 text-white hover:bg-green-800">
              Submit Complaint
            </button>

            <button className="rounded-lg border-2 border-green-700 px-8 py-3 text-green-700 hover:bg-green-700 hover:text-white">
              Track Complaint
            </button>

          </div>

        </section>
      </main>
    </>
  );
}