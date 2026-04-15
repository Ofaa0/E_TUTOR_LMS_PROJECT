import { useState } from "react";
import { navLinks } from "../data";
import { Link, useLocation } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { GoBell } from "react-icons/go";
import { IoMdHeartEmpty } from "react-icons/io";
import { BiCart } from "react-icons/bi";
import { HiMenu, HiX } from "react-icons/hi";
import MainButton from "./MainButton";

const Header = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full flex-center flex-col font-inter border-b border-gray-200">
      {/* Top Bar */}
      <div className="w-full bg-gray-900 py-4 flex-center">
        <div className="max-w-350 w-full flex-center">
          <nav className="w-full flex justify-between items-center px-4">
            {/* Nav links — hidden on mobile */}
            <ul className="hidden md:flex space-x-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.path}
                    className={`text-sm ${
                      pathname.includes(link.path)
                        ? "text-white"
                        : "text-gray-500"
                    } hover:text-white duration-100`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Currency/Language — hidden on mobile */}
            <div className="hidden md:flex items-center gap-4 text-gray-500 text-sm">
              <span>USD</span>
              <span>English</span>
            </div>
            {/* Mobile: just a filler so the bar isn't empty */}
            
          </nav>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-350 w-full py-4 px-4">
        <div className="w-full flex justify-between items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src="/imgs/logoCap.png" alt="logo" />
            <h1 className="first-letter:capitalize font-semibold text-[28px] md:text-[32px]">
              e-tutor
            </h1>
          </div>

          {/* Search row — hidden on mobile */}
          <div className="hidden md:flex items-center flex-1">
            <div className="h-12 px-4 border border-gray-200">
              <select
                name="cat"
                id="cat"
                className="h-full w-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Browse</option>
                <option value="web-development">Web Development</option>
                <option value="data-science">Data Science</option>
                <option value="business">Business</option>
              </select>
            </div>
            <div className="flex-1 h-12 relative">
              <input
                type="search"
                name="nav-search"
                id="nav-search"
                placeholder="What do you want to learn..."
                className="w-full h-full px-4 pl-10 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <CiSearch className="text-gray-900 font-bold text-2xl absolute top-1/2 left-4 -translate-y-1/2" />
            </div>
          </div>

          {/* Icons + Auth — hidden on mobile */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <div className="flex items-center gap-4 text-2xl font-medium">
              <GoBell className="cursor-pointer" />
              <IoMdHeartEmpty className="cursor-pointer" />
              <BiCart className="cursor-pointer" />
            </div>
            <div>
              <Link
                to="/signup"
                className="ml-4 px-6 py-4 bg-secondOrange text-firstOrange hover:bg-secondOrange/90 duration-100 inline-block"
              >
                Create Account
              </Link>
              <MainButton btnLabel={"Sign in"} destination={"/login"}/>
            </div>
          </div>

          {/* Mobile: icons + hamburger */}
          <div className="flex md:hidden items-center gap-3 text-2xl">
            <BiCart className="cursor-pointer" />
            <IoMdHeartEmpty className="cursor-pointer" />
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="cursor-pointer"
            >
              {menuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="flex md:hidden mt-3 gap-0">
          <div className="h-11 px-3 border border-gray-200">
            <select
              name="cat-mobile"
              id="cat-mobile"
              className="h-full text-gray-700 text-sm focus:outline-none"
            >
              <option value="">Browse</option>
              <option value="web-development">Web Dev</option>
              <option value="data-science">Data Science</option>
              <option value="business">Business</option>
            </select>
          </div>
          <div className="flex-1 h-11 relative">
            <input
              type="search"
              placeholder="What do you want to learn..."
              className="w-full h-full px-4 pl-9 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <CiSearch className="text-gray-900 text-xl absolute top-1/2 left-3 -translate-y-1/2" />
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="md:hidden w-full bg-white border-t border-gray-100 shadow-lg px-4 py-5 flex flex-col gap-5">
          {/* Nav Links */}
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm font-medium ${
                    pathname.includes(link.path)
                      ? "text-gray-900"
                      : "text-gray-500"
                  } hover:text-gray-900 duration-100`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <hr className="border-gray-100" />

          {/* Currency / Language */}
          <div className="flex gap-4 text-gray-500 text-sm">
            <span>USD</span>
            <span>English</span>
          </div>

          <hr className="border-gray-100" />

          {/* Auth Buttons */}
          <div className="flex flex-col gap-3">
            <Link
              to="/signup"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center py-3 bg-secondOrange text-firstOrange hover:bg-secondOrange/90 duration-100"
            >
              Create Account
            </Link>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center py-3 bg-firstOrange text-white hover:bg-firstOrange/90 duration-100"
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;