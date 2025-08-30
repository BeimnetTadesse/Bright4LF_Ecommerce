"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { ProductGrid, products } from "@/components/product-grid"
import { CategoryFilter } from "@/components/category-filter"
import { ProductCard } from "@/components/product-card"
import { Sparkles } from "lucide-react"

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const searchParams = useSearchParams()

  // Read category from URL query parameter on component mount
  useEffect(() => {
    const category = searchParams.get('category')
    if (category && ['rings', 'necklaces', 'bracelets', 'earrings'].includes(category)) {
      setActiveCategory(category)
    }
  }, [searchParams])

  // Filter products based on selected category
  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-[#fffbf1]">
      <main className="py-8">
        <div className="container mx-auto px-4">
          {/* Header with sparkles on sides */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <Sparkles className="w-6 h-6 text-[#e0b75a]" />
            <h1 className="font-serif font-extrabold text-3xl md:text-4xl text-black text-center">Our Collection</h1>
            <Sparkles className="w-6 h-6 text-[#e0b75a]" />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-center mb-8">
            Discover our exquisite range of handcrafted jewelry pieces, each designed to celebrate your unique style.
          </p>

          <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12 mt-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
