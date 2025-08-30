"use client"

import Link from "next/link"
import { Heart, ArrowLeft, ShoppingBag } from "lucide-react"
import { useFavorites } from "@/contexts/favorites-context"
import { FavoriteCard } from "./favorite-card"

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
}


export function FavoritesContent() {
  const { state: favoritesState } = useFavorites()

  if (favoritesState.items.length === 0) {
    return (
      <div className="min-h-screen bg-[#fffbf1] flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-md text-center">
          <div className="w-24 h-24 bg-white/70 rounded-full flex items-center justify-center mx-auto mb-6 shadow">
            <Heart className="w-12 h-12 text-[#e0b75a]" />
          </div>
          <h1 className="font-serif font-bold text-2xl text-gray-900 mb-4">
            No Favorites Yet
          </h1>
          <p className="font-sans text-gray-600 mb-8">
            Start browsing our collection and save your favorite pieces here for easy access!
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#e0b75a] hover:bg-[#d1a74d] text-white rounded transition"
          >
            <ShoppingBag className="w-5 h-5" />
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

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

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-[#e0b75a] mr-3" />
            <h1 className="font-serif font-bold text-4xl text-gray-900">
              Your Favorites
            </h1>
          </div>
          <p className="font-sans text-lg text-gray-600">
            {favoritesState.items.length} item
            {favoritesState.items.length !== 1 ? "s" : ""} you love
          </p>
        </div>

        {/* Favorites Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoritesState.items.map((product: Product) => (
            <FavoriteCard key={product.id} product={product} />
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition 
                       border border-[#e0b75a] bg-[#fffdf8] text-[#5a4f3c] 
                       hover:bg-[#e0b75a] hover:text-[#fffbf1] hover:border-[#e0b75a]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
