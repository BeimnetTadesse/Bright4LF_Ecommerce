"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Heart, ShoppingBag, Sparkles, ArrowRight } from "lucide-react"
import { useState } from "react"

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
}

interface ProductCardProps {
  product: Product
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [favorite, setFavorite] = useState(false)
  const router = useRouter()

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setFavorite(!favorite)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    alert(`Added ${product.name} to cart!`)
  }

  const handleViewDetails = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    router.push(`/products/${product.id}`)
  }

  return (
    <Link
      href={`/products/${product.id}`}
      className="group bg-[#fffbf1] relative block rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 backdrop-blur-sm"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className={`absolute top-3 right-3 p-2 rounded-full bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-colors ${
            favorite ? "text-red-500" : "text-gray-400"
          }`}
        >
          <Heart fill={favorite ? "red" : "none"} className="w-5 h-5" />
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
          <span className="text-lg font-bold text-black">${product.price.toLocaleString()}</span>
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
  { id: 1, name: "Diamond Solitaire Ring", price: 2499, image: "/images/elegant-diamond-solitaire-ring-on-white-background.png", category: "Rings" },
  { id: 2, name: "Pearl Drop Necklace", price: 899, image: "/images/elegant-pearl-drop-necklace-on-white-background.png", category: "Necklaces" },
  { id: 3, name: "Gold Tennis Bracelet", price: 1299, image: "/images/elegant-gold-tennis-bracelet-on-white-background.png", category: "Bracelets" },
  { id: 4, name: "Sapphire Stud Earrings", price: 1899, image: "/images/elegant-sapphire-stud-earrings-on-white-background.png", category: "Earrings" },
]

export const FeaturedProducts = () => {
  const router = useRouter()

  const handleViewAllProducts = (e: React.MouseEvent) => {
    e.preventDefault()
    router.push("/products")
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