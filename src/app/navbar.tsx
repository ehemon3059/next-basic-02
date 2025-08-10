// navbar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Counter", href: "/counter" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "Register", href: "/register" },
  { name: "Login", href: "/login" },
  { name: "Forgot Password", href: "/forgot-password" },
  { name: "Blog", href: "/blog" },
  { name: "Error Show", href: "/errorShow" },
  { name: "Recovering Error", href: "/recoveryError" },
  { name: "Global Error", href: "/global-error" },
  { name: "Complex-Dashboard", href: "/complex-dashboard" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <div className="bg-gray-50">
      <nav className="bg-white shadow-sm py-4 px-6">
        <div className="flex space-x-4">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (pathname.startsWith(link.href) && link.href !== "/");

            return (
              <Link
                href={link.href}
                key={link.name}
                className={`px-4 py-2 rounded-md transition-all duration-200 ${
                  isActive
                    ? "bg-blue-500 text-white font-medium shadow-md"
                    : "text-gray-600 hover:bg-blue-50 hover:text-blue-500"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
