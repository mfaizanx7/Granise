"use client"

import Image from "next/image"
import { useState } from "react"
import { ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Product, SizeVariant, DealItem } from "@/lib/data/types"

export interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product, selectedVariant?: SizeVariant) => void
  className?: string
}

export function ProductCard({ product, onAddToCart, className }: ProductCardProps) {
  const initialVariant =
    product.variants?.find((v) => v.id === product.defaultVariant) ??
    product.variants?.[0]

  const [selectedVariant, setSelectedVariant] = useState<SizeVariant | undefined>(
    initialVariant
  )

  if (!product.available) return null

  const displayPrice: number | undefined =
    product.type === "simple"
      ? product.price
      : product.type === "sized"
        ? selectedVariant?.price
        : product.type === "deal"
          ? product.dealPrice
          : undefined

  const hasPrice = displayPrice !== undefined

  function handleAddToCart() {
    onAddToCart(
      product,
      product.type === "sized" ? selectedVariant : undefined
    )
  }

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden",
        "rounded-[16px] border border-[rgba(0,0,0,0.08)]",
        "bg-[#FFFFFF] shadow-sm",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-[2px]",
        "hover:border-[rgba(0,0,0,0.15)]",
        "hover:shadow-md",
        className
      )}
    >
      {/* ── Image ────────────────────────────────────────────────────────── */}
      <CardImage image={product.image} name={product.name} />

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col gap-3 p-5">

        {/* Name */}
        <h3
          className="font-display font-bold leading-[1.15] tracking-tight"
          style={{ fontSize: "17px", color: "#111827" }}
        >
          {product.name}
        </h3>

        {/* Optional description */}
        {product.description && (
          <p
            className="text-[13px] leading-[1.6]"
            style={{ color: "rgba(17,24,39,0.60)" }}
          >
            {product.description}
          </p>
        )}

        {/* Deal items */}
        {product.type === "deal" &&
          product.dealItems != null &&
          product.dealItems.length > 0 && (
            <CardDealItems items={product.dealItems} />
          )}

        {/* Size selector */}
        {product.type === "sized" &&
          product.variants != null &&
          product.variants.length > 0 && (
            <CardSizeSelector
              variants={product.variants}
              selectedId={selectedVariant?.id}
              onChange={setSelectedVariant}
            />
          )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* ── Footer: price + button ────────────────────────────────────── */}
        <CardFooter
          hasPrice={hasPrice}
          price={displayPrice}
          productName={product.name}
          onAddToCart={handleAddToCart}
        />
      </div>
    </article>
  )
}

function CardImage({ image, name }: CardImageProps) {
  return (
    <div
      className="relative w-full shrink-0 overflow-hidden rounded-t-[16px]"
      style={{ aspectRatio: "1 / 1", backgroundColor: "#F9FAFB" }}
    >
      {image ? (
        <Image
          src={image}
          alt={name}
          fill
          className={cn(
            "object-cover object-center",
            "transition-transform duration-500 ease-out",
            "group-hover:scale-[1.05]"
          )}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ) : (
        <div
          className="h-full w-full"
          style={{
            background: "linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)",
          }}
          aria-hidden="true"
        />
      )}
    </div>
  )
}

interface CardImageProps {
  image?: string
  name: string
}

interface CardDealItemsProps {
  items: DealItem[]
}

function CardDealItems({ items }: CardDealItemsProps) {
  return (
    <ul
      className="flex flex-col gap-[7px] border-t pt-3"
      style={{ borderColor: "rgba(0,0,0,0.06)" }}
      aria-label="Included in this deal"
    >
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-center gap-2 text-[12.5px]"
          style={{ color: "rgba(17,24,39,0.70)" }}
        >
          <span
            className={cn(
              "inline-flex h-[18px] min-w-[18px] shrink-0",
              "items-center justify-center rounded-full",
              "text-[10px] font-bold leading-none px-1"
            )}
            style={{
              backgroundColor: "rgba(255,107,43,0.12)",
              color: "#FF6B2B",
            }}
          >
            {item.quantity}
          </span>
          <span>{item.name}</span>
        </li>
      ))}
    </ul>
  )
}

interface CardSizeSelectorProps {
  variants: SizeVariant[]
  selectedId?: string
  onChange: (variant: SizeVariant) => void
}

function CardSizeSelector({ variants, selectedId, onChange }: CardSizeSelectorProps) {
  return (
    <div
      className="flex flex-wrap gap-[6px]"
      role="group"
      aria-label="Select size"
    >
      {variants.map((variant) => {
        const isSelected = variant.id === selectedId
        return (
          <button
            key={variant.id}
            type="button"
            onClick={() => onChange(variant)}
            aria-pressed={isSelected}
            className={cn(
              "rounded-[8px] px-3 py-1.5",
              "text-[12px] font-medium",
              "transition-all duration-150 ease-out",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-[#FF6B2B] focus-visible:ring-offset-1",
              isSelected
                ? "bg-[#FF6B2B] text-[#FFFFFF] shadow-sm"
                : [
                    "border text-[rgba(17,24,39,0.70)]",
                    "border-[rgba(0,0,0,0.12)]",
                    "bg-[#F9FAFB]",
                    "hover:border-[rgba(0,0,0,0.25)]",
                    "hover:text-[#111827]",
                  ]
            )}
          >
            {variant.label}
          </button>
        )
      })}
    </div>
  )
}

interface CardFooterProps {
  hasPrice: boolean
  price?: number
  productName: string
  onAddToCart: () => void
}

function CardFooter({ hasPrice, price, productName, onAddToCart }: CardFooterProps) {
  if (!hasPrice) return null

  return (
    <div
      className="flex items-center justify-between gap-4 border-t pt-4"
      style={{ borderColor: "rgba(0,0,0,0.06)" }}
    >
      {/* Price */}
      <span
        className="font-semibold tabular-nums"
        style={{ fontSize: "17px", color: "#FF6B2B" }}
      >
        Rs.&nbsp;{price}
      </span>

      {/* Add to Cart */}
      <button
        type="button"
        onClick={onAddToCart}
        aria-label={`Add ${productName} to cart`}
        className={cn(
          "inline-flex shrink-0 items-center gap-[6px]",
          "rounded-full px-4 py-[9px]",
          "bg-[#FF6B2B] text-[#FFFFFF]",
          "text-[12.5px] font-semibold leading-none",
          "transition-all duration-200 ease-out",
          "hover:bg-[#FF8547] hover:shadow-md",
          "active:scale-[0.97]",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-[#FF6B2B] focus-visible:ring-offset-2"
        )}
      >
        <ShoppingCart
          size={13}
          strokeWidth={2.5}
          aria-hidden="true"
          className="shrink-0"
        />
        Add to Cart
      </button>
    </div>
  )
}
