"use client"

import { useCart } from "@/contexts/cart-context"
import { CartItem } from "@/components/cart-item"
import { ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"

export function CartContent() {
  const { state, clearCart } = useCart()

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price)

  if (state.items.length === 0) {
    return (
      <div className="text-center py-16">
      
        <h2 className="text-2xl font-bold mb-4 text-[#e0b75a]">Your cart is empty</h2>
        <p className="text-[#5a4f3c]/70 mb-8">
          Discover our beautiful jewelry collection and add some items to your cart.
        </p>
        <Link
          href="/products"
          className="inline-block px-6 py-3 border border-[#e0b75a] bg-[#fffdf8] text-[#5a4f3c] rounded hover:bg-[#e0b75a] hover:text-[#fffbf1] transition"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-[#5a4f3c]">Cart Items ({state.itemCount})</h2>
          <button
            className="px-3 py-1  bg-[#fffdf8] text-[#5a4f3c] rounded hover:bg-[#e0b75a] hover:text-[#fffbf1] transition"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>

        {state.items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <div className="sticky top-4  rounded-lg shadow-lg bg-[#fffdf8]">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4 text-[#5a4f3c]">Order Summary</h2>

            <div className="space-y-3 text-[#5a4f3c]">
              <div className="flex justify-between">
                <span>Subtotal ({state.itemCount} items)</span>
                <span>{formatPrice(state.total)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>
                <span>{formatPrice(state.total * 0.08)}</span>
              </div>

              <hr className="my-3 border-t border-[#e0b75a]" />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatPrice(state.total * 1.08)}</span>
              </div>
            </div>

        

            <div className="mt-4 text-center">
              <Link
                href="/products"
                className="inline-block px-6 py-3 border border-[#e0b75a] bg-[#fffdf8] text-[#5a4f3c] rounded hover:bg-[#e0b75a] hover:text-[#fffbf1] transition"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 pt-6 border-t border-[#e0b75a] text-[#5a4f3c]">
              <div className="text-center space-y-2">
                <p className="text-sm font-medium">Secure Checkout</p>
           
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
