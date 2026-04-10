import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import TopNav from "./TopNav.tsx";
import SideFooter from "./SideFooter.tsx";
import { Outlet } from "react-router-dom";

// --- Spinner Component ---
const Spinner = () => {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-4 border-white/10 border-t-indigo-500 animate-spin" />
        <p className="text-zinc-500 text-sm">Loading...</p>
      </div>
    </div>
  );
};

// --- Layout ---
const Layout = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Show spinner on route change
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);

    // Cleanup
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen">
      <SideFooter />
      <div className="flex-1 flex flex-col">
        <TopNav />
        <main className="flex-1 flex flex-col">
          {loading ? <Spinner /> : <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default Layout;
