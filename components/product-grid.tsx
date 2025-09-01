import { ProductCard } from "@/components/product-card"

export const products = [
  {
    id: 1,
    name: "Classic Gold Ring",
    price: 99,
    image: "/images/rings5.avif",
    category: "rings",
    description: "Elegant gold-toned ring for everyday wear",
  },
  {
    id: 2,
    name: "Elegant Golden Necklace",
    price: 79,
    image: "/images/necklace5.avif",
    category: "necklaces",
    description: "Simple and stylish necklace for casual or formal look",
  },
  {
    id: 3,
    name: "Chic Bracelet",
    price: 59,
    image: "/images/braclet5.avif",
    category: "bracelets",
    description: "Lightweight bracelet with trendy design",
  },
  {
    id: 4,
    name: "Stud Earrings",
    price: 49,
    image: "/images/earrings1.avif",
    category: "earrings",
    description: "Minimalist stud earrings suitable for everyday wear",
  },
  {
    id: 5,
    name: "Twist Ring",
    price: 109,
    image: "/images/rings6.avif",
    category: "rings",
    description: "Modern twist design ring in gold finish",
  },
  {
    id: 6,
    name: "Layered Necklace",
    price: 89,
    image: "/images/necklace2.avif",
    category: "necklaces",
    description: "Trendy layered necklace perfect for casual outfits",
  },
  {
    id: 7,
    name: "Beaded Bracelet",
    price: 69,
    image: "/images/braclet2.avif",
    category: "bracelets",
    description: "Colorful beaded bracelet with adjustable strap",
  },
  {
    id: 8,
    name: "Hoop Earrings",
    price: 59,
    image: "/images/earrings4.avif",
    category: "earrings",
    description: "Classic hoop earrings suitable for any occasion",
  },
  {
    id: 9,
    name: "Minimal Ring",
    price: 79,
    image: "/images/rings4.avif",
    category: "rings",
    description: "Simple and elegant minimalistic ring",
  },
  {
    id: 10,
    name: "Charm Necklace",
    price: 69,
    image: "/images/necklace3.avif",
    category: "necklaces",
    description: "Delicate charm necklace with a modern touch",
  },
  {
    id: 11,
    name: "Cuff Bracelet",
    price: 89,
    image: "/images/braclet4.avif",
    category: "bracelets",
    description: "Open cuff bracelet with stylish finish",
  },
  {
    id: 12,
    name: "Dangling Earrings",
    price: 69,
    image: "/images/earrings3.avif",
    category: "earrings",
    description: "Lightweight dangling earrings with playful design",
  },
]

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
