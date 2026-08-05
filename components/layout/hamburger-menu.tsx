"use client"

import { useState, useEffect, useRef } from "react"
import {
  X, UtensilsCrossed, MapPin, Info, Phone,
  ChevronRight
} from "lucide-react"

export function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [isOpen])

  const menuItems = [
    {
      icon: <UtensilsCrossed size={18} />,
      label: "Explore Menu",
      sub: "Browse our full menu",
      action: () => { setIsOpen(false); document.getElementById("main-menu")?.scrollIntoView({ behavior: "smooth" }) },
    },
    {
      icon: <MapPin size={18} />,
      label: "Our Branches",
      sub: "Find us near you",
      action: () => {},
    },
    {
      icon: <Info size={18} />,
      label: "About Gracio",
      sub: "Our story & values",
      action: () => {},
    },
    {
      icon: <Phone size={18} />,
      label: "Contact Us",
      sub: "Call or WhatsApp us",
      action: () => {},
    },
  ]

  return (
    <>
      {/* ── Hamburger Button ──────────────────────────────────────────── */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-expanded={isOpen}
        className="flex flex-col justify-center items-center gap-[5px] w-9 h-9 flex-shrink-0 rounded-sm transition-colors hover:bg-gray-100"
      >
        <span
          className="block transition-all duration-300"
          style={{ width: 20, height: 2, backgroundColor: "#E8191A", borderRadius: 2 }}
        />
        <span
          className="block transition-all duration-300"
          style={{ width: 14, height: 2, backgroundColor: "#E8191A", borderRadius: 2 }}
        />
        <span
          className="block transition-all duration-300"
          style={{ width: 20, height: 2, backgroundColor: "#E8191A", borderRadius: 2 }}
        />
      </button>

      {/* ── Backdrop ──────────────────────────────────────────────────── */}
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          backgroundColor: "rgba(0,0,0,0.35)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          backdropFilter: "blur(2px)",
        }}
      />

      {/* ── Slide-in Drawer ───────────────────────────────────────────── */}
      <div
        ref={drawerRef}
        className="fixed top-0 left-0 h-full z-50 flex flex-col"
        style={{
          width: 300,
          backgroundColor: "#FFFFFF",
          boxShadow: "4px 0 32px rgba(0,0,0,0.12)",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(0,0,0,0.07)", backgroundColor: "#FEF2F2" }}
        >
          <div className="flex items-center gap-3">
            <div className="overflow-hidden rounded-lg flex-shrink-0" style={{ width: 36, height: 36 }}>
              <img
                src="/images/logo.jpg"
                alt="Gracio"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="flex flex-col leading-none gap-[2px]">
              <span style={{ fontSize: "15px", fontWeight: 900, color: "#111827", letterSpacing: "0.2em", fontFamily: "var(--font-display), sans-serif" }}>
                GRACIO
              </span>
              <span style={{ fontFamily: "var(--font-dancing), cursive", fontSize: "11px", color: "#E8191A", fontWeight: 700 }}>
                Burger Specialist
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="flex items-center justify-center w-8 h-8 rounded-sm transition-colors hover:bg-red-100"
            style={{ color: "rgba(17,24,39,0.5)" }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-3">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={item.action}
              className="w-full flex items-center justify-between px-5 py-4 transition-colors group"
              style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#FEF2F2" }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent" }}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-9 h-9 rounded-sm" style={{ backgroundColor: "#FEF2F2", color: "#E8191A" }}>
                  {item.icon}
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold" style={{ color: "#111827" }}>{item.label}</p>
                  <p className="text-[11px]" style={{ color: "rgba(17,24,39,0.45)" }}>{item.sub}</p>
                </div>
              </div>
              <ChevronRight size={15} style={{ color: "rgba(17,24,39,0.25)" }} />
            </button>
          ))}
        </nav>

        {/* Branches */}
        <div className="px-5 py-4 flex-shrink-0" style={{ borderTop: "1px solid rgba(0,0,0,0.07)", backgroundColor: "#F9FAFB" }}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: "rgba(17,24,39,0.35)" }}>Our Branches</p>
          <div className="flex flex-col gap-3">
            {[
              { name: "Bhara Kahu", addr: "Islamabad Mall, Main Murree Road" },
              { name: "Bahria Enclave", addr: "Shop 2, Plaza 14 & 15, Sector A" },
            ].map((b) => (
              <div key={b.name} className="flex items-start gap-2">
                <MapPin size={12} style={{ color: "#E8191A", marginTop: 2, flexShrink: 0 }} />
                <div>
                  <p className="text-xs font-semibold" style={{ color: "#111827" }}>{b.name}</p>
                  <p className="text-[11px]" style={{ color: "rgba(17,24,39,0.45)" }}>{b.addr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Footer */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}
        >
          <p className="text-[11px]" style={{ color: "rgba(17,24,39,0.4)" }}>Follow us</p>
          <div className="flex items-center gap-2">
            <a
              href="https://www.instagram.com/gracio_burgers"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 rounded-sm transition-colors hover:bg-red-50"
              style={{ color: "#E8191A", border: "1px solid rgba(232,25,26,0.2)" }}
              aria-label="Instagram"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a
              href="https://www.facebook.com/gracio_burgers"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 rounded-sm transition-colors hover:bg-red-50"
              style={{ color: "#E8191A", border: "1px solid rgba(232,25,26,0.2)" }}
              aria-label="Facebook"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
