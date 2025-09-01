"use client"

import { useCart } from "@/contexts/cart-context"
import { CartItem } from "@/components/cart-item"
import { useCurrency } from "@/contexts/currency-context"
import { formatPrice } from "@/utils/currency"
import Link from "next/link"

export function CartContent() {
  const { state, clearCart } = useCart()
  const { currencyCode, currencySymbol, exchangeRate, isLoading } = useCurrency()

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Loading skeleton for cart items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <div className="h-6 w-40 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-8 w-20 bg-gray-200 rounded animate-pulse"></div>
          </div>
          
          {[...Array(2)].map((_, i) => (
            <div key={i} className="rounded-lg p-4 shadow-sm bg-[#fffdf8]">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gray-200 rounded-md animate-pulse"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <div className="space-y-2">
                      <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-3 w-24 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                    <div className="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 bg-gray-200 rounded animate-pulse"></div>
                      <div className="w-8 h-4 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-8 w-8 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                    <div className="space-y-1 text-right">
                      <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-3 w-12 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading skeleton for order summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-4 rounded-lg shadow-lg bg-[#fffdf8] p-6">
            <div className="h-6 w-32 bg-gray-200 rounded animate-pulse mb-4"></div>
            
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex justify-between">
                  <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                </div>
              ))}
            </div>

            <div className="h-px bg-gray-200 my-4"></div>

            <div className="h-10 w-full bg-gray-200 rounded animate-pulse mb-4"></div>
            <div className="h-10 w-40 bg-gray-200 rounded animate-pulse mx-auto"></div>

            <div className="h-px bg-gray-200 my-4"></div>
            
            <div className="text-center">
              <div className="h-4 w-32 bg-gray-200 rounded animate-pulse mx-auto mb-2"></div>
              <div className="flex justify-center gap-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-6 w-6 bg-gray-200 rounded animate-pulse"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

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

  // Calculate prices in local currency
  const subtotal = state.total * exchangeRate
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-[#5a4f3c]">Cart Items ({state.itemCount})</h2>
          <button
            className="px-3 py-1 bg-[#fffdf8] text-[#5a4f3c] rounded hover:bg-[#e0b75a] hover:text-[#fffbf1] transition"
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
        <div className="sticky top-4 rounded-lg shadow-lg bg-[#fffdf8]">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4 text-[#5a4f3c]">Order Summary</h2>

            <div className="space-y-3 text-[#5a4f3c]">
              <div className="flex justify-between">
                <span>Subtotal ({state.itemCount} items)</span>
                <span>{formatPrice(subtotal, 1, currencyCode, currencySymbol)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>
                <span>{formatPrice(tax, 1, currencyCode, currencySymbol)}</span>
              </div>

              <hr className="my-3 border-t border-[#e0b75a]" />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatPrice(total, 1, currencyCode, currencySymbol)}</span>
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