import { Link } from "react-router-dom";
import kasur1 from "../../assets/kasur/kasur1.jpg";

export default function AboutKasur() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}

      <section
        className="relative flex h-screen items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url(${kasur1})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 px-6 text-center text-white">

          <h1 className="text-5xl font-bold md:text-7xl">
            Welcome to Kasur
          </h1>

          <p className="mt-6 text-lg md:text-2xl">
            Explore the history, culture and beauty of District Kasur.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="#departments"
              className="rounded-lg bg-green-700 px-8 py-4 font-semibold text-white hover:bg-green-800"
            >
              Explore District
            </a>

            <Link
              to="/submit"
              className="rounded-lg border border-white px-8 py-4 font-semibold text-white hover:bg-white hover:text-black"
            >
              Submit Complaint
            </Link>

          </div>

        </div>
      </section>

      {/* District Information */}

      <section className="py-16 bg-white">

        <div className="mx-auto max-w-7xl px-6">

          <h2 className="text-center text-4xl font-bold text-green-700">
            District Kasur
          </h2>

          <p className="mx-auto mt-6 max-w-4xl text-center text-gray-600">
            Kasur is one of the historic districts of Punjab. It is famous for
            Hazrat Baba Bulleh Shah, rich culture, agriculture, leather industry
            and historical places.
          </p>

        </div>

      </section>

      {/* Departments */}

      <section
        id="departments"
        className="bg-gray-100 py-16"
      >

        <div className="mx-auto max-w-7xl px-6">

          <h2 className="mb-10 text-center text-4xl font-bold text-green-700">
            Government Departments
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {[
              "Municipal Committee",
              "Health Department",
              "Education Department",
              "Agriculture Department",
              "Civil Defence",
              "Rescue 1122",
              "Public Health Engineering",
              "Revenue Department",
              "Forest Department",
              "Social Welfare Department",
              "Livestock Department",
            ].map((department) => (
              <div
                key={department}
                className="rounded-xl bg-white p-6 shadow transition hover:shadow-xl"
              >
                <h3 className="text-xl font-bold text-green-700">
                  {department}
                </h3>

                <p className="mt-3 text-gray-600">
                  Submit complaints related to {department}.
                </p>

                <Link
                  to="/submit"
                  className="mt-5 inline-block rounded-lg bg-green-700 px-5 py-2 text-white hover:bg-green-800"
                >
                  Submit Complaint
                </Link>

              </div>
            ))}

          </div>

        </div>

      </section>

    </div>
  );
}