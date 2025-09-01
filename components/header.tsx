"use client"
import Link from "next/link"
import { Heart, ShoppingBag, Menu } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/contexts/cart-context"
import { useFavorites } from "@/contexts/favorites-context"
import { usePathname } from "next/navigation"
import Image from "next/image"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { state: cartState } = useCart()
  const { state: favoritesState } = useFavorites()
  const currentPath = usePathname()

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Cart", href: "/cart" },
    { name: "Favorites", href: "/favorites" },
    { name: "Contact", href: "/contact" },
  ]

  const isActive = (href: string) => currentPath === href

  return (
    <header className="sticky top-0 z-50 bg-[#fffbf1]/80 backdrop-blur-xl border-b border-[#e6caa3]/70">
      <div className="container mx-auto px-4 py-4  flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
      {/* Logo image */}
      <Image
        src="/images/logo3.png"
        alt="Bright4LF Logo"
        width={50}
        height={50}
        className="rounded-full shadow-sm"
      />
      {/* Logo text */}
      <span className="font-serif ml-2 font-extrabold text-2xl tracking-wider text-black">
        Bright4LF
      </span>
    </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 bg-[#fffbf1]/50 backdrop-blur-md px-4 py-2 rounded-md">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`font-inter font-medium relative transition-colors  bg-[#fffbf1]/80 backdrop-blur-md duration-300 ${
                isActive(item.href)
                  ? "text-[#e0b75a]"
                  : "text-black hover:text-[#e0b75a]/90"
              }`}
            >
              {item.name}
              {isActive(item.href) && (
                <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#e0b75a] rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Cart & Favorites Icons */}
        <div className="flex items-center space-x-4">
          <Link
            href="/favorites"
            className="relative p-2 rounded hover:bg-[#fff2e6]/50 transition"
          >
            <Heart className="w-5 h-5 text-[#e0b75a]" />
            {favoritesState.count > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#e0b75a] text-[#fcf5e6] text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {favoritesState.count}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            className="relative p-2 rounded hover:bg-[#fff2e6]/50 transition"
          >
            <ShoppingBag className="w-5 h-5 text-[#e0b75a]" />
            {cartState.itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#e0b75a] text-[#fcf5e6] text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartState.itemCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded hover:bg-[#fff2e6]/50 transition"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-5 h-5 text-[#e0b75a]" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-[#fcf5e6]/50 backdrop-blur-sm">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block py-2 text-sm font-inter font-medium transition-colors duration-300 ${
                  isActive(item.href)
                    ? "text-[#e0b75a]"
                    : "text-black hover:text-[#e0b75a]/90"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
