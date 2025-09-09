'use client';
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const links = [
  "CRM", "UTILITIES", "INSURANCE", "ASSETS", "MUTUAL", 
  "RESEARCH", "TRANSACT ONLINE", "GOAL GPS", "FINANCIAL PLANNING", 
  "WEALTH REPORT", "OTHER"
];

export default function NavBar() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex bg-red-600 text-white text-xs sm:text-sm font-semibold px-4 py-2 flex-wrap gap-2">
        {links.map(link => (
          <span 
            key={link} 
            className="cursor-pointer px-2 py-1 rounded hover:bg-red-700 transition-colors whitespace-nowrap"
          >
            {link}
          </span>
        ))}
      </nav>

      {/* Mobile Navigation Toggle */}
      <div className="lg:hidden bg-red-600 text-white">
        <button
          className="w-full px-4 py-2 flex items-center justify-between font-semibold text-sm"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          <span>Menu</span>
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {/* Mobile Navigation Dropdown */}
        {isExpanded && (
          <div className="bg-red-700 px-4 py-2">
            <div className="grid grid-cols-2 gap-2">
              {links.map(link => (
                <span 
                  key={link} 
                  className="cursor-pointer px-2 py-1 rounded hover:bg-red-800 transition-colors text-xs whitespace-nowrap"
                >
                  {link}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}