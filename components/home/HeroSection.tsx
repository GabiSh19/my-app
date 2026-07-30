"use client";

import React from "react";
import { SearchIcon, FilterIcon } from "@/components/icons";
import { PropertyCategory } from "@/types/property";

interface HeroSectionProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: PropertyCategory;
  onCategorySelect: (category: PropertyCategory) => void;
  onFilterClick?: () => void;
}

const CATEGORIES: { label: string; value: PropertyCategory }[] = [
  { label: "All", value: "all" },
  { label: "House", value: "house" },
  { label: "Apartment", value: "apartment" },
  { label: "Villa", value: "villa" },
  { label: "Penthouse", value: "penthouse" },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  onFilterClick,
}) => {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        {/* Main Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-nordic leading-tight tracking-tight">
          Find your{" "}
          <span className="relative inline-block">
            <span className="relative z-10 font-medium">sanctuary</span>
            <span className="absolute bottom-1.5 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0 rounded-sm"></span>
          </span>
          .
        </h1>

        {/* Search Bar */}
        <div className="relative group max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-nordic-muted group-focus-within:text-mosque transition-colors">
            <SearchIcon size={22} />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by city, neighborhood, or address..."
            className="block w-full pl-12 pr-28 py-4 rounded-xl border border-nordic/5 bg-white text-nordic shadow-soft placeholder:text-nordic-muted/60 focus:outline-none focus:ring-2 focus:ring-mosque focus:bg-white transition-all text-base md:text-lg"
          />
          <button
            type="button"
            className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-md shadow-mosque/20"
          >
            Search
          </button>
        </div>

        {/* Category Pills & Filters */}
        <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => onCategorySelect(cat.value)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-nordic text-white shadow-lg shadow-nordic/10 transform -translate-y-0.5"
                    : "bg-white border border-nordic/5 text-nordic-muted hover:text-nordic hover:border-mosque/50 hover:bg-mosque/5"
                }`}
              >
                {cat.label}
              </button>
            );
          })}

          <div className="w-px h-6 bg-nordic/10 mx-1 flex-shrink-0"></div>

          <button
            onClick={onFilterClick}
            className="whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-full text-nordic font-medium text-sm hover:bg-black/5 transition-colors cursor-pointer"
          >
            <FilterIcon size={16} /> Filters
          </button>
        </div>
      </div>
    </section>
  );
};
