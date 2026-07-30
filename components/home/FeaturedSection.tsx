"use client";

import React from "react";
import { Property } from "@/types/property";
import { FeaturedCard } from "@/components/home/FeaturedCard";
import { ArrowRightIcon } from "@/components/icons";

interface FeaturedSectionProps {
  properties: Property[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  properties,
  savedIds,
  onToggleSave,
}) => {
  if (properties.length === 0) return null;

  return (
    <section className="mb-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-light text-nordic tracking-tight">
            Featured Collections
          </h2>
          <p className="text-nordic-muted mt-1 text-sm">
            Curated properties for the discerning eye.
          </p>
        </div>
        <button
          type="button"
          className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-mosque hover:opacity-70 transition-opacity"
        >
          View all <ArrowRightIcon size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {properties.map((prop) => (
          <FeaturedCard
            key={prop.id}
            property={prop}
            isSaved={savedIds.includes(prop.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </section>
  );
};
