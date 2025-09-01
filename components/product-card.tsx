"use client"

import Link from "next/link"
import { Heart, ShoppingBag } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useFavorites } from "@/contexts/favorites-context"
import { useCurrency } from "@/contexts/currency-context"
import { formatPrice } from "@/utils/currency"
import { useEffect } from "react"

import * as React from "react"

// -----------------
// Card Components
// -----------------
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-lg  bg-[#fffbf1] text-gray-900 shadow-sm ${className}`}
    {...props}
  />
))
Card.displayName = "Card"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div ref={ref} className={`p-4 ${className}`} {...props} />
))
CardContent.displayName = "CardContent"

// -----------------
// Button Component
// -----------------
const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "ghost" | "outline"
    size?: "default" | "sm"
    asChild?: boolean
  }
>(({ className = "", variant = "default", size = "default", ...props }, ref) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none"
  const variants = {
    default: "bg-[#e0b75a] text-[#fffbf1] hover:bg-[#d1a74d]",
    ghost: "bg-white/70 backdrop-blur-sm hover:bg-white/90 text-gray-600",
    outline:
      "border border-[#e0b75a] text-[#e0b75a] hover:bg-[#fff8e1] bg-[#fffefa]",
  }
  const sizes = {
    default: "h-10 px-4 py-2 text-sm",
    sm: "h-9 px-3 text-sm",
  }

  return (
    <button
      ref={ref}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
})
Button.displayName = "Button"

// -----------------
// ProductCard
// -----------------
interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const { currencyCode, currencySymbol, exchangeRate, isLoading } = useCurrency()
  const favorite = isFavorite(product.id)

  // Debug logging
  useEffect(() => {
    if (!isLoading) {
      console.log(`Currency: ${currencyCode}, Symbol: ${currencySymbol}, Rate: ${exchangeRate}`)
      console.log(`Product price: $${product.price}, Converted: ${product.price * exchangeRate} ${currencyCode}`)
      console.log(`Formatted price: ${formatPrice(product.price, exchangeRate, currencyCode, currencySymbol)}`)
    }
  }, [isLoading, currencyCode, currencySymbol, exchangeRate, product.price])

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (favorite) {
      removeFavorite(product.id)
    } else {
      addFavorite(product)
    }
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
  }

  // Show loading skeleton while currency data is loading
  if (isLoading) {
    return (
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
        <div className="relative overflow-hidden">
          <div className="w-full h-64 bg-gray-200 animate-pulse"></div>
        </div>
        <CardContent>
          <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="h-6 bg-gray-200 rounded animate-pulse mb-4"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <Link href={`/products/${product.id}`}>
        <div className="relative overflow-hidden">
          {/* Product Image */}
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="sm"
            className={`absolute top-3 right-3 ${
              favorite ? "text-red-500" : "text-gray-400 hover:text-red-500"
            }`}
            onClick={handleFavoriteToggle}
          >
            <Heart className={`w-4 h-4 ${favorite ? "fill-current" : ""}`} />
          </Button>

          {/* Quick Add to Cart */}
          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              onClick={handleAddToCart}
              className="w-full bg-[#e0b75a]/90 hover:bg-[#e0b75a] text-[#fffbf1] backdrop-blur-sm"
              size="sm"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <CardContent>
          <p className="text-sm text-[#5a4f3c]/80 mb-1">{product.category}</p>
          <h3 className="font-serif font-semibold text-gray-900 mb-2 line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-black">
              {formatPrice(product.price, exchangeRate, currencyCode, currencySymbol)}
            </span>
            <Button variant="outline" size="sm" className="font-inter">
              View Details
            </Button>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}