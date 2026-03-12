import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type NavItem = {
  name: string;
  href: string;
};

const CohortNavbar = () => {
  const navItems: NavItem[] = [
    { name: "Program", href: "#program" },
    { name: "Outcome", href: "#outcome" },
    { name: "Pricing", href: "#pricing" },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/70 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <div className="">
          <Link to="/">
            <h1 className="text-[#0A142F] font-bold text-2xl">TURNVE</h1>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <ul className="flex items-center space-x-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-[16px] font-medium text-blue-950 hover:text-[#0A142F]"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Link to="/cohort">
          <Button
            variant="secondary"
            className="ml-4 cursor-pointer bg-[#0A142F] font-bold text-white hover:bg-blue-950"
          >
            Join the Founding Cohort
          </Button>
        </Link>
      </div>
    </nav>
  );
};

export default CohortNavbar;
