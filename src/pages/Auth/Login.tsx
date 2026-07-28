import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  loginCitizen,
  loginWithGoogle,
  resetPassword,
} from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    setLoading(true);

    const { error } = await loginCitizen(email, password);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Login Successful.");

    navigate("/");
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);

    const { error } = await loginWithGoogle();

    setGoogleLoading(false);

    if (error) {
      alert(error.message);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      alert("Please enter your email first.");
      return;
    }

    setResetLoading(true);

    const { error } = await resetPassword(email);

    setResetLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Password reset email has been sent.");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-center text-3xl font-bold text-green-700">
          Citizen Login
        </h1>

        <p className="mb-6 text-center text-gray-600">
          Deputy Commissioner Office Kasur
        </p>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>
            <label className="mb-2 block font-semibold">
              Email Address
            </label>

            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={resetLoading}
              className="text-sm font-semibold text-green-700 hover:underline"
            >
              {resetLoading
                ? "Sending..."
                : "Forgot Password?"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleLoading}
            className="w-full rounded-lg border border-gray-300 py-3 font-semibold hover:bg-gray-100"
          >
            {googleLoading
              ? "Connecting..."
              : "Continue with Google"}
          </button>

          <div className="pt-3 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?
            </p>

            <Link
              to="/register"
              className="mt-2 inline-block font-semibold text-green-700 hover:underline"
            >
              Create New Account
            </Link>
          </div>

        </form>

      </div>
    </div>
  );
}