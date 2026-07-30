"use client";

import React from "react";
import { Property } from "@/types/property";
import { HeartIcon, BedIcon, BathIcon, SquareFootIcon } from "@/components/icons";

interface PropertyCardProps {
  property: Property;
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isSaved = false,
  onToggleSave,
}) => {
  const isRent = property.listingType === "rent";

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group cursor-pointer h-full flex flex-col">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Save button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onToggleSave) onToggleSave(property.id);
          }}
          aria-label={isSaved ? "Remove from saved" : "Save property"}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
            isSaved
              ? "bg-mosque text-white shadow-md scale-105"
              : "bg-white/90 text-nordic hover:bg-mosque hover:text-white"
          }`}
        >
          <HeartIcon size={16} filled={isSaved} />
        </button>

        {/* Listing Type Badge */}
        {property.badge && (
          <div
            className={`absolute bottom-3 left-3 text-white text-[10px] font-bold px-2 py-1 rounded tracking-wider uppercase ${
              isRent ? "bg-mosque/90" : "bg-nordic/90"
            }`}
          >
            {property.badge}
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-baseline mb-1">
          <h3 className="font-bold text-lg text-nordic">
            {property.price}
            {property.pricePeriod && (
              <span className="text-xs font-normal text-nordic-muted ml-0.5">
                {property.pricePeriod}
              </span>
            )}
          </h3>
        </div>

        <h4 className="text-nordic font-medium truncate mb-1 text-sm group-hover:text-mosque transition-colors">
          {property.title}
        </h4>

        <p className="text-nordic-muted text-xs mb-4 truncate">
          {property.address || property.location}
        </p>

        {/* Footer specs */}
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <BedIcon size={14} className="text-mosque/80" />
            <span>{property.beds}</span>
          </div>
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <BathIcon size={14} className="text-mosque/80" />
            <span>{property.baths}</span>
          </div>
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <SquareFootIcon size={14} className="text-mosque/80" />
            <span>{property.sqm}m²</span>
          </div>
        </div>
      </div>
    </article>
  );
};
