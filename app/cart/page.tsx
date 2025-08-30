"use client"

import { CartContent } from "@/components/cart-content"
import { ShoppingBag, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  return (
    <div className="min-h-screen bg-[#fffbf1] py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center text-[#8b5e3c] hover:text-[#745237] font-sans"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <ShoppingBag className="w-8 h-8 text-[#e0b75a] mr-3" />
            <h1 className="font-serif font-bold text-4xl text-gray-900">Shopping Cart</h1>
          </div>
          <p className="font-sans text-lg text-gray-600">
            Review your selected items
          </p>
        </div>

        {/* Cart Content */}
        <CartContent />
      </div>
    </div>
  )
}
