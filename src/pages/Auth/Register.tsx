import { useState } from "react";
import { Link } from "react-router-dom";
import { registerCitizen } from "../../services/authService";

import kasur1 from "../../assets/kasur/kasur1.jpg";
import kasur2 from "../../assets/kasur/kasur (2).jpg";
import kasur3 from "../../assets/kasur/kasur (3).jpg";
import kasur4 from "../../assets/kasur/kasur (5).jpg";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !fullName ||
      !mobile ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await registerCitizen(
      fullName,
      mobile,
      email,
      password
    );

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Registration Successful! Please check your email.");
  };

  const images = [
    kasur1,
    kasur2,
    kasur3,
    kasur4,
  ];

  return (
    <div className="min-h-screen bg-gray-100 lg:grid lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden min-h-screen bg-green-900 p-4 lg:block">
        <div className="grid h-full grid-cols-2 grid-rows-2 gap-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl"
            >
              <img
                src={image}
                alt={`Kasur ${index + 1}`}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right Side */}
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl">

          <div className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold text-green-700">
              DASTAK
            </h1>

            <h2 className="mt-3 text-2xl font-bold text-gray-800">
              Citizen Registration
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Deputy Commissioner Office Kasur
            </p>
          </div>

          <form
            onSubmit={handleRegister}
            className="space-y-4"
          >
            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-700"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Mobile Number
              </label>

              <input
                type="tel"
                placeholder="03XXXXXXXXX"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-700"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-700"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-700"
              />
            </div>

            <div>
              <label className="mb-1 block font-medium text-gray-700">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-700"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800 disabled:bg-gray-500"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            <div className="pt-2 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?
              </p>

              <Link
                to="/login"
                className="mt-1 inline-block font-semibold text-green-700 hover:underline"
              >
                Login Here
              </Link>
            </div>
          </form>

        </div>
      </div>

    </div>
  );
}