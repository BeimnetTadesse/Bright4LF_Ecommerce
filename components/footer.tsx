"use client";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#fffcf5] border-t border-[#e0b75a]/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
            <Image
        src="/images/logo3.png"
        alt="Bright4LF Logo"
        width={30}
        height={30}
        className="rounded-full shadow-sm"
      />
              <span className="font-serif font-bold text-xl text-[#5a4f3c]">
                Bright4LF Jewelry
              </span>
            </div>
            <p className="font-sans text-[#5a4f3c]/80 mb-6 max-w-md leading-relaxed font-normal">
              Crafting timeless elegance since 1985. Every piece tells a story
              of exceptional craftsmanship and beauty.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-[#f4eedc] rounded-full flex items-center justify-center text-[#5a4f3c] hover:text-[#e0b75a] hover:bg-[#fff8e0]/90 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#f4eedc] rounded-full flex items-center justify-center text-[#5a4f3c] hover:text-[#e0b75a] hover:bg-[#fff8e0]/90 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#f4eedc] rounded-full flex items-center justify-center text-[#5a4f3c] hover:text-[#e0b75a] hover:bg-[#fff8e0]/90 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-lg text-[#463e2f] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "All Products", href: "/products" },
                { name: "Rings", href: "/products?category=rings" },
                { name: "Necklaces", href: "/products?category=necklaces" },
                { name: "Bracelets", href: "/products?category=bracelets" },
                { name: "Earrings", href: "/products?category=earrings" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="font-sans text-[#5a4f3c]/80 hover:text-[#e0b75a] transition-colors font-normal"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-semibold text-lg text-[#5a4f3c] mb-4">
              Contact Us
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#e0b75a] mt-0.5" />
                <div>
                  <p className="font-sans text-[#5a4f3c]/80 font-normal">
                    Yaounde, Cameroon
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#e0b75a]" />
                <p className="font-sans text-[#5a4f3c]/80 font-normal">
                  +237679184456
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#e0b75a]" />
                <p className="font-sans text-[#5a4f3c]/80 font-normal">
                  wamomackbright7@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#e0b75a]/30 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="font-sans text-[#5a4f3c]/70 text-sm font-normal">
            © {currentYear} Bright4LF. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
  <Link 
    href="/contact#faq-section"
    className="font-sans text-[#5a4f3c]/70 text-sm hover:text-[#e0b75a] transition-colors font-normal cursor-pointer"
  >
    Privacy Policy
  </Link>
  <Link 
    href="/contact#faq-section"
    className="font-sans text-[#5a4f3c]/70 text-sm hover:text-[#e0b75a] transition-colors font-normal cursor-pointer"
  >
    Terms of Service
  </Link>
  <Link 
    href="/contact#faq-section"
    className="font-sans text-[#5a4f3c]/70 text-sm hover:text-[#e0b75a] transition-colors font-normal cursor-pointer"
  >
    Returns & Exchanges
  </Link>
</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
