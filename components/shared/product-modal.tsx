"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X, ShoppingCart, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Product, SizeVariant } from "@/lib/data/types"

export interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onAddToCart: (product: Product, selectedVariant?: SizeVariant) => void
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const initialVariant =
    product?.variants?.find((v) => v.id === product.defaultVariant) ??
    product?.variants?.[0]

  const [selectedVariant, setSelectedVariant] = useState<SizeVariant | undefined>(initialVariant)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (product) {
      const variant = product.variants?.find((v) => v.id === product.defaultVariant) ?? product.variants?.[0]
      setSelectedVariant(variant)
      setAdded(false)
    }
  }, [product])

  if (!product || !product.available) return null

  const displayPrice =
    product.type === "simple" ? product.price
    : product.type === "sized" ? selectedVariant?.price
    : product.type === "deal" ? product.dealPrice
    : undefined

  function handleAdd() {
    if (!product) return
    onAddToCart(product, product.type === "sized" ? selectedVariant : undefined)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="fixed inset-0 backdrop-blur-sm" style={{ backgroundColor: "rgba(0,0,0,0.35)" }} onClick={onClose} />
      <div className="relative w-full max-w-lg overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 rounded-[20px] shadow-2xl" style={{ backgroundColor: "#FFFFFF", border: "1px solid rgba(0,0,0,0.10)" }}>
        <button type="button" onClick={onClose} aria-label="Close dialog" className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-gray-100" style={{ color: "rgba(17,24,39,0.5)" }}>
          <X size={16} />
        </button>

        {/* Image Header */}
        <div className="relative h-56 w-full" style={{ backgroundColor: "#F3F4F6" }}>
          {product.image ? (
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          ) : (
            <div className="h-full w-full" style={{ background: "linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)" }} />
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col gap-4 p-6">
          <div>
            <h2 id="modal-title" className="font-display text-xl font-bold" style={{ color: "#111827" }}>{product.name}</h2>
            {product.description && <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "rgba(17,24,39,0.6)" }}>{product.description}</p>}
          </div>

          {product.type === "sized" && product.variants && (
            <div className="flex flex-col gap-2 pt-4" style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}>
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(17,24,39,0.4)" }}>Select Size</span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button key={v.id} type="button" onClick={() => setSelectedVariant(v)} className="rounded-lg px-4 py-2 text-xs font-medium transition-all" style={v.id === selectedVariant?.id ? { backgroundColor: "#FF6B2B", color: "#FFFFFF", fontWeight: 600 } : { border: "1px solid rgba(0,0,0,0.12)", color: "rgba(17,24,39,0.7)", backgroundColor: "#F9FAFB" }}>
                    {v.label} (Rs. {v.price})
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.type === "deal" && product.dealItems && (
            <div className="flex flex-col gap-2 pt-4" style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}>
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(17,24,39,0.4)" }}>Included Items</span>
              <ul className="flex flex-col gap-1.5">
                {product.dealItems.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm" style={{ color: "rgba(17,24,39,0.7)" }}>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold" style={{ backgroundColor: "rgba(255,107,43,0.12)", color: "#FF6B2B" }}>{item.quantity}</span>
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-center justify-between gap-4 pt-4 mt-2" style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}>
            <div>
              <span className="text-xs block" style={{ color: "rgba(17,24,39,0.4)" }}>Total Price</span>
              <span className="font-semibold text-lg tabular-nums" style={{ color: "#FF6B2B" }}>Rs. {displayPrice}</span>
            </div>
            <button type="button" onClick={handleAdd} className={cn("inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold transition-all")} style={added ? { backgroundColor: "#16a34a", color: "#FFFFFF" } : { backgroundColor: "#FF6B2B", color: "#FFFFFF" }}>
              {added ? <><Check size={14} /> Added!</> : <><ShoppingCart size={14} /> Add to Cart</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
