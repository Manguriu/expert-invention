"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Eye, ArrowRight } from "lucide-react"

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const projects = [
    {
      title: "2018 STI Stage 3 Build",
      category: "Performance Build",
      description: "Complete performance overhaul with custom tune, forged internals, and aggressive styling.",
      beforeImage: "/stock-subaru-wrx-sti.png",
      afterImage: "/placeholder-i9h30.png",
      specs: ["400+ HP", "Forged Internals", "Custom Tune", "Full Exhaust"],
    },
    {
      title: "EJ257 Engine Rebuild",
      category: "Engine Work",
      description: "Complete engine rebuild with upgraded components and precision machining.",
      beforeImage: "/worn-disassembled-engine.png",
      afterImage: "/rebuilt-performance-engine.png",
      specs: ["Forged Pistons", "Ported Heads", "Balanced Assembly", "New Turbo"],
    },
    {
      title: "Custom Exhaust Fabrication",
      category: "Custom Fab",
      description: "Hand-fabricated stainless steel exhaust system with perfect fitment.",
      beforeImage: "/car-stock-exhaust.png",
      afterImage: "/placeholder-k29c8.png",
      specs: ['3" Stainless', "Custom Bends", "Performance Mufflers", "Perfect Fit"],
    },
    {
      title: "BRZ Turbo Conversion",
      category: "Forced Induction",
      description: "Complete turbo kit installation with supporting modifications.",
      beforeImage: "/placeholder.svg?height=400&width=600",
      afterImage: "/placeholder.svg?height=400&width=600",
      specs: ["Turbo Kit", "Intercooler", "Fuel System", "ECU Tune"],
    },
    {
      title: "Transmission Rebuild",
      category: "Drivetrain",
      description: "Complete 6-speed manual transmission rebuild with upgraded components.",
      beforeImage: "/placeholder.svg?height=400&width=600",
      afterImage: "/placeholder.svg?height=400&width=600",
      specs: ["New Synchros", "Upgraded Clutch", "Short Shifter", "LSD Install"],
    },
    {
      title: "Paint Correction & Detail",
      category: "Bodywork",
      description: "Complete paint correction and ceramic coating application.",
      beforeImage: "/placeholder.svg?height=400&width=600",
      afterImage: "/placeholder.svg?height=400&width=600",
      specs: ["Paint Correction", "Ceramic Coating", "Interior Detail", "Engine Bay Clean"],
    },
  ]

  const categories = [
    "All",
    "Performance Build",
    "Engine Work",
    "Custom Fab",
    "Forced Induction",
    "Drivetrain",
    "Bodywork",
  ]

  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter)

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-yellow-500 text-slate-900 mb-6">GALLERY</Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-purple-400">Masterpieces</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Every project tells a story of transformation. From stock to spectacular, witness the evolution of machines
            brought back to life with passion and precision.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-slate-800 border-b border-slate-700">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <Button
                key={index}
                onClick={() => setActiveFilter(category)}
                variant={activeFilter === category ? "default" : "outline"}
                className={
                  activeFilter === category
                    ? "bg-yellow-500 text-slate-900 hover:bg-yellow-600"
                    : "border-slate-600 text-gray-300 hover:border-yellow-500 hover:text-yellow-400"
                }
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="text-center mt-4">
            <p className="text-gray-400">
              Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}
              {activeFilter !== "All" && ` in ${activeFilter}`}
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid gap-12">
            {filteredProjects.map((project, index) => (
              <Card key={index} className="bg-slate-700 border-slate-600 overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-8 p-8">
                    {/* Project Info */}
                    <div className="space-y-6">
                      <div>
                        <Badge className="bg-purple-500 text-white mb-4">{project.category}</Badge>
                        <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
                        <p className="text-gray-300 text-lg">{project.description}</p>
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-yellow-400 mb-3">Key Specifications</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {project.specs.map((spec, specIndex) => (
                            <div key={specIndex} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                              <span className="text-gray-300">{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900">
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Button>
                    </div>

                    {/* Before/After Images */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-bold text-white mb-3">Before</h4>
                        <div className="relative rounded-lg overflow-hidden">
                          <Image
                            src={project.beforeImage || "/placeholder.svg"}
                            alt={`${project.title} - Before`}
                            width={600}
                            height={400}
                            className="w-full h-64 object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-red-500 text-white">BEFORE</Badge>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-white mb-3">After</h4>
                        <div className="relative rounded-lg overflow-hidden">
                          <Image
                            src={project.afterImage || "/placeholder.svg"}
                            alt={`${project.title} - After`}
                            width={600}
                            height={400}
                            className="w-full h-64 object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-green-500 text-white">AFTER</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-400 text-xl">No projects found in this category.</p>
              <Button
                onClick={() => setActiveFilter("All")}
                className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-slate-900"
              >
                Show All Projects
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Under the Hood Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-orange-500 text-white mb-4">UNDER THE HOOD</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The <span className="text-yellow-400">Details</span> Matter
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Take a closer look at the precision and craftsmanship that goes into every build.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Engine Bay Perfection",
                image: "/placeholder.svg?height=300&width=400",
                description: "Every wire, hose, and component placed with precision",
              },
              {
                title: "Custom Fabrication",
                image: "/placeholder.svg?height=300&width=400",
                description: "Hand-crafted solutions for unique challenges",
              },
              {
                title: "Attention to Detail",
                image: "/placeholder.svg?height=300&width=400",
                description: "Quality you can see in every component",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 overflow-hidden group hover:border-yellow-500 transition-colors"
              >
                <div className="relative">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-20 bg-gradient-to-r from-yellow-500 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Ready for Your Transformation?</h2>
          <p className="text-xl text-slate-800 mb-8 max-w-2xl mx-auto">
            Your project could be the next masterpiece in our gallery. Let's discuss your vision.
          </p>
          <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4">
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section> */}
    </div>
  )
}
