import Header from "../../components/Header/Header";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ComplaintForm from "../../components/ComplaintForm/ComplaintForm";

export default function SubmitComplaint() {
  return (
    <>
      <Header />
      <Navbar />

      <main className="min-h-screen bg-gray-100 py-10">
        <div className="mx-auto max-w-6xl rounded-xl bg-white p-8 shadow-lg">

          <h1 className="text-center text-4xl font-bold text-green-700">
            Submit Complaint
          </h1>

          <p className="mt-2 text-center text-gray-600">
            District Administration Smart Tracking & Complaint Portal
          </p>

          <p className="mb-8 text-center text-gray-500">
            Deputy Commissioner Office Kasur
          </p>

          <ComplaintForm />

        </div>
      </main>

      <Footer />
    </>
  );
}
