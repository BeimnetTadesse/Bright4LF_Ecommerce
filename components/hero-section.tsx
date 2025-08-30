"use client"
import Link from "next/link"
import { Sparkles, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fffbf1] flex flex-col justify-center px-4 pt-24 md:pt-0">
      {/* Background subtle gradient */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#fffbf1] via-[#fff8e0]/30 to-[#e0b75a]/10" />
      </div>

      <div className="container mx-auto relative text-center z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-[#e0b75a] mr-3" />
            <h1 className="font-serif font-bold text-4xl md:text-7xl lg:text-7xl text-black">
              Shine with <span className="text-[#e0b75a]">Elegance</span>
            </h1>
            <Sparkles className="w-8 h-8 text-[#e0b75a] ml-3" />
          </div>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-[#5a4f3c] mb-8 leading-relaxed max-w-2xl mx-auto">
            From timeless classics to modern masterpieces, 
            find the perfect piece to express your unique style and elegance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/products">
              <button className="flex items-center justify-center px-8 py-3 bg-[#e0b75a] text-[#fcf5e6] font-inter font-medium text-lg rounded-lg shadow-lg hover:bg-[#d4a72f] transition-all duration-300">
                Shop Collection
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </Link>

            <Link href="/products?category=rings">
              <button className="px-8 py-3 border-1 border-[#e0b75a] text-[#e0b75a] font-inter font-medium text-lg rounded-lg hover:bg-[#fff8e1] transition-all duration-300">
                View Featured
              </button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e0b75a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-[#e0b75a]" />
              </div>
              <h3 className="font-serif font-semibold text-lg text-black mb-2">Premium Quality</h3>
              <p className="font-inter text-[#5a4f3c] text-sm">Crafted with the finest materials and attention to detail</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#e0b75a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💎</span>
              </div>
              <h3 className="font-serif font-semibold text-lg text-black mb-2">Authentic Gems</h3>
              <p className="font-inter text-[#5a4f3c] text-sm">Certified diamonds and precious stones</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#e0b75a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="font-serif font-semibold text-lg text-black mb-2">Lifetime Warranty</h3>
              <p className="font-inter text-[#5a4f3c] text-sm">Protected with our comprehensive warranty</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
