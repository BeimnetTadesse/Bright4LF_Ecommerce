"use client"

import { useCart } from "@/contexts/cart-context"
import { Minus, Plus, Trash2 } from "lucide-react"
import Link from "next/link"

interface CartItemProps {
  item: {
    id: number
    name: string
    price: number
    image: string
    quantity: number
    category: string
  }
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price)

  const getCategoryBadge = (category: string) => {
    const categoryMap: Record<string, string> = {
      rings: "💍 Rings",
      necklaces: "📿 Necklaces",
      bracelets: "🔗 Bracelets",
      earrings: "💎 Earrings",
    }
    return categoryMap[category] || category
  }

  return (
    <div className=" rounded-lg p-4 shadow-sm bg-[#fffdf8]">
    <div className="flex gap-4">
      {/* Product Image */}
      <div className="flex-shrink-0">
        <img
          src={item.image || "/placeholder.svg"}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-md hover:opacity-80 transition-opacity"
        />
      </div>
  
      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-[#5a4f3c] hover:text-[#e0b75a] transition-colors">
              {item.name}
            </h3>
            <p className="text-sm text-[#5a4f3c]/70">{getCategoryBadge(item.category)}</p>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="text-[#5a4f3c]/70 hover:text-destructive p-1 rounded"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
  
        <div className="flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="h-8 w-8 flex items-center justify-center border border-[#e0b75a] rounded hover:bg-[#e0b75a] hover:text-[#fffbf1] disabled:opacity-50 transition"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-8 text-center text-sm font-medium text-[#5a4f3c]">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="h-8 w-8 flex items-center justify-center border border-[#e0b75a] rounded hover:bg-[#e0b75a] hover:text-[#fffbf1] transition"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
  
          {/* Price */}
          <div className="text-right text-[#5a4f3c]">
            <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
            {item.quantity > 1 && (
              <p className="text-sm text-[#5a4f3c]/70">{formatPrice(item.price)} each</p>
            )}
          </div>
        </div>
      </div>
    </div>
  </div>
  
  )
}
