"use client"

import type React from "react"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, Calendar, MessageSquare, Wrench, Instagram, Youtube, Facebook } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    vehicleMake: "",
    vehicleModel: "",
    service: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleServiceChange = (value: string) => {
    setFormData({
      ...formData,
      service: value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    console.log("Form submitted:", formData)
    setIsSubmitted(true)
    setIsLoading(false)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        vehicleMake: "",
        vehicleModel: "",
        service: "",
        message: "",
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      details: ["123 Performance Drive", "Tuner Town, TT 12345"],
      action: "Get Directions",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: ["(555) 123-4567", "Call or Text"],
      action: "Call Now",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: ["info@remnantgarage.com", "Quick Response Guaranteed"],
      action: "Send Email",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Hours",
      details: ["Mon-Fri: 8AM-6PM", "Sat: 9AM-4PM", "Sun: Closed"],
      action: "Book Appointment",
    },
  ]

  const services = [
    "General Maintenance",
    "Performance Tuning",
    "Engine Swap",
    "Transmission Repair",
    "Diagnostics",
    "Custom Fabrication",
    "Paint & Bodywork",
    "Other",
  ]

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-yellow-500 text-slate-900 mb-6">GET IN TOUCH</Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Let's Build Something <span className="text-purple-400">Epic</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Ready to transform your ride? We're here to help bring your automotive dreams to life. Get in touch today
            for a free consultation and quote.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="bg-slate-700 border-slate-600 hover:border-yellow-500 transition-colors text-center"
              >
                <CardContent className="p-6">
                  <div className="text-yellow-400 mb-4 flex justify-center">{info.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{info.title}</h3>
                  <div className="space-y-1 mb-4">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-300">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <Button className="bg-purple-500 hover:bg-purple-600 text-white w-full">{info.action}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-2">
                  <MessageSquare className="h-6 w-6 text-yellow-400" />
                  Send Us a Message
                </CardTitle>
                <p className="text-gray-300">Fill out the form below and we'll get back to you within 24 hours.</p>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="text-green-400 text-6xl mb-4">✓</div>
                    <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-gray-300">Thanks for reaching out. We'll contact you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-white mb-2 block">First Name</label>
                        <Input
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="John"
                          required
                          className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-white mb-2 block">Last Name</label>
                        <Input
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Doe"
                          required
                          className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-white mb-2 block">Email</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        required
                        className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-white mb-2 block">Phone</label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(555) 123-4567"
                        required
                        className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-white mb-2 block">Vehicle Make</label>
                        <Input
                          name="vehicleMake"
                          value={formData.vehicleMake}
                          onChange={handleInputChange}
                          placeholder="Subaru"
                          className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-white mb-2 block">Vehicle Model</label>
                        <Input
                          name="vehicleModel"
                          value={formData.vehicleModel}
                          onChange={handleInputChange}
                          placeholder="WRX STI"
                          className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-white mb-2 block">Service Needed</label>
                      <Select onValueChange={handleServiceChange} value={formData.service}>
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          {services.map((service, index) => (
                            <SelectItem key={index} value={service.toLowerCase().replace(/\s+/g, "-")}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-white mb-2 block">Message</label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your project, goals, and any specific requirements..."
                        rows={4}
                        required
                        className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold py-3"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-900 mr-2"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Mail className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-0">
                  <div className="h-64 bg-slate-700 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                      <p className="text-white font-bold">Interactive Map</p>
                      <p className="text-gray-300 text-sm">123 Performance Drive, Tuner Town</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Booking */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-purple-400" />
                    Quick Booking
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">
                    Need to schedule an appointment quickly? Use our online booking system.
                  </p>
                  <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                    <Calendar className="mr-2 h-4 w-4" />
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-orange-400" />
                    Emergency Service
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">
                    Breakdown or urgent repair needed? We offer emergency services for critical situations.
                  </p>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    <Phone className="mr-2 h-4 w-4" />
                    Emergency Line
                  </Button>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Follow Our Work</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">
                    Stay updated with our latest builds and behind-the-scenes content.
                  </p>
                  <div className="flex gap-4">
                    <Button size="sm" className="bg-pink-600 hover:bg-pink-700 text-white">
                      <Instagram className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                      <Facebook className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                      <Youtube className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Facebook className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-purple-500 text-white mb-4">FAQ</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked <span className="text-yellow-400">Questions</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-3">How long does a typical service take?</h3>
                <p className="text-gray-300">
                  Service times vary depending on the work needed. Basic maintenance typically takes 2-4 hours, while
                  performance builds can take several weeks. We'll provide a detailed timeline during consultation.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-3">Do you work on all car brands?</h3>
                <p className="text-gray-300">
                  While we specialize in Subaru vehicles, we service all makes and models. Our expertise with
                  performance modifications extends across many automotive brands.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-3">What's included in your warranty?</h3>
                <p className="text-gray-300">
                  We offer comprehensive warranties on all our work, typically 12 months or 12,000 miles. Performance
                  modifications come with specialized warranties based on the specific work performed.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-white mb-3">Can I watch my car being worked on?</h3>
                <p className="text-gray-300">
                  We encourage customers to visit and see their projects in progress. We believe in transparency and
                  love sharing our passion with fellow enthusiasts.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-500 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Your Dream Build Awaits</h2>
          <p className="text-xl text-slate-800 mb-8 max-w-2xl mx-auto">
            Don't wait to transform your ride. Contact us today and let's start building something extraordinary
            together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4">
              <Phone className="mr-2 h-5 w-5" />
              Call Now: (555) 123-4567
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-8 py-4 bg-transparent"
            >
              <Mail className="mr-2 h-5 w-5" />
              Send Message
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
