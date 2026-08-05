"use client"

import { useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import type { Category } from "@/lib/data/types"

export interface CategoryNavigationProps {
  categories: Category[]
  activeCategoryId?: string
  onSelectCategory: (id: string) => void
  className?: string
}

export function CategoryNavigation({
  categories,
  activeCategoryId,
  onSelectCategory,
  className,
}: CategoryNavigationProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const activePillRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (activePillRef.current && containerRef.current) {
      activePillRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      })
    }
  }, [activeCategoryId])

  if (!categories || categories.length === 0) return null

  return (
    <nav
      aria-label="Menu Categories"
      className={cn("sticky top-0 z-30 w-full", className)}
      style={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
    >
      <div
        ref={containerRef}
        role="tablist"
        aria-label="Category tabs"
        className="flex items-center gap-2 overflow-x-auto py-3 px-4 md:px-8 scrollbar-none [ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => {
          const isSelected = category.id === activeCategoryId
          return (
            <button
              key={category.id}
              ref={isSelected ? activePillRef : null}
              id={`tab-${category.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`section-${category.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onSelectCategory(category.id)}
              className={cn(
                "inline-flex shrink-0 items-center justify-center",
                "rounded-full px-5 py-2",
                "text-[13px] font-semibold whitespace-nowrap",
                "transition-colors duration-200 ease-out",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-[#FF6B2B] focus-visible:ring-offset-2"
              )}
              style={
                isSelected
                  ? { backgroundColor: "#FF6B2B", color: "#FFFFFF" }
                  : {
                      backgroundColor: "transparent",
                      color: "rgba(17,24,39,0.65)",
                      border: "1px solid rgba(0,0,0,0.12)",
                    }
              }
            >
              {category.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
