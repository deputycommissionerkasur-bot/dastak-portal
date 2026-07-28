import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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

  return (
    <nav className="bg-green-700 shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-4 py-4 md:gap-8 md:px-6">

        <Link
          to="/"
          className="font-semibold text-white hover:text-yellow-300"
        >
          Home
        </Link>

        <Link
          to="/submit"
          className="font-semibold text-white hover:text-yellow-300"
        >
          Submit Complaint
        </Link>

        <Link
          to="/track"
          className="font-semibold text-white hover:text-yellow-300"
        >
          Track Complaint
        </Link>

        <Link
          to="/departments"
          className="font-semibold text-white hover:text-yellow-300"
        >
          Departments
        </Link>

        <Link
          to="/news"
          className="font-semibold text-white hover:text-yellow-300"
        >
          News
        </Link>

        <Link
          to="/about"
          className="font-semibold text-white hover:text-yellow-300"
        >
          About Kasur
        </Link>

        {isLoggedIn ? (
          <Link
            to="/dashboard"
            className="rounded-lg bg-white px-4 py-2 font-semibold text-green-700 hover:bg-yellow-300"
          >
            My Dashboard
          </Link>
        ) : (
          <>
            <Link
              to="/login"
              className="font-semibold text-white hover:text-yellow-300"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-white px-4 py-2 font-semibold text-green-700 hover:bg-yellow-300"
            >
              Register
            </Link>
          </>
        )}

      </div>
    </nav>
  );
}