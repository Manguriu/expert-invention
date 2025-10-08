"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Phone, Mail, Clock, Instagram, Youtube, Facebook } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Footer() {
  const quickLinks = [
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Book Appointment", href: "/contact" },
  ]

  const services = ["General Maintenance", "Performance Tuning", "Engine Swaps", "Diagnostics", "Custom Fabrication"]

  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    // Simulate subscription
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("Newsletter subscription:", email)
    setIsSubscribed(true)
    setEmail("")

    // Reset after 3 seconds
    setTimeout(() => setIsSubscribed(false), 3000)
  }

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logo.png"
              alt="Remnant Garage"
              width={200}
              height={80}
              className="h-16 w-auto mb-6"
            />
            <p className="text-gray-300 mb-6">
              Where machines meet passion. Professional automotive services specializing in Subaru performance and
              beyond.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" className="bg-pink-600 hover:bg-pink-700 text-white">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                <Youtube className="h-4 w-4" />
              </Button>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-yellow-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link href="/services" className="text-gray-300 hover:text-yellow-400 transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-gray-300">123 Performance Drive</p>
                  <p className="text-gray-300">Tuner Town, TT 12345</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-yellow-400" />
                <p className="text-gray-300">(555) 123-4567</p>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <p className="text-gray-300">info@remnantgarage.com</p>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-gray-300">Mon-Fri: 8AM-6PM</p>
                  <p className="text-gray-300">Sat: 9AM-4PM</p>
                  <p className="text-gray-300">Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-slate-800 bg-slate-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Stay Updated</h3>
              <p className="text-gray-300">Get the latest news on builds, tips, and special offers.</p>
            </div>
            <div className="w-full md:w-auto">
              {isSubscribed ? (
                <div className="text-center">
                  <div className="text-green-400 text-2xl mb-2">✓</div>
                  <p className="text-green-400">Thanks for subscribing!</p>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400 md:w-64"
                  />
                  <Button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-6">
                    Subscribe
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Remnant Garage. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-yellow-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-yellow-400 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
