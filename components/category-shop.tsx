"use client"

import Link from "next/link"
import { Sparkles, ArrowRight } from "lucide-react"

export function CategoryShop() {
  const categories = [
    { name: 'Rings', emoji: '💍', href: '/products?category=rings', description: 'Engagement, wedding & statement rings' },
    { name: 'Necklaces', emoji: '📿', href: '/products?category=necklaces', description: 'Elegant chains and pendants' },
    { name: 'Bracelets', emoji: '✨', href: '/products?category=bracelets', description: 'Delicate and statement bracelets' },
    { name: 'Earrings', emoji: '💫', href: '/products?category=earrings', description: 'Studs, hoops & drop earrings' },
  ]

  return (
    <main className="bg-[#fefbf1] pb-6">
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Heading with sparkles */}
          <div className="flex items-center justify-center mb-12 gap-3">
            <Sparkles className="w-6 h-6 text-[#e0b75a]" />
            <div className="text-center">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl text-black mb-4">
                Shop by Category
              </h2>
              <p className="font-inter text-lg text-[#5a4f3c] max-w-2xl mx-auto">
                Explore our diverse range of jewelry categories to find your perfect match
              </p>
            </div>
            <Sparkles className="w-6 h-6 text-[#e0b75a]" />
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group bg-[#fffdf8] rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-[#f3e2bb]"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.emoji}
                </div>
                <h3 className="font-playfair font-semibold text-xl text-black mb-2">
                  {category.name}
                </h3>
                <p className="font-inter text-sm text-[#5a4f3c] mb-4">
                  {category.description}
                </p>
                <div className="flex items-center justify-center text-[#e0b75a] group-hover:text-[#d4a72f] transition-colors">
                  <span className="font-inter font-medium text-sm mr-1">Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
