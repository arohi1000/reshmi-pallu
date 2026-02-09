"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { announcementOffers } from "@/data/navigation";

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcementOffers.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goToPrev = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + announcementOffers.length) % announcementOffers.length
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % announcementOffers.length);
  };

  const currentOffer = announcementOffers[currentIndex];

  return (
    <div className="bg-black text-white py-2 relative">
      <div className="container mx-auto px-4 flex items-center justify-center">
        <button
          onClick={goToPrev}
          className="absolute left-4 p-1 hover:bg-white/10 rounded transition-colors"
          aria-label="Previous offer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="text-xs md:text-sm text-center overflow-hidden">
          <div
            key={currentIndex}
            className="animate-fade-in"
          >
            <span>{currentOffer.text} </span>
            <span className="font-bold">{currentOffer.code}</span>
            {currentOffer.suffix && <span> {currentOffer.suffix}</span>}
          </div>
        </div>

        <button
          onClick={goToNext}
          className="absolute right-4 p-1 hover:bg-white/10 rounded transition-colors"
          aria-label="Next offer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
