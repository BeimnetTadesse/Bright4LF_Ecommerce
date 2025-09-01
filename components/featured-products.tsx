"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Heart, ShoppingBag, Sparkles, ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"
import { useCurrency } from "@/contexts/currency-context"
import { useCart } from "@/contexts/cart-context"
import { useFavorites } from "@/contexts/favorites-context"
import { formatPrice } from "@/utils/currency"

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

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isFavorited, setIsFavorited] = useState(false)
  const router = useRouter()
  const { currencyCode, currencySymbol, exchangeRate, isLoading } = useCurrency()
  const { addItem } = useCart()
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()

  useEffect(() => {
    setIsFavorited(isFavorite(product.id))
  }, [isFavorite, product.id])

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isFavorited) {
      removeFavorite(product.id)
    } else {
      addFavorite({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        description: product.description,
      })
    }
    setIsFavorited(!isFavorited)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      quantity: 1,
    })
    alert(`${product.name} has been added to your cart.`)
  }

  const handleViewDetails = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    router.push(`/products/${product.id}`)
  }

  // Show loading skeleton while currency data is loading
  if (isLoading) {
    return (
      <div  className="group bg-[#fffbf1] relative block rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 backdrop-blur-sm">
        {/* Loading skeleton for image */}
        <div className="relative overflow-hidden rounded-t-lg">
          <div className="w-full h-64 bg-gray-200 animate-pulse"></div>
        </div>
        
        {/* Loading skeleton for content */}
        <div className="p-4">
          <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="h-6 bg-gray-200 rounded animate-pulse mb-4"></div>
          <div className="flex items-center justify-between">
            <div className="h-6 w-20 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-8 w-24 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Link 
      href={`/products/${product.id}`}
      className="group bg-[#fffbf1] relative block rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 backdrop-blur-sm"
    >
      {/* Image */}
      <div  className="relative overflow-hidden rounded-t-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Favorite Button - Updated styling */}
        <button
  onClick={toggleFavorite}
  className={`absolute top-3 right-3 p-2 rounded-lg bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-colors ${
    isFavorited ? "text-red-500" : "text-gray-400 hover:text-red-500"
  }`}
>
  <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
</button>
        
        {/* Quick Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center px-3 py-1 bg-[#e0b75a]/90 text-[#fffbf1] font-medium rounded"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Add to Cart
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-sm text-[#5a4f3c]/80 mb-1">{product.category}</p>
        <h3 className="font-serif font-semibold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-black">
            {formatPrice(product.price, exchangeRate, currencyCode, currencySymbol)}
          </span>
          <button 
            onClick={handleViewDetails}
            className="px-3 py-1 border border-[#ebd298] rounded hover:bg-[#fff8e1] bg-[#fffefa] transition text-sm text-[#e0b75a] font-inter"
          >
            View Details
          </button>
        </div>
      </div>
    </Link>
  )
}

// Featured Products
const featuredProducts: Product[] = [
  { 
    id: 1, 
    name: "Classic Gold Ring", 
    price: 99, 
    image: "/images/rings5.avif", 
    category: "Rings",
    description: "A beautiful classic gold ring with exquisite craftsmanship."
  },
  { 
    id: 2, 
    name: "Elegant Golden Necklace", 
    price: 79, 
    image: "/images/necklace5.avif", 
    category: "Necklaces",
    description: "An elegant golden necklace that adds sophistication to any outfit."
  },
  { 
    id: 3, 
    name: "Chic Bracelet", 
    price: 59, 
    image: "/images/braclet5.avif", 
    category: "Bracelets",
    description: "A chic bracelet designed for everyday wear and special occasions."
  },
  { 
    id: 4, 
    name: "Stud Earrings", 
    price: 49, 
    image: "/images/earrings1.avif", 
    category: "Earrings",
    description: "Simple yet stunning stud earrings that complement any style."
  },
]

export const FeaturedProducts = () => {
  const router = useRouter()
  const { isLoading } = useCurrency()

  const handleViewAllProducts = (e: React.MouseEvent) => {
    e.preventDefault()
    router.push("/products")
  }

  // Show loading state for the entire section
  if (isLoading) {
    return (
      <section className="relative py-12 px-4 bg-[#fffdf8]">
        <div className="container mx-auto relative z-10 text-center">
          {/* Loading skeleton for header */}
          <div className="flex items-center justify-center mb-4">
            <div className="h-6 w-6 bg-gray-200 rounded-full animate-pulse mr-2"></div>
            <div className="h-10 w-64 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-6 w-6 bg-gray-200 rounded-full animate-pulse ml-2"></div>
          </div>
          <div className="h-6 w-96 bg-gray-200 rounded animate-pulse mx-auto mb-8"></div>

          {/* Loading skeleton for product grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-[#fffbf1] rounded-lg overflow-hidden shadow-sm">
                <div className="w-full h-64 bg-gray-200 animate-pulse"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded animate-pulse mb-4"></div>
                  <div className="flex items-center justify-between">
                    <div className="h-6 w-20 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-8 w-24 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Loading skeleton for button */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-8 py-3 h-12 w-40 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Featured Products Section */}
      <section className="relative py-12 px-4 bg-[#fffdf8]">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-[#fffbf1] via-[#fff8e0]/30 to-[#e0b75a]/10" />
        </div>

        <div className="container mx-auto relative z-10 text-center">
          {/* Header with sparkles */}
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-[#e0b75a] mr-2" />
            <h2 className="font-serif font-extrabold text-3xl md:text-4xl text-black">
              Featured Collection
            </h2>
            <Sparkles className="w-6 h-6 text-[#e0b75a] ml-2" />
          </div>
          <p className="font-inter text-[#5a4f3c] text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            Discover our most loved pieces, carefully selected for their exceptional beauty and craftsmanship.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mb-16">
            <button 
              onClick={handleViewAllProducts}
              className="inline-flex items-center justify-center px-8 py-3 border-1 border-[#e0b75a] text-[#e0b75a] font-inter font-medium rounded-lg hover:bg-[#e0b75a] hover:text-[#fffbf1] transition-all duration-300"
            >
              View All Products
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}