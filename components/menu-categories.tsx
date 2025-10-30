"use client"

import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", label: "All Dishes" },
  { id: "meat", label: "Meat Dishes" },
  { id: "vegetarian", label: "Vegetarian" },
  { id: "special", label: "House Specials" },
  { id: "drinks", label: "Drinks" },
]
interface MenuCategoriesProps {
  activeCategory: string
  setActiveCategory: (categoryId: string) => void
}

export function MenuCategories({ activeCategory, setActiveCategory }: MenuCategoriesProps) {
  return (
    <div className="mb-12">
      <div className="flex flex-wrap gap-3 justify-center">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={activeCategory === category.id ? "default" : "outline"}
            onClick={() => setActiveCategory(category.id)}
            className="min-w-[120px]"
          >
            {category.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
