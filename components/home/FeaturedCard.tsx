"use client";

import React from "react";
import { Property } from "@/types/property";
import { HeartIcon, LocationIcon, BedIcon, BathIcon, SquareFootIcon } from "@/components/icons";

interface FeaturedCardProps {
  property: Property;
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
}

export const FeaturedCard: React.FC<FeaturedCardProps> = ({
  property,
  isSaved = false,
  onToggleSave,
}) => {
  return (
    <article className="group relative rounded-xl overflow-hidden shadow-soft bg-white cursor-pointer transition-all duration-300 hover:shadow-xl">
      {/* Image container */}
      <div className="aspect-[4/3] w-full overflow-hidden relative">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Badge */}
        {property.badge && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic shadow-sm">
            {property.badge}
          </div>
        )}

        {/* Favorite button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onToggleSave) onToggleSave(property.id);
          }}
          aria-label={isSaved ? "Remove from saved" : "Save property"}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all ${
            isSaved
              ? "bg-mosque text-white shadow-md scale-105"
              : "bg-white/90 text-nordic hover:bg-mosque hover:text-white"
          }`}
        >
          <HeartIcon size={20} filled={isSaved} />
        </button>

        {/* Gradient shadow */}
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent pointer-events-none opacity-60"></div>
      </div>

      {/* Card Content */}
      <div className="p-6 relative">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-medium text-nordic group-hover:text-mosque transition-colors">
              {property.title}
            </h3>
            <p className="text-nordic-muted text-sm flex items-center gap-1.5 mt-1">
              <LocationIcon size={16} className="text-nordic-muted" />
              {property.location}
            </p>
          </div>
          <span className="text-xl font-semibold text-mosque whitespace-nowrap ml-2">
            {property.price}
          </span>
        </div>

        {/* Specs footer */}
        <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic/5">
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <BedIcon size={18} /> {property.beds} Beds
          </div>
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <BathIcon size={18} /> {property.baths} Baths
          </div>
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <SquareFootIcon size={18} /> {property.sqm.toLocaleString()} m²
          </div>
        </div>
      </div>
    </article>
  );
};
