'use client';

import { 
  Search, 
  ShoppingCart, 
  Filter, 
  Settings, 
  User, 
  Bell, 
  HelpCircle, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white lg:px-6">
        {/* Left section - Logo and Search */}
        <div className="flex items-center space-x-2 lg:space-x-4">
          {/* Mobile menu button */}
          <button 
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <img
            src="https://wealthelite.in/FPLogo/wealth-elite-logo.png"
            alt="Wealth Elite"
            className="h-8 w-auto lg:h-10"
          />

          {/* Search - Hidden on mobile unless expanded */}
          <div className={`relative ${isSearchExpanded ? 'block' : 'hidden'} lg:block`}>
            <input
              type="text"
              placeholder="ex: Live portfolio"
              className="border border-gray-300  rounded-md pl-3 pr-10 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full lg:w-full"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={16} />
            </button>
          </div>
        </div>

        {/* Right section - Icons and actions */}
        <div className="flex items-center space-x-3 lg:space-x-5 text-gray-600">
          {/* Search toggle for mobile */}
          <button 
            className="lg:hidden p-2 hover:text-gray-900"
            onClick={() => setIsSearchExpanded(!isSearchExpanded)}
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          {/* Desktop icons */}
          <div className="hidden lg:flex items-center space-x-5">
            <button className="hover:text-gray-900" aria-label="Shopping Cart">
              <ShoppingCart size={20} />
            </button>
            
            <button className="hover:text-gray-900" aria-label="Filter">
              <Filter size={20} />
            </button>
            
            <button className="hover:text-gray-900" aria-label="Settings">
              <Settings size={20} />
            </button>
            
            <button className="hover:text-gray-900" aria-label="User Profile">
              <User size={24} />
            </button>
            
            <button className="hover:text-gray-900" aria-label="Notifications">
              <Bell size={20} />
            </button>
            
            <button className="hover:text-gray-900" aria-label="Help">
              <HelpCircle size={20} />
            </button>
          </div>

          {/* Mobile icons - Only show essential ones */}
          <div className="flex lg:hidden items-center space-x-3">
            <button className="hover:text-gray-900" aria-label="Notifications">
              <Bell size={20} />
            </button>
            
            <button className="hover:text-gray-900" aria-label="User Profile">
              <User size={20} />
            </button>
          </div>

          {/* Logout - Text hidden on mobile */}
          <button className="flex items-center space-x-1 text-red-600 font-semibold text-sm hover:text-red-700">
            <LogOut size={20} />
            <span className="hidden lg:inline">LOGOUT</span>
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-red bg-opacity-1/2" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="fixed top-16 left-0 right-0 bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full border border-gray-300 rounded-md pl-3 pr-10 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Search size={16} />
                </button>
              </div>
            </div>
            
            <div className="px-4 py-3 space-y-4">
              <button className="flex items-center space-x-3 w-full text-left hover:text-red-600">
                <ShoppingCart size={20} />
                <span>Cart</span>
              </button>
              
              <button className="flex items-center space-x-3 w-full text-left hover:text-red-600">
                <Filter size={20} />
                <span>Filter</span>
              </button>
              
              <button className="flex items-center space-x-3 w-full text-left hover:text-red-600">
                <Settings size={20} />
                <span>Settings</span>
              </button>
              
              <button className="flex items-center space-x-3 w-full text-left hover:text-red-600">
                <HelpCircle size={20} />
                <span>Help</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}