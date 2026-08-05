"use client"

import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react"
import type { Product, SizeVariant } from "@/lib/data/types"

export interface CartItem {
  id: string
  product: Product
  variant?: SizeVariant
  quantity: number
  price: number
}

export interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (cartItemId: string, newQty: number) => void
  onRemoveItem: (cartItemId: string) => void
  onClearCart: () => void
}

export function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem, onClearCart }: CartDrawerProps) {
  if (!isOpen) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      <div className="fixed inset-0 backdrop-blur-sm" style={{ backgroundColor: "rgba(0,0,0,0.3)" }} onClick={onClose} />
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md flex flex-col justify-between" style={{ backgroundColor: "#FFFFFF", borderLeft: "1px solid rgba(0,0,0,0.08)", boxShadow: "-8px 0 32px rgba(0,0,0,0.10)" }}>
          {/* Header */}
          <div className="flex items-center justify-between p-6" style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} style={{ color: "#FF6B2B" }} />
              <h2 className="font-display text-lg font-bold" style={{ color: "#111827" }}>Your Cart</h2>
              <span className="rounded-full px-2 py-0.5 text-xs font-bold" style={{ backgroundColor: "rgba(255,107,43,0.10)", color: "#FF6B2B" }}>
                {totalItemsCount}
              </span>
            </div>
            <button type="button" onClick={onClose} className="rounded-full p-1 transition-colors hover:bg-gray-100" style={{ color: "rgba(17,24,39,0.5)" }}>
              <X size={18} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center" style={{ color: "rgba(17,24,39,0.40)" }}>
                <ShoppingBag size={40} strokeWidth={1.5} className="mb-3 opacity-30" />
                <p className="text-sm font-medium">Your cart is empty</p>
                <p className="text-xs mt-1">Select items from the menu to start your order.</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 p-3 rounded-xl" style={{ backgroundColor: "#F9FAFB", border: "1px solid rgba(0,0,0,0.06)" }}>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-semibold text-sm truncate" style={{ color: "#111827" }}>{item.product.name}</h4>
                    {item.variant && <span className="text-xs block" style={{ color: "rgba(17,24,39,0.5)" }}>Size: {item.variant.label}</span>}
                    <span className="text-xs font-semibold mt-1 block" style={{ color: "#FF6B2B" }}>Rs. {item.price * item.quantity}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 rounded-lg p-1" style={{ border: "1px solid rgba(0,0,0,0.12)", backgroundColor: "#FFFFFF" }}>
                      <button type="button" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1" style={{ color: "rgba(17,24,39,0.7)" }}><Minus size={12} /></button>
                      <span className="text-xs font-semibold px-1.5 min-w-[16px] text-center" style={{ color: "#111827" }}>{item.quantity}</span>
                      <button type="button" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1" style={{ color: "rgba(17,24,39,0.7)" }}><Plus size={12} /></button>
                    </div>
                    <button type="button" onClick={() => onRemoveItem(item.id)} className="p-1.5 transition-colors" style={{ color: "rgba(220,38,38,0.7)" }}><Trash2 size={14} /></button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 space-y-4" style={{ borderTop: "1px solid rgba(0,0,0,0.08)", backgroundColor: "#F9FAFB" }}>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: "rgba(17,24,39,0.6)" }}>Subtotal</span>
                <span className="font-semibold text-lg" style={{ color: "#FF6B2B" }}>Rs. {subtotal}</span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={onClearCart} className="flex-1 py-2.5 px-3 rounded-full text-xs font-medium transition-colors" style={{ border: "1px solid rgba(0,0,0,0.12)", color: "rgba(17,24,39,0.7)", backgroundColor: "#FFFFFF" }}>
                  Clear Cart
                </button>
                <button type="button" className="flex-2 py-2.5 px-6 rounded-full text-xs font-semibold transition-all" style={{ backgroundColor: "#FF6B2B", color: "#FFFFFF" }}>
                  Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
