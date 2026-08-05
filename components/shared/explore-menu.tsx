"use client"

import { useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Category } from "@/lib/data/types"

interface ExploreMenuProps {
  categories: Category[]
  onSelectCategory?: (id: string) => void
}

const CATEGORY_IMAGES: Record<string, string> = {
  "chicken-burger": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
  "beef-burger": "https://images.unsplash.com/photo-1586816001966-79b736744398?w=800&q=80",
  wraps: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=80",
  sides: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800&q=80",
  "2-person-deals": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
  "3-person-deals": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
  "4-person-deals": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
  "family-feast": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
}

export function ExploreMenu({ categories, onSelectCategory }: ExploreMenuProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return
    const offset = direction === "left" ? -260 : 260
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" })
  }

  function handleCategoryClick(categoryId: string) {
    if (onSelectCategory) {
      onSelectCategory(categoryId)
    } else {
      const el = document.getElementById(`section-${categoryId}`)
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2
          className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight"
          style={{ fontFamily: "var(--font-display), 'Outfit', sans-serif" }}
        >
          Explore Menu
        </h2>
        <button
          type="button"
          onClick={() => {
            const firstCategory = categories[0]?.id
            if (firstCategory) handleCategoryClick(firstCategory)
          }}
          className="text-xs font-bold uppercase tracking-wider transition-colors hover:underline"
          style={{ color: "#E8191A" }}
        >
          VIEW ALL
        </button>
      </div>

      {/* Carousel Container */}
      <div className="relative group">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Scroll left"
          className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md border border-gray-200 text-gray-700 transition-all hover:bg-red-50 hover:text-[#E8191A] hover:border-red-200 active:scale-95"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Scrollable Items */}
        <div
          ref={scrollRef}
          className="flex items-center gap-4 overflow-x-auto py-2 px-1 scrollbar-none [ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-smooth"
        >
          {categories.map((category) => {
            const imgUrl = CATEGORY_IMAGES[category.id] || CATEGORY_IMAGES["2-person-deals"]
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryClick(category.id)}
                className="relative flex-shrink-0 w-36 sm:w-44 h-40 sm:h-48 rounded-2xl overflow-hidden border-2 border-transparent transition-all duration-300 hover:border-[#E8191A] hover:shadow-lg hover:-translate-y-1 group/card"
              >
                {/* Background Image */}
                <Image
                  src={imgUrl}
                  alt={category.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover/card:scale-110"
                  sizes="(max-width: 640px) 144px, 176px"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 transition-opacity duration-300 group-hover/card:opacity-90" />

                {/* Category Label */}
                <span
                  className="absolute bottom-4 left-0 right-0 text-sm sm:text-base font-extrabold uppercase text-center tracking-wider px-2"
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "var(--font-display), 'Outfit', sans-serif",
                    textShadow: "0 2px 4px rgba(0,0,0,0.6)"
                  }}
                >
                  {category.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Scroll right"
          className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md border border-gray-200 text-gray-700 transition-all hover:bg-red-50 hover:text-[#E8191A] hover:border-red-200 active:scale-95"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  )
}
