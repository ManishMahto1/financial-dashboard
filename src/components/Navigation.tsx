'use client';

const navItems = [
  "HOME",
  "CRM",
  "UTILITIES",
  "INSURANCE *",
  "ASSETS *",
  "MUTUAL",
  "RESEARCH",
  "TRANSACT ONLINE",
  "GOAL GPS",
  "FINANCIAL PLANNING",
  "WEALTH REPORT",
  "OTHER *"
];

export default function Navigation() {
  return (
    <nav className="bg-red-600 text-white text-xs sm:text-sm font-semibold px-4 py-2 flex flex-wrap gap-2 sm:gap-4">
      {navItems.map((item) => (
        <a key={item} href="#" className="hover:underline whitespace-nowrap">
          {item}
        </a>
      ))}
    </nav>
  );
}