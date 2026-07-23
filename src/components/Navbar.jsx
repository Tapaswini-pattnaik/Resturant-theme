import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-10 py-6">

        {/* Logo */}
        <Link to="/">
          <img
            src={logo}
            alt="Monks Crave Logo"
            className="w-32 cursor-pointer"
          />
        </Link>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center gap-10 text-white text-[16px] font-medium">

            <li>
              <Link
                to="/"
                className="hover:text-[#D9C18B] transition duration-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="hover:text-[#D9C18B] transition duration-300"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/blog"
                className="hover:text-[#D9C18B] transition duration-300"
              >
                Blog
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="hover:text-[#D9C18B] transition duration-300"
              >
                Contact
              </Link>
            </li>

          </ul>
        </nav>

        {/* Book Table Button */}
        <button className="border border-[#D9C18B] text-[#D9C18B] px-6 py-2 rounded-full hover:bg-[#D9C18B] hover:text-black transition duration-300">
          Book Table
        </button>

      </div>
    </header>
  );
}

export default Navbar;