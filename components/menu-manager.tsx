"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Save, X } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  category: string
  image: string
  vegetarian: boolean
  spicy: boolean
  special: boolean
}

const initialMenuItems: MenuItem[] = [
  {
    id: 1,
    name: "Doro Wat",
    description: "Spicy chicken stew with hard-boiled eggs",
    price: 350,
    category: "Meat Dishes",
    image: "/doro-wat-ethiopian-chicken-stew-with-hard-boiled-e.jpg",
    vegetarian: false,
    spicy: true,
    special: true,
  },
  {
    id: 2,
    name: "Kitfo",
    description: "Minced raw beef with mitmita spice and Ethiopian butter",
    price: 400,
    category: "Meat Dishes",
    image: "/kitfo-ethiopian-minced-raw-beef-with-mitmita-spice.jpg",
    vegetarian: false,
    spicy: true,
    special: true,
  },
  {
    id: 3,
    name: "Beyaynetu",
    description: "Vegetarian platter with various lentils and vegetables",
    price: 280,
    category: "Vegetarian",
    image: "/beyaynetu-ethiopian-vegetarian-platter-with-variou.jpg",
    vegetarian: true,
    spicy: false,
    special: false,
  },
]

export function MenuManager() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems)
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState<Partial<MenuItem>>({
    name: "",
    description: "",
    price: 0,
    category: "Meat Dishes",
    image: "/ethiopian-food.jpg",
    vegetarian: false,
    spicy: false,
    special: false,
  })

  const handleAdd = () => {
    const newItem: MenuItem = {
      id: Date.now(),
      name: formData.name || "",
      description: formData.description || "",
      price: formData.price || 0,
      category: formData.category || "Meat Dishes",
      image: formData.image || "/ethiopian-food.jpg",
      vegetarian: formData.vegetarian || false,
      spicy: formData.spicy || false,
      special: formData.special || false,
    }
    setMenuItems([...menuItems, newItem])
    setIsAdding(false)
    setFormData({
      name: "",
      description: "",
      price: 0,
      category: "Meat Dishes",
      image: "/ethiopian-food.jpg",
      vegetarian: false,
      spicy: false,
      special: false,
    })
  }

  const handleEdit = (id: number) => {
    const item = menuItems.find((i) => i.id === id)
    if (item) {
      setFormData(item)
      setEditingId(id)
    }
  }

  const handleUpdate = () => {
    setMenuItems(menuItems.map((item) => (item.id === editingId ? { ...item, ...formData } : item)))
    setEditingId(null)
    setFormData({
      name: "",
      description: "",
      price: 0,
      category: "Meat Dishes",
      image: "/ethiopian-food.jpg",
      vegetarian: false,
      spicy: false,
      special: false,
    })
  }

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      setMenuItems(menuItems.filter((item) => item.id !== id))
    }
  }

  const handleCancel = () => {
    setIsAdding(false)
    setEditingId(null)
    setFormData({
      name: "",
      description: "",
      price: 0,
      category: "Meat Dishes",
      image: "/ethiopian-food.jpg",
      vegetarian: false,
      spicy: false,
      special: false,
    })
  }

  return (
    <div className="space-y-6">
      {/* Add New Item Button */}
      {!isAdding && !editingId && (
        <Card>
          <CardContent className="pt-6">
            <Button onClick={() => setIsAdding(true)} className="w-full md:w-auto">
              <Plus className="mr-2 h-5 w-5" />
              Add New Menu Item
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Form */}
      {(isAdding || editingId) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl">{editingId ? "Edit Menu Item" : "Add New Menu Item"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Dish name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (ETB) *</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the dish..."
                className="min-h-20"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="Meat Dishes">Meat Dishes</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Drinks">Drinks</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">Image URL</Label>
                <Input
                  id="image"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="/path/to/image.jpg"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.vegetarian}
                  onChange={(e) => setFormData({ ...formData, vegetarian: e.target.checked })}
                  className="h-4 w-4"
                />
                <span className="text-sm">Vegetarian</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.spicy}
                  onChange={(e) => setFormData({ ...formData, spicy: e.target.checked })}
                  className="h-4 w-4"
                />
                <span className="text-sm">Spicy</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.special}
                  onChange={(e) => setFormData({ ...formData, special: e.target.checked })}
                  className="h-4 w-4"
                />
                <span className="text-sm">House Special</span>
              </label>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button onClick={editingId ? handleUpdate : handleAdd} className="flex-1 sm:flex-none">
                <Save className="mr-2 h-5 w-5" />
                {editingId ? "Update Item" : "Add Item"}
              </Button>
              <Button variant="outline" onClick={handleCancel} className="flex-1 sm:flex-none bg-transparent">
                <X className="mr-2 h-5 w-5" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Menu Items List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {menuItems.map((item) => (
          <Card key={item.id}>
            <CardContent className="p-4">
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-lg text-foreground line-clamp-1">{item.name}</h3>
                  <Badge variant="secondary">{item.category}</Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.vegetarian && (
                    <Badge variant="outline" className="text-xs">
                      Vegetarian
                    </Badge>
                  )}
                  {item.spicy && (
                    <Badge variant="outline" className="text-xs">
                      Spicy
                    </Badge>
                  )}
                  {item.special && (
                    <Badge variant="outline" className="text-xs">
                      Special
                    </Badge>
                  )}
                </div>
                <p className="text-xl font-bold text-primary">{item.price} ETB</p>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(item.id)} className="flex-1">
                    <Edit className="mr-1 h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="mr-1 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
