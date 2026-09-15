import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-2 bg-[#f8faf7]">
      
      <Link
        to="/"
        className="text-lg font-bold tracking-tight text-[#263331]"
      >
        Paige Inoue
      </Link>

      <ul className="flex gap-5 text-sm font-medium text-[#526663]">
        <li>
          <Link
            to="/"
            className="hover:text-[#5c8f89] transition-colors"
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/projects"
            className="hover:text-[#5c8f89] transition-colors"
          >
            Projects
          </Link>
        </li>

        <li>
          <Link
            to="/art"
            className="hover:text-[#5c8f89] transition-colors"
          >
            Art
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className="hover:text-[#5c8f89] transition-colors"
          >
            About
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className="hover:text-[#5c8f89] transition-colors"
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}