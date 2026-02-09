"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/products";

export default function BlogSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-12 md:py-16 bg-[#f9f7f4]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 md:mb-10">
          <h2
            className="text-xl md:text-2xl lg:text-3xl font-medium"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Latest from Reshmi Pallu&apos;s Blog
          </h2>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 border border-gray-300 rounded-full hover:bg-white transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 border border-gray-300 rounded-full hover:bg-white transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Blog Cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar pb-4"
        >
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={post.href}
              className="group flex-shrink-0 w-[280px] sm:w-[320px] md:w-[350px]"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-4">
                <div
                  className={`w-full h-full bg-gradient-to-br ${post.color} transition-transform duration-500 group-hover:scale-105`}
                >
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <span className="text-white/80 text-sm text-center font-medium">
                      Blog Image
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Title */}
              <h3 className="font-medium text-gray-900 line-clamp-2 mb-2 group-hover:text-gray-600 transition-colors">
                {post.title}
              </h3>

              {/* Read More */}
              <span className="inline-flex items-center gap-1 text-sm text-gray-600 group-hover:text-black transition-colors">
                Read more
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        {/* Discover All Link */}
        <div className="text-center mt-8 md:mt-10">
          <Link
            href="#"
            className="inline-block text-sm font-medium text-gray-900 border-b-2 border-gray-900 pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors"
          >
            Discover all our stories
          </Link>
        </div>
      </div>
    </section>
  );
}
