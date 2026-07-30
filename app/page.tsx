"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { NewInMarketSection } from "@/components/home/NewInMarketSection";
import { FEATURED_PROPERTIES, NEW_PROPERTIES } from "@/data/mockProperties";
import { PropertyCategory, ListingType } from "@/types/property";

export default function HomeScreen() {
  const [navTab, setNavTab] = useState<string>("Buy");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<PropertyCategory>("all");
  const [listingTypeFilter, setListingTypeFilter] = useState<ListingType>("all");
  const [savedIds, setSavedIds] = useState<string[]>(["feat-1"]);

  // Toggle save/favorite
  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Sync nav tab clicks with filters
  const handleNavTabChange = (tab: string) => {
    setNavTab(tab);
    if (tab === "Buy") {
      setListingTypeFilter("buy");
    } else if (tab === "Rent") {
      setListingTypeFilter("rent");
    } else if (tab === "Saved Homes") {
      // Keep saved view active
    } else {
      setListingTypeFilter("all");
    }
  };

  // Filter logic
  const filteredFeatured = useMemo(() => {
    if (navTab === "Saved Homes") {
      return FEATURED_PROPERTIES.filter((p) => savedIds.includes(p.id));
    }
    return FEATURED_PROPERTIES.filter((prop) => {
      const matchesSearch =
        searchTerm === "" ||
        prop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prop.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        categoryFilter === "all" || prop.category === categoryFilter;
      const matchesListingType =
        listingTypeFilter === "all" || prop.listingType === listingTypeFilter;

      return matchesSearch && matchesCategory && matchesListingType;
    });
  }, [searchTerm, categoryFilter, listingTypeFilter, navTab, savedIds]);

  const filteredNew = useMemo(() => {
    if (navTab === "Saved Homes") {
      return NEW_PROPERTIES.filter((p) => savedIds.includes(p.id));
    }
    return NEW_PROPERTIES.filter((prop) => {
      const matchesSearch =
        searchTerm === "" ||
        prop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prop.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (prop.address && prop.address.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory =
        categoryFilter === "all" || prop.category === categoryFilter;
      const matchesListingType =
        listingTypeFilter === "all" || prop.listingType === listingTypeFilter;

      return matchesSearch && matchesCategory && matchesListingType;
    });
  }, [searchTerm, categoryFilter, listingTypeFilter, navTab, savedIds]);

  return (
    <div className="min-h-screen bg-clear-day flex flex-col selection:bg-mosque selection:text-white">
      {/* Header Navigation */}
      <Navbar
        activeTab={navTab}
        onTabChange={handleNavTabChange}
        savedCount={savedIds.length}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex-grow w-full">
        {/* Banner Title & Search Bar */}
        <HeroSection
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={categoryFilter}
          onCategorySelect={setCategoryFilter}
          onFilterClick={() => {
            // Toggle filters
            setCategoryFilter("all");
            setListingTypeFilter("all");
            setSearchTerm("");
          }}
        />

        {/* Saved Homes Header message if active */}
        {navTab === "Saved Homes" && (
          <div className="mb-8 p-4 rounded-xl bg-hint-green/40 border border-mosque/20 flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-nordic">Your Saved Homes</h3>
              <p className="text-xs text-nordic-muted">
                Showing {savedIds.length} saved property {savedIds.length === 1 ? "listing" : "listings"}.
              </p>
            </div>
            <button
              onClick={() => handleNavTabChange("Buy")}
              className="text-xs font-semibold text-mosque hover:underline"
            >
              Browse all properties →
            </button>
          </div>
        )}

        {/* Featured Section */}
        {navTab !== "Saved Homes" && (
          <FeaturedSection
            properties={filteredFeatured}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
          />
        )}

        {/* New in Market Section */}
        <NewInMarketSection
          properties={filteredNew}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          listingTypeFilter={listingTypeFilter}
          onListingTypeChange={setListingTypeFilter}
          hasMore={filteredNew.length >= 4}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-nordic/10 bg-clear-day py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-nordic-muted">
          <p>© {new Date().getFullYear()} LuxeEstate. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-mosque transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-mosque transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-mosque transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
