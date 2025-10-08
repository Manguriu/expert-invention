import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Users, Clock, Heart, Wrench, Target } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Passion-Driven",
      description: "Every project is fueled by genuine love for automotive excellence",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Quality First",
      description: "We never compromise on quality, using only the best parts and techniques",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Customer Focused",
      description: "Your vision becomes our mission, with transparent communication throughout",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Reliable Service",
      description: "On-time delivery and honest timelines you can count on",
    },
  ]

  const milestones = [
    {
      year: "2018",
      title: "The Beginning",
      description: "Started in a small garage with a passion for Subaru performance",
    },
    {
      year: "2020",
      title: "Expansion",
      description: "Moved to our current facility with advanced diagnostic equipment",
    },
    {
      year: "2022",
      title: "Recognition",
      description: "Became certified Subaru performance specialists",
    },
    {
      year: "2024",
      title: "Innovation",
      description: "Introduced custom fabrication services and dyno tuning",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-yellow-500 text-slate-900 mb-6">OUR STORY</Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Built from the <span className="text-purple-400">Ashes</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Remnant Garage was born from a simple belief: every machine deserves to reach its full potential. What
                started as a passion project in a small garage has evolved into a premier automotive service center
                specializing in performance builds and precision craftsmanship.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-8 py-3">Get in Touch</Button>
                </Link>
                <Link href="/services">
                  <Button
                    variant="outline"
                    className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-slate-900 px-8 py-3 bg-transparent"
                  >
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Mechanic at work"
                width={800}
                height={600}
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-yellow-500 text-slate-900 p-6 rounded-lg">
                <div className="text-3xl font-bold">6+</div>
                <div className="text-sm font-medium">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-purple-500 text-white mb-4">OUR MISSION</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Where <span className="text-yellow-400">Machines</span> Meet Passion
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Our mission is simple: to transform ordinary vehicles into extraordinary machines. We believe that every
              car has untapped potential, and with the right expertise, passion, and attention to detail, we can unlock
              performance that exceeds expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="bg-slate-700 border-slate-600 text-center hover:border-yellow-500 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="text-yellow-400 mb-4 flex justify-center">{value.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-300">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-orange-500 text-white mb-4">OUR JOURNEY</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The <span className="text-purple-400">Remnant</span> Story
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From humble beginnings to becoming the go-to destination for performance enthusiasts, here's how we've
              grown while staying true to our core values.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-yellow-500"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8"}`}>
                    <Card className="bg-slate-800 border-slate-700">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-yellow-400 mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-bold text-white mb-3">{milestone.title}</h3>
                        <p className="text-gray-300">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="relative z-10 w-4 h-4 bg-yellow-500 rounded-full border-4 border-slate-900"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-yellow-500 text-slate-900 mb-6">EXPERTISE</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                <span className="text-purple-400">Subaru</span> Specialists
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                While we work on all makes and models, our heart belongs to Subaru. From the iconic WRX STI to the
                nimble BRZ, we understand these machines like no one else. Our expertise comes from years of hands-on
                experience, continuous learning, and an unwavering passion for the boxer engine.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-400 mb-2">500+</div>
                  <div className="text-gray-300">Subarus Serviced</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-400 mb-2">50+</div>
                  <div className="text-gray-300">Engine Builds</div>
                </div>
              </div>

              <div className="flex gap-4">
                <Wrench className="h-6 w-6 text-yellow-400 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">Certified Technicians</h4>
                  <p className="text-gray-300">ASE certified with specialized Subaru training</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="STI Engine Bay"
                width={300}
                height={300}
                className="rounded-lg"
              />
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="BRZ Build"
                width={300}
                height={300}
                className="rounded-lg"
              />
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="Forester XT"
                width={300}
                height={300}
                className="rounded-lg"
              />
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="Legacy GT"
                width={300}
                height={300}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-purple-500 text-white mb-6">OUR PHILOSOPHY</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Built to <span className="text-yellow-400">Perform</span>
          </h2>

          <div className="max-w-4xl mx-auto">
            <blockquote className="text-2xl md:text-3xl text-gray-300 italic mb-8 leading-relaxed">
              "Every machine that leaves our garage carries a piece of our soul. We don't just fix cars; we resurrect
              dreams, unleash potential, and create legends that will outlast us all."
            </blockquote>
            <div className="text-yellow-400 font-bold text-xl">- The Remnant Garage Team</div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <Target className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Precision</h3>
                <p className="text-gray-300">Every bolt, every wire, every component placed with surgical precision</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <Heart className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Passion</h3>
                <p className="text-gray-300">Driven by genuine love for automotive excellence and performance</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <Award className="h-12 w-12 text-orange-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Excellence</h3>
                <p className="text-gray-300">Committed to delivering results that exceed expectations every time</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-20 bg-gradient-to-r from-purple-600 to-yellow-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Join the Remnant Family</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Ready to transform your ride? Let's discuss your vision and create something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-4">
                Start Your Project
              </Button>
            </Link>
            <Link href="/gallery">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 bg-transparent"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section> */}
    </div>
  )
}
