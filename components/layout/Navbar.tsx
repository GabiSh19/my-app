"use client";

import React, { useState } from "react";
import { BuildingIcon, SearchIcon, BellIcon, MenuIcon, CloseIcon } from "@/components/icons";

interface NavbarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  savedCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab = "Buy",
  onTabChange,
  savedCount = 0,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ["Buy", "Rent", "Sell", "Saved Homes"];

  const handleNavClick = (item: string) => {
    if (onTabChange) {
      onTabChange(item);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-clear-day/95 backdrop-blur-md border-b border-nordic/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavClick("Buy")}
          >
            <div className="w-9 h-9 rounded-lg bg-nordic flex items-center justify-center text-white shadow-sm">
              <BuildingIcon size={20} />
            </div>
            <span className="text-xl font-semibold tracking-tight text-nordic">
              LuxeEstate
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activeTab === item;
              return (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`font-medium text-sm px-1 py-1 transition-all relative ${
                    isActive
                      ? "text-mosque font-semibold border-b-2 border-mosque"
                      : "text-nordic/70 hover:text-nordic hover:border-b-2 hover:border-nordic/20"
                  }`}
                >
                  {item}
                  {item === "Saved Homes" && savedCount > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 text-xs bg-mosque text-white rounded-full">
                      {savedCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions & Profile */}
          <div className="flex items-center space-x-5">
            <button
              aria-label="Search"
              className="p-2 text-nordic/80 hover:text-mosque hover:bg-black/5 rounded-full transition-colors"
            >
              <SearchIcon size={20} />
            </button>

            <button
              aria-label="Notifications"
              className="p-2 text-nordic/80 hover:text-mosque hover:bg-black/5 rounded-full transition-colors relative"
            >
              <BellIcon size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-clear-day"></span>
            </button>

            <div className="flex items-center gap-2 pl-2 border-l border-nordic/10">
              <button
                aria-label="Profile"
                className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-transparent hover:ring-mosque transition-all"
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                  alt="User Profile"
                  className="w-full h-full object-cover"
                />
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-nordic hover:bg-black/5 rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-nordic/10 bg-clear-day px-4 py-3 space-y-2">
          {navItems.map((item) => {
            const isActive = activeTab === item;
            return (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? "text-mosque bg-mosque/10"
                    : "text-nordic hover:bg-black/5"
                }`}
              >
                {item}
                {item === "Saved Homes" && savedCount > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs bg-mosque text-white rounded-full">
                    {savedCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
