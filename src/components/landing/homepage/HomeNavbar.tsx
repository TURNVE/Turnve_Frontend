import { useState } from "react";
import Logo from "../../../assets/images/TurnveLogo2.svg";
import { Button } from "../../ui/button";
import { Link } from "react-router-dom";

type NavItem = {
  name: string;
  href: string;
};

const HomeNavbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Core Features", href: "#feature" },
    { name: "Founding Cohort", href: "/foundingcohort" },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/70 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        {/* Logo */}
        <div className="shrink-0">
          <img src={Logo} alt="Turnve logo" className="w-20" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <ul className="flex items-center space-x-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-[16px] font-medium text-primary hover:text-[#003399]"
                >
                  {item.name}
                </a>
              </li>
            ))}

            <li>
              <Link to="/waitlist">
                <Button
                  variant="secondary"
                  className="ml-4 cursor-pointer bg-[#003399] font-semibold text-white hover:bg-blue-800"
                >
                  Join the Waitlist
                </Button>
              </Link>
            </li>
          </ul>
        </div>

        {/* Hamburger (Mobile) */}
        <button
          onClick={toggleMenu}
          aria-label="Open navigation menu"
          className="text-blue-600 focus:outline-none md:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Mobile Drawer */}
        <div
          className={`fixed right-0 top-0 z-40 h-full w-full transform bg-white/30 backdrop-blur-lg shadow-lg transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/30 p-4">
            <img src={Logo} alt="Turnve logo" className="w-16" />
            <button
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="text-[#485d92] focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <ul className="flex flex-col space-y-3 bg-[#485d92] px-6 font-medium text-gray-800">
            <li>
              <a href="/" onClick={closeMenu} className="hover:text-blue-600">
                Home
              </a>
            </li>
            <hr className="border-white/30" />
            <li>
              <a
                href="#about"
                onClick={closeMenu}
                className="hover:text-blue-600"
              >
                About
              </a>
            </li>
            <hr className="border-white/30" />
            <li>
              <a
                href="#feature"
                onClick={closeMenu}
                className="hover:text-blue-600"
              >
                Core Features
              </a>
            </li>
            <hr className="border-white/30" />
            <li>
              <a
                href="#feature"
                onClick={closeMenu}
                className="hover:text-blue-600"
              >
                Founding Cohort
              </a>
            </li>
            <hr className="border-white/30" />
          </ul>
        </div>

        {/* Overlay */}
        {isOpen && (
          <div
            onClick={closeMenu}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden"
          />
        )}
      </div>
    </nav>
  );
};

export default HomeNavbar;
