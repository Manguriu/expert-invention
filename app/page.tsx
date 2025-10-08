import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wrench, Zap, Cog, Gauge, Phone, Calendar, Star, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "General Maintenance",
      description: "Keep your ride running smooth with our comprehensive maintenance services",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Performance Tuning",
      description: "Unlock your engine's true potential with professional tuning",
    },
    {
      icon: <Cog className="h-8 w-8" />,
      title: "Engine Swaps",
      description: "Complete engine replacement and upgrade services",
    },
    {
      icon: <Gauge className="h-8 w-8" />,
      title: "Diagnostics",
      description: "Advanced diagnostic tools to identify and solve any issue",
    },
  ]

  const testimonials = [
    {
      name: "Mike Rodriguez",
      car: "2018 Subaru WRX STI",
      review: "Remnant Garage transformed my STI into a beast! The attention to detail is incredible.",
      rating: 5,
    },
    {
      name: "Sarah Chen",
      car: "2020 Subaru Forester",
      review: "Professional service and honest pricing. They explained everything clearly.",
      rating: 5,
    },
    {
      name: "Jake Thompson",
      car: "2019 Subaru BRZ",
      review: "Best garage in town! My BRZ has never run better after their tune.",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 bg-[url('/automotive-garage-workshop.png')] bg-cover bg-center opacity-10" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="mb-8">
            <Image
              src="/images/logo.png"
              alt="Remnant Garage Logo"
              width={400}
              height={400}
              className="mx-auto mb-8"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-yellow-400">WHERE MACHINES</span>
            <br />
            <span className="text-purple-400">MEET PASSION</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Built from the ashes, born to perform. Professional automotive services specializing in Subaru performance
            and beyond.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button
                size="lg"
                className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold px-8 py-4 text-lg"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-slate-900 px-8 py-4 text-lg bg-transparent"
              >
                <Phone className="mr-2 h-5 w-5" />
                Request Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-yellow-500 text-slate-900 mb-4">OUR EXPERTISE</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Services That <span className="text-purple-400">Deliver</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From routine maintenance to complete performance overhauls, we've got the skills and passion to handle it
              all.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-slate-700 border-slate-600 hover:border-yellow-500 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="text-yellow-400 mb-4 flex justify-center">{service.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-300">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-purple-500 text-white mb-4">SHOWCASE</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              <span className="text-yellow-400">Built</span> to Perfection
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every project tells a story. Here's a glimpse of the machines we've brought back to life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800 border-slate-700 overflow-hidden group hover:border-yellow-500 transition-colors">
              <div className="relative">
                <Image
                  src="/modified-blue-subaru-wrx-sti.png"
                  alt="Performance Build"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-yellow-500 text-slate-900">PERFORMANCE BUILD</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">2018 STI Stage 3</h3>
                <p className="text-gray-300">Complete performance overhaul with custom tune</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 overflow-hidden group hover:border-yellow-500 transition-colors">
              <div className="relative">
                <Image
                  src="/placeholder-0vl84.png"
                  alt="Engine Work"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-purple-500 text-white">ENGINE SWAP</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">EJ257 Rebuild</h3>
                <p className="text-gray-300">Complete engine rebuild with forged internals</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 overflow-hidden group hover:border-yellow-500 transition-colors">
              <div className="relative">
                <Image
                  src="/placeholder-dsfmz.png"
                  alt="Custom Work"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-orange-500 text-white">CUSTOM FAB</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">Custom Exhaust</h3>
                <p className="text-gray-300">Hand-fabricated performance exhaust system</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/gallery">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-8 py-3">
                View Full Gallery
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-yellow-500 text-slate-900 mb-4">TESTIMONIALS</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What Our <span className="text-purple-400">Customers</span> Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-slate-700 border-slate-600">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.review}"</p>
                  <div>
                    <p className="text-white font-bold">{testimonial.name}</p>
                    <p className="text-purple-400 text-sm">{testimonial.car}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-500 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Ready to Transform Your Ride?</h2>
          <p className="text-xl text-slate-800 mb-8 max-w-2xl mx-auto">
            Don't let your machine settle for ordinary. Let's build something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Appointment
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-8 py-4 bg-transparent"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now: (555) 123-4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
