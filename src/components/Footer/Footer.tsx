import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold">
              Under the Supervision of
            </h3>

            <h2 className="mt-2 text-2xl font-bold text-yellow-300">
              Deputy Commissioner Kasur
            </h2>

            <h3 className="mt-2 text-xl font-semibold">
              Muhammad Asif Raza
            </h3>

            <div className="mt-6 space-y-2 text-green-200">
              <p className="cursor-pointer hover:text-yellow-300">
                Privacy Policy
              </p>

              <p className="cursor-pointer hover:text-yellow-300">
                Terms & Conditions
              </p>

              <p className="cursor-pointer hover:text-yellow-300">
                Help Center
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-green-100">
              <li>
                <Link to="/" className="hover:text-yellow-300">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/submit-complaint"
                  className="hover:text-yellow-300"
                >
                  Submit Complaint
                </Link>
              </li>

              <li className="hover:text-yellow-300 cursor-pointer">
                Track Complaint
              </li>

              <li className="hover:text-yellow-300 cursor-pointer">
                Departments
              </li>

              <li className="hover:text-yellow-300 cursor-pointer">
                Latest News
              </li>
            </ul>
          </div>

          {/* Emergency Contacts */}
          <div>
            <h3 className="mb-5 text-xl font-semibold">
              Emergency Contacts
            </h3>

            <ul className="space-y-3 text-green-100">
              <li>🚓 Police: 15</li>
              <li>🚑 Rescue 1122</li>
              <li>🚒 Fire Brigade</li>
              <li>🏥 Health Helpline</li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 text-xl font-semibold">
              Contact Information
            </h3>

            <div className="space-y-4 text-green-100">
              <p>📍 Deputy Commissioner Office, Kasur</p>

              <p>
                📞{" "}
                <a
                  href="tel:+92499250040"
                  className="hover:text-yellow-300"
                >
                  (049) 9250040
                </a>
              </p>

              <p>
                📧{" "}
                <a
                  href="mailto:deputycommissionerkasur@gmail.com"
                  className="hover:text-yellow-300 break-all"
                >
                  deputycommissionerkasur@gmail.com
                </a>
              </p>

              <p>
                💬{" "}
                <a
                  href="https://wa.me/923164522601"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-300"
                >
                  WhatsApp Support
                </a>
              </p>

              <p>
                🕒 Monday to Friday
                <br />
                09:00 AM to 05:00 PM
              </p>
            </div>
          </div>

        </div>

        {/* Official Links */}
        <div className="mt-12 border-t border-green-700 pt-8">
          <h3 className="mb-6 text-center text-2xl font-semibold">
            Official Links
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <a
              href="https://kasur.punjab.gov.pk"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white p-4 text-center text-green-800 transition hover:bg-green-100"
            >
              🌐 Official Website
            </a>

            <a
              href="https://share.google/LSplTJJE0Uju7NZ1t"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white p-4 text-center text-green-800 transition hover:bg-green-100"
            >
              📍 Google Maps
            </a>

            <a
              href="https://wa.me/923164522601"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-600 p-4 text-center font-semibold text-white transition hover:bg-green-700"
            >
              💬 WhatsApp
            </a>

            <a
              href="https://www.facebook.com/deputycommissionerkasur"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white p-4 text-center text-green-800 transition hover:bg-green-100"
            >
              📘 Facebook
            </a>

            <a
              href="https://x.com/dckasurofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white p-4 text-center text-green-800 transition hover:bg-green-100"
            >
              ✖️ X
            </a>

            <a
              href="https://www.instagram.com/dckasur"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white p-4 text-center text-green-800 transition hover:bg-green-100"
            >
              📷 Instagram
            </a>

            <a
              href="https://www.youtube.com/@dckasureofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white p-4 text-center text-green-800 transition hover:bg-green-100"
            >
              ▶️ YouTube
            </a>

            <a
              href="https://www.tiktok.com/@dckasurofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white p-4 text-center text-green-800 transition hover:bg-green-100"
            >
              🎵 TikTok
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
}