import { useApp } from "../context/AppContext";
import { useState, useRef, useEffect } from "react";

const Layout = ({ children }) => {
  const { role, setRole, darkMode, setDarkMode } = useApp();

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden 
      bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 
      dark:from-[#0f172a] dark:via-[#020617] dark:to-black 
      text-gray-800 dark:text-white"
    >

      <div className="absolute inset-0 -z-10 hidden dark:block">

        <div className="absolute inset-0 
        bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.25),transparent_40%)]" />

        <div className="absolute inset-0 opacity-10 
        bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),
            linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)]
        bg-[size:40px_40px]" />

      </div>

      <div
        className="flex justify-between items-center px-6 py-4 
        backdrop-blur-xl 
        bg-white/60 dark:bg-white/5 
        border-b border-gray-200 dark:border-white/10 
        shadow-sm sticky top-0 z-50"
      >

        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold tracking-wide">
             Finance Dashboard
          </h1>

          <span
            className={`px-3 py-1 text-xs rounded-full font-medium border
              ${
                role === "admin"
                  ? "bg-green-500/20 text-green-400 border-green-400/30"
                  : "bg-blue-500/20 text-blue-400 border-blue-400/30"
              }`}
          >
            {role === "admin" ? "⚙️ Admin" : "👁 Viewer"}
          </span>
        </div>

        <div className="flex gap-3 items-center">

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 rounded-lg 
            bg-white/60 dark:bg-white/10 
            backdrop-blur 
            hover:scale-105 active:scale-95 
            shadow border border-gray-200 dark:border-white/20"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <div className="relative" ref={dropdownRef}>

            <button
              onClick={() => setOpen(!open)}
              className="px-3 py-1 rounded-lg 
              bg-white/60 dark:bg-white/10 
              backdrop-blur 
              border border-gray-200 dark:border-white/20 
              flex items-center gap-2 
              hover:scale-105 active:scale-95 shadow"
            >
              {role === "admin" ? "⚙️ Admin" : "👁 Viewer"}
              <span className="text-xs">▼</span>
            </button>

            {open && (
              <div
                className="absolute right-0 mt-2 w-36 rounded-lg 
                bg-white dark:bg-gray-900 
                border border-gray-200 dark:border-white/20 
                shadow-lg z-50 overflow-hidden"
              >
                <div
                  onClick={() => {
                    setRole("viewer");
                    setOpen(false);
                  }}
                  className="px-3 py-2 cursor-pointer 
                  hover:bg-gray-100 dark:hover:bg-white/10"
                >
                  👁 Viewer
                </div>

                <div
                  onClick={() => {
                    setRole("admin");
                    setOpen(false);
                  }}
                  className="px-3 py-2 cursor-pointer 
                  hover:bg-gray-100 dark:hover:bg-white/10"
                >
                  ⚙️ Admin
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default Layout;