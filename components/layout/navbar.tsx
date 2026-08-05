"use client"

import { useState, useRef, useEffect } from "react"
import { ShoppingBag, Bike, Store, Search, MapPin, ChevronDown } from "lucide-react"
import type { CartItem } from "@/components/shared/cart-drawer"
import { HamburgerMenu } from "@/components/layout/hamburger-menu"

type OrderMode = "delivery" | "pickup"

const BRANCHES = [
  {
    id: "bhara-kahu",
    name: "Bhara Kahu Branch",
    address: "Shop # 01, Lower Ground Floor, Islamabad Mall, Opposite Col. Amanullah Road, Main Murree Road",
    short: "Bhara Kahu",
  },
  {
    id: "bahria-enclave",
    name: "Bahria Enclave Branch",
    address: "Shop 2, Plaza 14 & 15, Sector A",
    short: "Bahria Enclave",
  },
]

interface NavbarProps {
  cartItems: CartItem[]
  onOpenCart: () => void
}

export function Navbar({ cartItems, onOpenCart }: NavbarProps) {
  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0)
  const [mode, setMode] = useState<OrderMode>("delivery")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBranch, setSelectedBranch] = useState<typeof BRANCHES[0] | null>(null)
  const [branchOpen, setBranchOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setBranchOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[68px] gap-4 lg:gap-6">

        {/* ── Left Group: Hamburger + Brand Logo ──────────────────────────── */}
        <div className="flex items-center gap-4 sm:gap-5 flex-shrink-0">
          <HamburgerMenu />
          
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0 overflow-hidden rounded-xl" style={{ width: 44, height: 44 }}>
              <img
                src="/images/logo.jpg"
                alt="Gracio"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
              />
            </div>
            <div className="flex flex-col leading-none gap-[2px]">
              <span style={{ fontSize: "19px", fontWeight: 900, color: "#111827", letterSpacing: "0.26em", textTransform: "uppercase", fontFamily: "var(--font-display), 'Outfit', sans-serif", lineHeight: 1 }}>
                GRACIO
              </span>
              <span style={{ fontFamily: "var(--font-dancing), cursive", fontSize: "11.5px", color: "#E8191A", fontWeight: 700, lineHeight: 1, letterSpacing: "0.02em" }}>
                Burger Specialist
              </span>
            </div>
          </div>
        </div>

        {/* ── Middle Group: Order Mode & Search Bar ─────────────────────── */}
        <div className="hidden md:flex items-center gap-3 lg:gap-4 flex-1 justify-center max-w-xl">
          {/* Delivery / Pickup Toggle */}
          <div
            className="flex items-center flex-shrink-0 overflow-hidden rounded-sm"
            style={{ border: "1.5px solid #E8191A", backgroundColor: "#FFFFFF" }}
            role="group"
            aria-label="Order type"
          >
            <button
              type="button"
              onClick={() => setMode("delivery")}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold transition-all duration-200"
              style={mode === "delivery" ? { backgroundColor: "#E8191A", color: "#FFFFFF" } : { backgroundColor: "#FFFFFF", color: "#111827" }}
              aria-pressed={mode === "delivery"}
            >
              <Bike size={13} /><span>Delivery</span>
            </button>
            <div style={{ width: "1.5px", alignSelf: "stretch", backgroundColor: "#E8191A", opacity: 0.4 }} />
            <button
              type="button"
              onClick={() => setMode("pickup")}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold transition-all duration-200"
              style={mode === "pickup" ? { backgroundColor: "#E8191A", color: "#FFFFFF" } : { backgroundColor: "#FFFFFF", color: "#111827" }}
              aria-pressed={mode === "pickup"}
            >
              <Store size={13} /><span>Pickup</span>
            </button>
          </div>

          {/* Search Bar */}
          <div
            className="flex items-center gap-2 flex-1 max-w-[220px] rounded-sm px-3.5 py-1.5"
            style={{ backgroundColor: "#F3F4F6", border: "1px solid rgba(0,0,0,0.08)" }}
          >
            <Search size={14} style={{ color: "rgba(17,24,39,0.35)", flexShrink: 0 }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find in Gracio"
              className="w-full bg-transparent outline-none text-xs"
              style={{ color: "#111827", fontFamily: "var(--font-sans), sans-serif" }}
              aria-label="Search menu items"
            />
          </div>
        </div>

        {/* ── Right Group: Branch Selector & Cart ───────────────────────── */}
        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          {/* Branch Selector */}
          <div ref={dropdownRef} className="relative flex-shrink-0">
            <button
              type="button"
              onClick={() => setBranchOpen((v) => !v)}
              className="flex items-center gap-2 px-3 py-2 rounded-sm text-xs font-semibold transition-all duration-200"
              style={{
                border: selectedBranch ? "1.5px solid #E8191A" : "1px solid rgba(0,0,0,0.14)",
                backgroundColor: selectedBranch ? "#FEF2F2" : "#F9FAFB",
                color: selectedBranch ? "#E8191A" : "rgba(17,24,39,0.5)",
                maxWidth: "180px",
              }}
              aria-expanded={branchOpen}
              aria-haspopup="listbox"
            >
              <MapPin size={13} style={{ color: selectedBranch ? "#E8191A" : "rgba(17,24,39,0.35)", flexShrink: 0 }} />
              <span className="truncate font-semibold">
                {selectedBranch ? selectedBranch.short : "Select Branch"}
              </span>
              <ChevronDown
                size={13}
                style={{
                  color: selectedBranch ? "#E8191A" : "rgba(17,24,39,0.35)",
                  flexShrink: 0,
                  transform: branchOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 200ms",
                }}
              />
            </button>

            {/* Dropdown */}
            {branchOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-72 rounded-sm overflow-hidden z-50"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid rgba(0,0,0,0.10)",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
                }}
                role="listbox"
                aria-label="Select branch"
              >
                {BRANCHES.map((branch) => {
                  const isActive = branch.id === selectedBranch?.id
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => { setSelectedBranch(branch); setBranchOpen(false) }}
                      className="w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors"
                      style={{
                        backgroundColor: isActive ? "#FEF2F2" : "#FFFFFF",
                        borderBottom: "1px solid rgba(0,0,0,0.05)",
                      }}
                      onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = "#F9FAFB" }}
                      onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = "#FFFFFF" }}
                    >
                      <MapPin size={14} style={{ color: "#E8191A", marginTop: "2px", flexShrink: 0 }} />
                      <div>
                        <p className="text-xs font-bold" style={{ color: isActive ? "#E8191A" : "#111827" }}>
                          {branch.name}
                        </p>
                        <p className="text-[11px] mt-0.5 leading-snug" style={{ color: "rgba(17,24,39,0.5)" }}>
                          {branch.address}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open Cart"
            className="flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 flex-shrink-0"
            style={{ backgroundColor: "#E8191A", color: "#FFFFFF" }}
          >
            <ShoppingBag size={14} />
            <span className="hidden sm:inline font-semibold tracking-wide">Cart</span>
            {totalCount > 0 && (
              <span className="rounded-full px-1.5 py-0.5 text-[10px] font-bold" style={{ backgroundColor: "#FFFFFF", color: "#E8191A" }}>
                {totalCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  )
}
