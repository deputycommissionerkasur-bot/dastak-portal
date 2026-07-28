import { Link } from "react-router-dom";

import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Departments from "./components/Departments/Departments";
import News from "./components/News/News";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="min-h-screen bg-gray-100">

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center bg-gray-100 py-20 text-center">

          <h1 className="text-6xl font-extrabold text-green-700">
            DASTAK
          </h1>

          <h2 className="mt-4 text-3xl font-bold text-gray-800">
            District Administration Smart Tracking & Complaint Portal
          </h2>

          <p className="mt-3 text-lg text-gray-600">
            Deputy Commissioner Office Kasur
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              to="/submit"
              className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
            >
              Submit Complaint
            </Link>

            <button className="rounded-lg border border-green-700 px-6 py-3 font-semibold text-green-700 hover:bg-green-700 hover:text-white">
              Track Complaint
            </button>

          </div>

        </section>

        {/* Complaint Statistics */}
        <section className="bg-white py-16">

          <div className="mx-auto max-w-7xl px-6">

            <h2 className="mb-10 text-center text-4xl font-bold text-gray-800">
              Complaint Statistics
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

              <div className="rounded-xl bg-red-100 p-8 text-center shadow-lg">
                <h3 className="text-5xl font-bold text-red-700">25</h3>
                <p className="mt-3 font-semibold text-gray-700">
                  Pending Complaints
                </p>
              </div>

              <div className="rounded-xl bg-yellow-100 p-8 text-center shadow-lg">
                <h3 className="text-5xl font-bold text-yellow-700">14</h3>
                <p className="mt-3 font-semibold text-gray-700">
                  In Progress
                </p>
              </div>

              <div className="rounded-xl bg-green-100 p-8 text-center shadow-lg">
                <h3 className="text-5xl font-bold text-green-700">180</h3>
                <p className="mt-3 font-semibold text-gray-700">
                  Resolved
                </p>
              </div>

              <div className="rounded-xl bg-blue-100 p-8 text-center shadow-lg">
                <h3 className="text-5xl font-bold text-blue-700">219</h3>
                <p className="mt-3 font-semibold text-gray-700">
                  Total Complaints
                </p>
              </div>

            </div>

          </div>

        </section>

        <Departments />

        <News />

      </main>

      <Footer />

    </>
  );
}