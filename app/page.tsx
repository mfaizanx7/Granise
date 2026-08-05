"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { CategoryNavigation } from "@/components/layout/category-navigation"
import { ProductCard } from "@/components/shared/product-card"
import { ProductModal } from "@/components/shared/product-modal"
import { CartDrawer, type CartItem } from "@/components/shared/cart-drawer"
import { CartBar } from "@/components/shared/cart-bar"
import categories from "@/lib/data/categories"
import products from "@/lib/data/products"
import type { Product, SizeVariant } from "@/lib/data/types"
import { Navbar } from "@/components/layout/navbar"
import { ExploreMenu } from "@/components/shared/explore-menu"

export default function Home() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(categories[0]?.id || "")
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160
      for (let i = categories.length - 1; i >= 0; i--) {
        const el = document.getElementById(`section-${categories[i].id}`)
        if (el && el.offsetTop <= scrollPosition) {
          setActiveCategoryId(categories[i].id)
          break
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  function handleSelectCategory(categoryId: string) {
    setActiveCategoryId(categoryId)
    const element = document.getElementById(`section-${categoryId}`)
    if (element) {
      window.scrollTo({ top: element.offsetTop - 110, behavior: "smooth" })
    }
  }

  function handleAddToCart(product: Product, variant?: SizeVariant) {
    const cartItemId = variant ? `${product.id}-${variant.id}` : product.id
    const itemPrice =
      product.type === "simple" ? product.price ?? 0
      : product.type === "sized" ? variant?.price ?? 0
      : product.type === "deal" ? product.dealPrice ?? 0
      : 0

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === cartItemId)
      if (existing) return prev.map((item) => item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item)
      return [...prev, { id: cartItemId, product, variant, quantity: 1, price: itemPrice }]
    })
  }

  function handleUpdateQuantity(cartItemId: string, newQty: number) {
    if (newQty <= 0) { setCartItems((prev) => prev.filter((item) => item.id !== cartItemId)); return }
    setCartItems((prev) => prev.map((item) => item.id === cartItemId ? { ...item, quantity: newQty } : item))
  }

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0)
  const totalCartSubtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFFFF", color: "#111827" }}>

      {/* ── Navbar ─────────────────────────────────────────────────────── */}
      <Navbar cartItems={cartItems} onOpenCart={() => setIsCartOpen(true)} />

      {/* ── Explore Menu Section ───────────────────────────────────────── */}
      <ExploreMenu categories={categories} />

      {/* ── Main Menu ──────────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-12">
        {categories.map((category) => {
          const categoryProducts = products.filter((p) => p.category === category.id && p.available)
          if (categoryProducts.length === 0) return null
          return (
            <section key={category.id} id={`section-${category.id}`} className="scroll-mt-32 space-y-6">
              <div className="flex items-center gap-3 pb-3" style={{ borderBottom: "2px solid rgba(0,0,0,0.07)" }}>
                <h2 className="font-display text-xl font-bold tracking-tight" style={{ color: "#111827" }}>
                  {category.label}
                </h2>
                <span className="text-xs font-mono" style={{ color: "rgba(17,24,39,0.40)" }}>
                  ({categoryProducts.length})
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={(e) => { if (!(e.target as HTMLElement).closest("button")) setSelectedProductForModal(product) }}
                    className="cursor-pointer"
                  >
                    <ProductCard product={product} onAddToCart={handleAddToCart} />
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </main>

      <ProductModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
        onAddToCart={handleAddToCart}
      />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={(id) => setCartItems((prev) => prev.filter((item) => item.id !== id))}
        onClearCart={() => setCartItems([])}
      />
      <CartBar itemCount={totalCartCount} subtotal={totalCartSubtotal} onOpenCart={() => setIsCartOpen(true)} />
    </div>
  )
}
