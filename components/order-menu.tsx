"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Leaf, Flame, Plus, Minus } from "lucide-react"
import { useOrderStore } from "@/lib/order-store"

const menuItems = [
  {
    id: 1,
    name: "Doro Wat",
    description: "Traditional chicken stew with berbere spices and hard-boiled eggs",
    price: 450,
    category: "meat",
    image: "/doro-wat-ethiopian-chicken-stew-with-hard-boiled-e.jpg",
    spicy: true,
  },
  {
    id: 2,
    name: "Kitfo",
    description: "Minced raw beef marinated in mitmita and spiced butter",
    price: 380,
    category: "meat",
    image: "/kitfo-ethiopian-minced-raw-beef-with-mitmita-spice.jpg",
    spicy: true,
  },
  {
    id: 3,
    name: "Beyaynetu",
    description: "Vegetarian platter with lentils, vegetables, and traditional sides",
    price: 320,
    category: "vegetarian",
    image: "/beyaynetu-ethiopian-vegetarian-platter-with-variou.jpg",
    vegetarian: true,
  },
  {
    id: 4,
    name: "Tibs",
    description: "Sautéed beef with onions, peppers, and Ethiopian spices",
    price: 420,
    category: "meat",
    image: "/ethiopian-tibs-sauteed-meat-with-vegetables.jpg",
    spicy: true,
  },
  {
    id: 5,
    name: "Shiro Wat",
    description: "Creamy chickpea stew with garlic, onions, and berbere",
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
    description: "Red lentils cooked in berbere sauce",
    price: 240,
    category: "vegetarian",
    image: "/ethiopian-misir-wat-red-lentils.jpg",
    vegetarian: true,
    spicy: true,
  },
  {
    id: 8,
    name: "Zilzil Tibs",
    description: "Strips of tender beef grilled with peppers and onions",
    price: 480,
    category: "meat",
    image: "/ethiopian-zilzil-tibs-grilled-beef-strips.jpg",
  },
]

export function OrderMenu() {
  const { addItem, removeItem, getItemQuantity } = useOrderStore()

  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground mb-6">Menu</h2>
      <div className="grid gap-4">
        {menuItems.map((item) => {
          const quantity = getItemQuantity(item.id)
          return (
            <Card key={item.id} className="overflow-hidden py-0">
              <div className="flex flex-col sm:flex-row">
                <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 flex gap-2">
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
                </div>
                <CardContent className="flex-1 p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2">{item.name}</h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
                      <span className="text-2xl font-bold text-primary">{item.price} ETB</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {quantity > 0 ? (
                        <>
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => removeItem(item.id)}
                            className="h-10 w-10"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="text-lg font-semibold min-w-[2rem] text-center">{quantity}</span>
                          <Button size="icon" onClick={() => addItem({ ...item, quantity: 1 })} className="h-10 w-10">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <Button onClick={() => addItem({ ...item, quantity: 1 })} className="min-w-[120px]">
                          Add to Cart
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
