"use client"

interface CategoryFilterProps {
  activeCategory: string
  setActiveCategory: (id: string) => void
}

const categories = [
  { id: "all", name: "All Products", icon: "✨" },
  { id: "rings", name: "Rings", icon: "💍" },
  { id: "necklaces", name: "Necklaces", icon: "📿" },
  { id: "bracelets", name: "Bracelets", icon: "🔗" },
  { id: "earrings", name: "Earrings", icon: "💎" },
]

export function CategoryFilter({ activeCategory, setActiveCategory }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8 ">
      {categories.map((category) => {
        const isActive = activeCategory === category.id
        return (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-4 py-2 rounded-lg font-medium transition  border border-amber-100 ${
              isActive
                ? "bg-[#e0b75a] text-[#fffbf1] border-[#e0b75a] hover:bg-[#d4a72f]"
                : "bg-[#fffdf8] text-[#5a4f3c] border-[#e0b75a] hover:bg-[#fff8e1]"
            }`}
          >
            <span className="mr-2">{category.icon}</span>
            {category.name}
          </button>
        )
      })}
    </div>
  )
}
