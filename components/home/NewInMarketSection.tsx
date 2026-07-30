"use client";

import React from "react";
import { Property, ListingType } from "@/types/property";
import { PropertyCard } from "@/components/home/PropertyCard";

interface NewInMarketSectionProps {
  properties: Property[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  listingTypeFilter: ListingType;
  onListingTypeChange: (type: ListingType) => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

export const NewInMarketSection: React.FC<NewInMarketSectionProps> = ({
  properties,
  savedIds,
  onToggleSave,
  listingTypeFilter,
  onListingTypeChange,
  onLoadMore,
  hasMore = true,
}) => {
  return (
    <section className="mb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-light text-nordic tracking-tight">
            New in Market
          </h2>
          <p className="text-nordic-muted mt-1 text-sm">
            Fresh opportunities added this week.
          </p>
        </div>

        {/* Buy / Rent Filter Pills */}
        <div className="flex bg-white p-1 rounded-xl border border-nordic/5 shadow-xs self-start sm:self-auto">
          {(["all", "buy", "rent"] as ListingType[]).map((type) => {
            const isSelected = listingTypeFilter === type;
            return (
              <button
                key={type}
                onClick={() => onListingTypeChange(type)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize ${
                  isSelected
                    ? "bg-nordic text-white shadow-xs"
                    : "text-nordic-muted hover:text-nordic"
                }`}
              >
                {type === "all" ? "All" : type === "buy" ? "Buy" : "Rent"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Property Cards Grid */}
      {properties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              isSaved={savedIds.includes(prop.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-nordic/5 shadow-soft">
          <p className="text-nordic font-medium text-lg mb-1">
            No properties found
          </p>
          <p className="text-nordic-muted text-sm">
            Try adjusting your search terms or filters to find available homes.
          </p>
        </div>
      )}

      {/* Load More Button */}
      {hasMore && properties.length > 0 && (
        <div className="mt-12 text-center">
          <button
            onClick={onLoadMore}
            className="px-8 py-3 bg-white border border-nordic/10 hover:border-mosque hover:text-mosque text-nordic font-medium rounded-xl transition-all hover:shadow-md cursor-pointer"
          >
            Load more properties
          </button>
        </div>
      )}
    </section>
  );
};
