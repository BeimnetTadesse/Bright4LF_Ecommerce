import { ProductCard } from "@/components/product-card"

// Mock related products data
const allProducts = [
  {
    id: 1,
    name: "Diamond Solitaire Ring",
    price: 2499,
    image: "/images/elegant-diamond-solitaire-ring-on-white-background.png",
    category: "rings",
    description: "Classic solitaire ring with brilliant cut diamond",
  },
  {
    id: 2,
    name: "Pearl Drop Necklace",
    price: 899,
    image: "/images/elegant-pearl-drop-necklace-on-white-background.png",
    category: "necklaces",
    description: "Elegant freshwater pearl necklace with gold chain",
  },
  {
    id: 3,
    name: "Gold Tennis Bracelet",
    price: 1299,
    image: "/images/elegant-gold-tennis-bracelet-on-white-background.png",
    category: "bracelets",
    description: "18k gold tennis bracelet with cubic zirconia stones",
  },
  {
    id: 4,
    name: "Sapphire Stud Earrings",
    price: 1899,
    image: "/images/elegant-sapphire-stud-earrings-on-white-background.png",
    category: "earrings",
    description: "Natural sapphire stud earrings in white gold setting",
  },
  {
    id: 5,
    name: "Emerald Cut Engagement Ring",
    price: 3299,
    image: "/images/elegant-emerald-cut-diamond-engagement-ring.png",
    category: "rings",
    description: "Stunning emerald cut diamond in platinum setting",
  },
  {
    id: 6,
    name: "Vintage Pearl Choker",
    price: 649,
    image: "/images/vintage-pearl-choker-necklace.png",
    category: "necklaces",
    description: "Vintage-inspired pearl choker with art deco clasp",
  },
]

interface RelatedProductsProps {
  currentProductId: number
  category: string
}

export function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  // Get related products from the same category, excluding current product
  const relatedProducts = allProducts
    .filter((product) => product.category === category && product.id !== currentProductId)
    .slice(0, 4)

  if (relatedProducts.length === 0) {
    return null
  }

  return (
    <section className="container mx-auto px-4  bg-[#fffbf1] py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">You Might Also Like</h2>
        <p className="text-muted-foreground">Discover more beautiful pieces from our collection</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
