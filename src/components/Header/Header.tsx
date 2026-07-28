import KasurLogo from "../../assets/kasur/kasur-logo.jpg";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { logoutCitizen } from "../../services/authService";
import { useLanguage } from "../../contexts/LanguageContext";

export default function Header() {
  const [isAdmin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  const { language, toggleLanguage } = useLanguage();

  const isUrdu = language === "ur";

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const { error } = await logoutCitizen();

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/");
  };

  return (
    <header className="bg-green-800 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between md:px-6">

        {/* Left Side */}

        <div className="flex items-center gap-4">
<img
  src={KasurLogo}
  alt="Government of Punjab"
  className="h-24 w-24 rounded-full border-2 border-white bg-white p-1 object-contain shadow-lg"

/>     

          <div>

            <h1 className="text-2xl font-bold leading-tight">
              {isUrdu
                ? "حکومت پنجاب"
                : "Government of Punjab"}
            </h1>

            <p className="text-base text-green-100">
              {isUrdu
                ? "دفتر ڈپٹی کمشنر قصور"
                : "Deputy Commissioner Office Kasur"}
            </p>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex flex-wrap items-center gap-3">

          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded border border-white px-4 py-2 transition hover:bg-white hover:text-green-800"
          >
            {isUrdu ? "English" : "اردو"}
          </button>

          {isLoggedIn ? (
            <>
              <Link
                to="/dashboard"
                className="rounded bg-white px-4 py-2 font-semibold text-green-800 transition hover:bg-green-100"
              >
                {isUrdu ? "میرا ڈیش بورڈ" : "My Dashboard"}
              </Link>
              {isAdmin && (
  <Link
    to="/admin"
    className="rounded bg-yellow-400 px-4 py-2 font-semibold text-black transition hover:bg-yellow-300"
  >
    {isUrdu ? "ایڈمن کنسول" : "Admin Console"}
  </Link>
)}

              <button
                type="button"
                onClick={handleLogout}
                className="rounded bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-700"
              >
                {isUrdu ? "لاگ آؤٹ" : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded border border-white px-4 py-2 font-semibold text-white transition hover:bg-white hover:text-green-800"
              >
                {isUrdu ? "لاگ اِن" : "Login"}
              </Link>

              <Link
                to="/register"
                className="rounded bg-white px-4 py-2 font-semibold text-green-800 transition hover:bg-green-100"
              >
                {isUrdu ? "رجسٹریشن" : "Register"}
              </Link>
            </>
          )}

        </div>

      </div>
    </header>
  );
} 