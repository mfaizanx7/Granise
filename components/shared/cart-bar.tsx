"use client"

import { ArrowRight, ShoppingBag } from "lucide-react"

export interface CartBarProps {
  itemCount: number
  subtotal: number
  onOpenCart: () => void
}

export function CartBar({ itemCount, subtotal, onOpenCart }: CartBarProps) {
  if (itemCount === 0) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
      <button
        type="button"
        onClick={onOpenCart}
        className="w-full flex items-center justify-between gap-3 rounded-full px-5 py-3.5 shadow-xl font-semibold transition-transform active:scale-[0.98]"
        style={{ backgroundColor: "#FF6B2B", color: "#FFFFFF" }}
      >
        <div className="flex items-center gap-2 text-sm">
          <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold" style={{ backgroundColor: "#FFFFFF", color: "#FF6B2B" }}>
            {itemCount}
          </span>
          <ShoppingBag size={14} />
          <span>View Cart</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-bold">Rs. {subtotal}</span>
          <ArrowRight size={16} />
        </div>
      </button>
    </div>
  )
}
