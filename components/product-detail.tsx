"use client"

import { useState, useEffect } from "react"
import { Heart, ShoppingBag, Star } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useFavorites } from "@/contexts/favorites-context"
import { useCurrency } from "@/contexts/currency-context"
import { formatPrice } from "@/utils/currency"

interface ProductDetailProps {
  product: {
    id: number
    name: string
    price: number
    images: string[]
    category: string
    description: string
    details: Record<string, string> 
    inStock: boolean
  }
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addItem } = useCart()
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const { currencyCode, currencySymbol, exchangeRate, isLoading } = useCurrency()
  const [isFavorited, setIsFavorited] = useState(false)

  useEffect(() => {
    setIsFavorited(isFavorite(product.id))
  }, [isFavorite, product.id])

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      category: product.category,
      quantity: 1,
    })
    alert(`${product.name} has been added to your cart.`)
  }

  const handleToggleFavorite = () => {
    if (isFavorited) {
      removeFavorite(product.id)
      alert(`${product.name} has been removed from your favorites.`)
    } else {
      addFavorite({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        category: product.category,
        description: product.description,
      })
      alert(`${product.name} has been added to your favorites.`)
    }
    setIsFavorited(!isFavorited)
  }

  // Show loading skeleton while currency data is loading
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#fffbf1] py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-6">
            {/* Loading skeleton for product info */}
            <div>
              <div className="h-10 bg-gray-200 rounded animate-pulse mb-4"></div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-4 w-px bg-gray-300 mx-2"></div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-4 w-4 bg-gray-200 rounded animate-pulse mr-1"></div>
                  ))}
                </div>
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
              </div>
              
              <div className="mb-6">
                <div className="h-6 w-32 bg-gray-200 rounded animate-pulse mb-2"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse mb-1"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse mb-1"></div>
                <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse"></div>
              </div>

              <div className="mb-6">
                <div className="h-6 w-32 bg-gray-200 rounded animate-pulse mb-3"></div>
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center mb-2">
                    <div className="w-1.5 h-1.5 bg-gray-200 rounded-full mr-3"></div>
                    <div className="h-4 w-48 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Loading skeleton for stock status */}
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-gray-200 rounded-full animate-pulse"></div>
              <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
            </div>

            {/* Loading skeleton for action buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <div className="flex-1 h-12 bg-gray-200 rounded animate-pulse"></div>
              <div className="flex-1 h-12 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#fffbf1] py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="space-y-6">
          {/* Product Info */}
          <div>
            <h1 className="font-serif font-bold text-3xl text-gray-900 mb-3">{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              <p className="text-3xl font-bold text-[#e0b75a]">
                {formatPrice(product.price, exchangeRate, currencyCode, currencySymbol)}
              </p>
              <div className="h-4 w-px bg-gray-300 mx-2"></div>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-gray-500 font-sans">(127 reviews)</span>
            </div>

            <div className="mb-6">
              <h2 className="font-serif font-semibold text-lg text-gray-900 mb-2">Description</h2>
              <p className="font-sans text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="mb-6">
              <h2 className="font-serif font-semibold text-lg text-gray-900 mb-3">Features</h2>
              <ul className="space-y-2">
                {[
                  "Ethically sourced materials",
                  "Expert craftsmanship",
                  "Gift packaging available",
                ].map((feature, index) => (
                  <li key={index} className="flex items-center font-sans text-gray-600">
                    <div className="w-1.5 h-1.5 bg-[#8b5e3c] rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            <div
              className={`h-2 w-2 rounded-full ${
                product.inStock ? "bg-green-500" : "bg-red-500"
              }`}
            />
            <span
              className={`text-sm font-medium font-sans ${
                product.inStock ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              className="flex-1 bg-[#e0b75a] hover:bg-[#c1a35f] text-white px-6 py-3 rounded font-sans font-medium disabled:opacity-50 transition-colors"
              disabled={!product.inStock}
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4 inline-block mr-2" />
              Add to Cart
            </button>
            <button
              className={`flex-1 px-6 py-3 border rounded font-sans font-medium transition-colors flex items-center justify-center ${
                isFavorited
                  ? "text-red-500 border-red-300 bg-red-50 hover:bg-red-100"
                  : "text-[#e0b75a] hover:border-red-300 hover:bg-red-50 hover:text-red-500"
              }`}
              onClick={handleToggleFavorite}
            >
              <Heart className={`h-4 w-4 inline-block mr-2 ${isFavorited ? "fill-current" : ""}`} />
              {isFavorited ? "Remove from Favorites" : "Add to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}