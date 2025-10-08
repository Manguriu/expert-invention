"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Car, Wrench, Calendar } from "lucide-react"
import Link from "next/link"

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  // Dummy data for search results
  const allContent = [
    {
      type: "service",
      title: "Performance Tuning",
      description: "Unlock your engine's true potential with professional ECU tuning",
      category: "Services",
      price: "Starting at $499",
      link: "/services",
    },
    {
      type: "service",
      title: "Engine Swaps",
      description: "Complete engine replacement services from stock rebuilds to high-performance swaps",
      category: "Services",
      price: "Quote Required",
      link: "/services",
    },
    {
      type: "project",
      title: "2018 STI Stage 3 Build",
      description: "Complete performance overhaul with custom tune, forged internals, and aggressive styling",
      category: "Gallery",
      specs: "400+ HP, Forged Internals",
      link: "/gallery",
    },
    {
      type: "project",
      title: "EJ257 Engine Rebuild",
      description: "Complete engine rebuild with upgraded components and precision machining",
      category: "Gallery",
      specs: "Forged Pistons, Ported Heads",
      link: "/gallery",
    },
    {
      type: "info",
      title: "About Remnant Garage",
      description: "Learn about our story, mission, and passion for automotive excellence",
      category: "About",
      link: "/about",
    },
    {
      type: "contact",
      title: "Book an Appointment",
      description: "Schedule your service appointment online in just a few clicks",
      category: "Booking",
      link: "/booking",
    },
    {
      type: "service",
      title: "General Maintenance",
      description: "Keep your vehicle running at peak performance with comprehensive maintenance",
      category: "Services",
      price: "Starting at $89",
      link: "/services",
    },
    {
      type: "service",
      title: "Diagnostics & Troubleshooting",
      description: "Advanced diagnostic equipment to identify and resolve automotive issues",
      category: "Services",
      price: "Starting at $129",
      link: "/services",
    },
  ]

  const categories = ["All", "Services", "Gallery", "About", "Booking"]

  const filteredContent = allContent.filter((item) => {
    const matchesSearch =
      searchTerm === "" ||
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const getIcon = (type: string) => {
    switch (type) {
      case "service":
        return <Wrench className="h-5 w-5" />
      case "project":
        return <Car className="h-5 w-5" />
      case "contact":
        return <Calendar className="h-5 w-5" />
      default:
        return <Search className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "service":
        return "bg-yellow-500 text-slate-900"
      case "project":
        return "bg-purple-500 text-white"
      case "contact":
        return "bg-green-500 text-white"
      default:
        return "bg-blue-500 text-white"
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-yellow-500 text-slate-900 mb-4">SEARCH</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Find What You're <span className="text-purple-400">Looking For</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Search through our services, projects, and information to find exactly what you need.
          </p>
        </div>

        {/* Search Bar */}
        <Card className="bg-slate-800 border-slate-700 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search services, projects, or information..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                />
              </div>
              <div className="flex gap-2">
                <Filter className="text-gray-400 h-5 w-5 mt-3" />
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      className={
                        selectedCategory === category
                          ? "bg-yellow-500 text-slate-900 hover:bg-yellow-600"
                          : "border-slate-600 text-gray-300 hover:border-yellow-500"
                      }
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-400">
            Found {filteredContent.length} result{filteredContent.length !== 1 ? "s" : ""}
            {searchTerm && ` for "${searchTerm}"`}
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid gap-6">
          {filteredContent.map((item, index) => (
            <Card key={index} className="bg-slate-800 border-slate-700 hover:border-yellow-500 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-yellow-400">{getIcon(item.type)}</div>
                      <Badge className={getTypeColor(item.type)}>{item.type.toUpperCase()}</Badge>
                      <Badge variant="outline" className="border-slate-600 text-gray-300">
                        {item.category}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300 mb-4">{item.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-400">
                        {item.price && <span className="text-yellow-400 font-bold">{item.price}</span>}
                        {item.specs && <span className="text-purple-400">{item.specs}</span>}
                      </div>

                      <Link href={item.link}>
                        <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900">View Details</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredContent.length === 0 && (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-12 text-center">
              <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No Results Found</h3>
              <p className="text-gray-300 mb-6">Try adjusting your search terms or browse our categories below.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/services">
                  <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900">Browse Services</Button>
                </Link>
                <Link href="/gallery">
                  <Button
                    variant="outline"
                    className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-slate-900 bg-transparent"
                  >
                    View Gallery
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    className="border-slate-600 text-gray-300 hover:border-yellow-500 bg-transparent"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/booking">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900">
                <Calendar className="mr-2 h-4 w-4" />
                Book Appointment
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-slate-900 bg-transparent"
              >
                Get Quote
              </Button>
            </Link>
            <Link href="/services">
              <Button
                variant="outline"
                className="border-slate-600 text-gray-300 hover:border-yellow-500 bg-transparent"
              >
                <Wrench className="mr-2 h-4 w-4" />
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
