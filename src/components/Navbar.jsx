import logo from "../assets/images/logo.png";
import { NavLink } from "react-router-dom";
import i18n from "i18next";
import { useState } from "react";

const Navbar = () => {
  const [languageChange, setLanguageChange] = useState(i18n.language);
  const linkClass = ({ isActive }) =>
    isActive
      ? "bg-black text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2"
      : "text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2";

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLanguageChange(lng);
  };

  return (
    <>
      <nav className="bg-indigo-700 border-b border-indigo-500">
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">
              <NavLink className="flex shrink-0 items-center mr-4" to="/">
                <img className="h-10 w-auto" src={logo} alt="React Jobs" />
                <span className="hidden md:block text-white text-2xl font-bold ml-2">
                  React Jobs
                </span>
              </NavLink>
              <div className="md:ml-auto">
                <div className="flex space-x-2">
                  <NavLink to="/" className={linkClass}>
                    Home
                  </NavLink>
                  <NavLink to="/jobs" className={linkClass}>
                    Jobs
                  </NavLink>
                  <NavLink to="/add-job" className={linkClass}>
                    Add Job
                  </NavLink>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => changeLanguage("en")}
                  className={`px-2 py-1 rounded ${
                    languageChange === "en" ? "bg-gray-200" : ""
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => changeLanguage("fr")}
                  className={`px-2 py-1 rounded ${
                    languageChange === "fr" ? "bg-gray-200" : ""
                  }`}
                >
                  FR
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
