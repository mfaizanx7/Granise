// ─── Category ────────────────────────────────────────────────────────────────
// Categories are data-driven — adding a new category requires no schema change.

export interface Category {
  id: string    // e.g. "chicken-burger"
  label: string // e.g. "Chicken Burger"
}

// ─── Product Type ─────────────────────────────────────────────────────────────
// Determines which optional fields on Product are relevant.

export type ProductType = "simple" | "sized" | "deal"

// ─── Size Variant ─────────────────────────────────────────────────────────────
// Used only when ProductType === 'sized'
// e.g. Regular / Medium / Large with individual prices

export interface SizeVariant {
  id: string    // e.g. "regular" | "medium" | "large" | "6pc" | "9pc"
  label: string // e.g. "Regular" | "Medium" | "Large" | "6 Pcs" | "9 Pcs"
  price: number
}

// ─── Deal Item ────────────────────────────────────────────────────────────────
// Used only when ProductType === 'deal'
// quantity here = number of this item included in the deal (NOT cart quantity)

export interface DealItem {
  name: string
  quantity: number
}

// ─── Product ──────────────────────────────────────────────────────────────────

export interface Product {
  id: string           // unique slug — e.g. "crunch-burger"
  name: string         // display name — e.g. "Crunch Burger"
  category: string     // references a Category id — flexible, not hardcoded
  type: ProductType    // determines which optional fields apply
  image?: string       // image path — undefined until provided
  description?: string // optional short description

  available: boolean   // true = visible on menu, false = hidden without deleting

  // ── Used when type === 'simple' ─────────────────────────────────────────────
  price?: number

  // ── Used when type === 'sized' ──────────────────────────────────────────────
  variants?: SizeVariant[]
  defaultVariant?: string // id of the size selected by default on card

  // ── Used when type === 'deal' ───────────────────────────────────────────────
  dealPrice?: number
  dealItems?: DealItem[]
}
