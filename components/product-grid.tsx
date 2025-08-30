import { ProductCard } from "@/components/product-card"

export const products = [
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
  {
    id: 7,
    name: "Diamond Tennis Bracelet",
    price: 2199,
    image: "/images/bracelet-tennis-8jcF6sbk.jpg",
    category: "bracelets",
    description: "Classic diamond tennis bracelet in white gold",
  },
  {
    id: 8,
    name: "Ruby Drop Earrings",
    price: 1599,
    image: "/images/earrings-hoop-BkpbMOb3.jpg",
    category: "earrings",
    description: "Elegant ruby drop earrings with diamond accents",
  },
  {
    id: 9,
    name: "Rose Gold Wedding Band",
    price: 899,
    image: "/images/ring-rose-gold-band-CodCL5yn.jpg",
    category: "rings",
    description: "Simple and elegant rose gold wedding band",
  },
  {
    id: 10,
    name: "Statement Chain Necklace",
    price: 1199,
    image: "/images/necklace-pearl-drop-CRsjpfIr.jpg",
    category: "necklaces",
    description: "Bold gold chain necklace for statement looks",
  },
  {
    id: 11,
    name: "Charm Bracelet",
    price: 799,
    image: "/images/bracelet-crystal-CXqk5XFi.jpg",
    category: "bracelets",
    description: "Sterling silver charm bracelet with heart charms",
  },
  {
    id: 12,
    name: "Diamond Hoop Earrings",
    price: 1299,
    image: "/images/earrings-diamond-studs-DLBCnsWl.jpg",
    category: "earrings",
    description: "Classic diamond hoop earrings in white gold",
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
