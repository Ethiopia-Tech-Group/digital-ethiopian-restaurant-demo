'use client'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Leaf, Flame } from "lucide-react"
import { useOrderStore } from "@/lib/order-store"

const menuItems = [
  {
    id: 1,
    name: "Doro Wat",
    description: "Traditional chicken stew slow-cooked with berbere spices and served with hard-boiled eggs",
    price: 450,
    category: "meat",
    image: "/doro-wat-ethiopian-chicken-stew-with-hard-boiled-e.jpg",
    spicy: true,
    special: true,
  },
  {
    id: 2,
    name: "Kitfo",
    description: "Minced raw beef marinated in mitmita and spiced butter, served with ayib cheese",
    price: 380,
    category: "meat",
    image: "/kitfo-ethiopian-minced-raw-beef-with-mitmita-spice.jpg",
    spicy: true,
    special: true,
  },
  {
    id: 3,
    name: "Beyaynetu",
    description: "Vegetarian platter featuring a variety of lentils, vegetables, and traditional sides",
    price: 320,
    category: "vegetarian",
    image: "/beyaynetu-ethiopian-vegetarian-platter-with-variou.jpg",
    vegetarian: true,
    special: true,
  },
  {
    id: 4,
    name: "Tibs",
    description: "Sautéed beef or lamb with onions, peppers, and aromatic Ethiopian spices",
    price: 420,
    category: "meat",
    image: "/ethiopian-tibs-sauteed-meat-with-vegetables.jpg",
    spicy: true,
  },
  {
    id: 5,
    name: "Shiro Wat",
    description: "Creamy chickpea stew seasoned with garlic, onions, and berbere spices",
    price: 280,
    category: "vegetarian",
    image: "/ethiopian-shiro-wat-chickpea-stew.jpg",
    vegetarian: true,
  },
  {
    id: 6,
    name: "Gomen",
    description: "Collard greens sautéed with garlic, ginger, and spices",
    price: 220,
    category: "vegetarian",
    image: "/ethiopian-gomen-collard-greens.jpg",
    vegetarian: true,
  },
  {
    id: 7,
    name: "Misir Wat",
    description: "Red lentils cooked in berbere sauce with aromatic spices",
    price: 240,
    category: "vegetarian",
    image: "/ethiopian-misir-wat-red-lentils.jpg",
    vegetarian: true,
    spicy: true,
  },
  {
    id: 8,
    name: "Zilzil Tibs",
    description: "Strips of tender beef marinated and grilled with peppers and onions",
    price: 480,
    category: "meat",
    image: "/ethiopian-zilzil-tibs-grilled-beef-strips.jpg",
    special: true,
  },
  {
    id: 9,
    name: "Atkilt",
    description: "Mixed vegetables including cabbage, carrots, and potatoes with turmeric",
    price: 200,
    category: "vegetarian",
    image: "/ethiopian-atkilt-mixed-vegetables.jpg",
    vegetarian: true,
  },
  {
    id: 10,
    name: "Ethiopian Coffee",
    description: "Traditional coffee ceremony with freshly roasted and brewed beans",
    price: 80,
    category: "drinks",
    image: "/ethiopian-coffee-ceremony-traditional-pot.jpg",
  },
  {
    id: 11,
    name: "Tej",
    description: "Traditional honey wine, sweet and slightly fermented",
    price: 150,
    category: "drinks",
    image: "/ethiopian-tej-honey-wine-in-glass.jpg",
  },
  {
    id: 12,
    name: "Fresh Juice",
    description: "Seasonal fruit juices including mango, papaya, and avocado",
    price: 100,
    category: "drinks",
    image: "/fresh-tropical-fruit-juice-in-glass.jpg",
  },
]
interface MenuGridProps {
  activeCategory: string
}

export function MenuGrid({ activeCategory }: MenuGridProps) {
  const filteredItems = menuItems.filter((item) => {
    if (activeCategory === "all") return true
    if (activeCategory === "special") return item.special
    return item.category === activeCategory
  })
  const { addItem, removeItem, getItemQuantity } = useOrderStore()
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredItems.map((item) => (
        <Card key={item.id} className="overflow-hidden py-0 hover:shadow-lg transition-shadow">
          <div className="relative h-56">
            <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
            <div className="absolute top-3 right-3 flex gap-2">
              {item.vegetarian && (
                <Badge className="bg-primary/90 text-primary-foreground">
                  <Leaf className="h-3 w-3 mr-1" />
                  Veg
                </Badge>
              )}
              {item.spicy && (
                <Badge variant="destructive" className="bg-destructive/90">
                  <Flame className="h-3 w-3 mr-1" />
                  Spicy
                </Badge>
              )}
            </div>
            {item.special && (
              <div className="absolute top-3 left-3">
                <Badge className="bg-accent text-accent-foreground">House Special</Badge>
              </div>
            )}
          </div>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-foreground mb-2">{item.name}</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed text-sm">{item.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-primary">{item.price} ETB</span>
              <Button onClick={() => addItem({ ...item, quantity: 1 })} size="sm">Add to Cart</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
