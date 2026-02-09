"use client";

import Link from "next/link";
import { categories } from "@/data/products";

export default function CategoryGrid() {
  return (
    <section className="py-12 md:py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2
          className="text-2xl md:text-3xl lg:text-4xl text-center mb-8 md:mb-12"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Explore and elevate your style!
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={category.href}
              className={`group relative overflow-hidden rounded-lg ${
                index === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div
                className={`bg-gradient-to-br ${category.color} ${
                  index === 0 ? "h-[300px] md:h-[400px] lg:h-full" : "h-[200px] md:h-[250px]"
                } transition-transform duration-500 group-hover:scale-105`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <h3
                      className={`text-white font-bold ${
                        index === 0
                          ? "text-3xl md:text-4xl lg:text-5xl"
                          : "text-xl md:text-2xl lg:text-3xl"
                      }`}
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {category.name}
                    </h3>
                    <span className="inline-block mt-4 text-white/90 text-sm md:text-base border-b border-white/50 pb-1 group-hover:border-white transition-colors">
                      Shop Now
                    </span>
                  </div>
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
