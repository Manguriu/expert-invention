import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wrench, Zap, Cog, Gauge, Settings, Hammer, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: <Wrench className="h-12 w-12" />,
      title: "General Maintenance",
      description: "Keep your vehicle running at peak performance with our comprehensive maintenance services.",
      features: [
        "Oil changes and fluid services",
        "Brake inspection and repair",
        "Tire rotation and alignment",
        "Battery and electrical system checks",
        "Scheduled maintenance programs",
      ],
      price: "Starting at $89",
    },
    {
      icon: <Gauge className="h-12 w-12" />,
      title: "Diagnostics & Troubleshooting",
      description: "Advanced diagnostic equipment to identify and resolve any automotive issue quickly.",
      features: [
        "Computer diagnostic scans",
        "Engine performance analysis",
        "Electrical system diagnostics",
        "Transmission diagnostics",
        "ABS and airbag system checks",
      ],
      price: "Starting at $129",
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: "Performance Tuning",
      description: "Unlock your engine's true potential with professional ECU tuning and performance modifications.",
      features: [
        "ECU remapping and tuning",
        "Dyno testing and optimization",
        "Cold air intake installation",
        "Exhaust system upgrades",
        "Turbo and supercharger work",
      ],
      price: "Starting at $499",
    },
    {
      icon: <Cog className="h-12 w-12" />,
      title: "Engine Swaps",
      description: "Complete engine replacement services from stock rebuilds to high-performance swaps.",
      features: [
        "Engine removal and installation",
        "Wiring harness adaptation",
        "Cooling system modifications",
        "Fuel system upgrades",
        "ECU programming and setup",
      ],
      price: "Quote Required",
    },
    {
      icon: <Settings className="h-12 w-12" />,
      title: "Transmission Repairs",
      description: "Expert transmission service from routine maintenance to complete rebuilds.",
      features: [
        "Automatic transmission service",
        "Manual transmission repairs",
        "Clutch replacement",
        "Differential service",
        "Driveline repairs",
      ],
      price: "Starting at $299",
    },
    {
      icon: <Hammer className="h-12 w-12" />,
      title: "Custom Fabrication",
      description: "One-off custom parts and modifications tailored to your specific needs.",
      features: [
        "Custom exhaust fabrication",
        "Roll cage installation",
        "Suspension modifications",
        "Turbo kit fabrication",
        "Custom mounting solutions",
      ],
      price: "Quote Required",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-yellow-500 text-slate-900 mb-6">OUR SERVICES</Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Professional <span className="text-purple-400">Automotive</span> Services
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            From routine maintenance to complete performance overhauls, we provide comprehensive automotive services
            with the expertise and passion your vehicle deserves.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-slate-700 border-slate-600 hover:border-yellow-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-yellow-400">{service.icon}</div>
                    <div>
                      <CardTitle className="text-2xl text-white">{service.title}</CardTitle>
                      <Badge className="bg-purple-500 text-white mt-2">{service.price}</Badge>
                    </div>
                  </div>
                  <p className="text-gray-300">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6 bg-yellow-500 hover:bg-yellow-600 text-slate-900">
                    Get Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specialization Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-purple-500 text-white mb-4">SPECIALIZATION</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              <span className="text-yellow-400">Subaru</span> Performance Experts
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              While we service all makes and models, our passion lies with Subaru performance. From WRX STIs to BRZs, we
              know these machines inside and out.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800 border-slate-700 text-center">
              <CardContent className="p-8">
                <div className="text-6xl font-bold text-yellow-400 mb-4">500+</div>
                <h3 className="text-xl font-bold text-white mb-2">Subarus Serviced</h3>
                <p className="text-gray-300">Years of experience with Subaru vehicles</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 text-center">
              <CardContent className="p-8">
                <div className="text-6xl font-bold text-purple-400 mb-4">50+</div>
                <h3 className="text-xl font-bold text-white mb-2">Engine Swaps</h3>
                <p className="text-gray-300">Complete engine replacements and upgrades</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 text-center">
              <CardContent className="p-8">
                <div className="text-6xl font-bold text-orange-400 mb-4">100%</div>
                <h3 className="text-xl font-bold text-white mb-2">Satisfaction Rate</h3>
                <p className="text-gray-300">Customer satisfaction guaranteed</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-yellow-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and quote. Let's discuss how we can help transform your vehicle
            into the machine you've always dreamed of.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-4">
                Get Free Quote
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 bg-transparent"
            >
              Call: (555) 123-4567
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
