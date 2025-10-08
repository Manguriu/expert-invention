"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Car, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [bookingData, setBookingData] = useState({
    service: "",
    date: "",
    time: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    vehicleMake: "",
    vehicleModel: "",
    vehicleYear: "",
    notes: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const services = [
    { name: "General Maintenance", duration: "2-4 hours", price: "$89+" },
    { name: "Performance Tuning", duration: "4-6 hours", price: "$499+" },
    { name: "Engine Diagnostics", duration: "1-2 hours", price: "$129+" },
    { name: "Oil Change", duration: "30 min", price: "$59+" },
    { name: "Brake Service", duration: "2-3 hours", price: "$199+" },
    { name: "Custom Consultation", duration: "1 hour", price: "Free" },
  ]

  const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setBookingData({
      ...bookingData,
      [name]: value,
    })
  }

  const handleSubmit = async () => {
    // Simulate booking submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log("Booking submitted:", bookingData)
    setIsSubmitted(true)
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Card className="bg-slate-800 border-slate-700 max-w-md w-full mx-4">
          <CardContent className="p-8 text-center">
            <div className="text-green-400 text-6xl mb-4">✓</div>
            <h2 className="text-2xl font-bold text-white mb-4">Booking Confirmed!</h2>
            <div className="space-y-2 text-gray-300 mb-6">
              <p>
                <strong>Service:</strong> {bookingData.service}
              </p>
              <p>
                <strong>Date:</strong> {bookingData.date}
              </p>
              <p>
                <strong>Time:</strong> {bookingData.time}
              </p>
              <p>
                <strong>Vehicle:</strong> {bookingData.vehicleYear} {bookingData.vehicleMake} {bookingData.vehicleModel}
              </p>
            </div>
            <p className="text-gray-300 mb-6">
              We've sent a confirmation email to {bookingData.email}. We'll call you at {bookingData.phone} to confirm
              details.
            </p>
            <Link href="/">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900">Back to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-yellow-500 text-slate-900 mb-4">BOOK APPOINTMENT</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Schedule Your <span className="text-purple-400">Service</span>
          </h1>
          <p className="text-xl text-gray-300">Book your appointment in just a few simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= stepNum ? "bg-yellow-500 text-slate-900" : "bg-slate-700 text-gray-400"
                  }`}
                >
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`w-16 h-1 mx-2 ${step > stepNum ? "bg-yellow-500" : "bg-slate-700"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-2">
                <Car className="h-6 w-6 text-yellow-400" />
                Select Service
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <div
                    key={index}
                    onClick={() => handleSelectChange("service", service.name)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      bookingData.service === service.name
                        ? "border-yellow-500 bg-yellow-500/10"
                        : "border-slate-600 hover:border-yellow-500/50"
                    }`}
                  >
                    <h3 className="text-lg font-bold text-white mb-2">{service.name}</h3>
                    <div className="flex justify-between text-sm text-gray-300">
                      <span>{service.duration}</span>
                      <span className="text-yellow-400 font-bold">{service.price}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-6">
                <Button
                  onClick={nextStep}
                  disabled={!bookingData.service}
                  className="bg-yellow-500 hover:bg-yellow-600 text-slate-900"
                >
                  Next Step
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Date & Time */}
        {step === 2 && (
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-2">
                <Calendar className="h-6 w-6 text-yellow-400" />
                Select Date & Time
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium text-white mb-2 block">Preferred Date</label>
                <Input
                  type="date"
                  name="date"
                  value={bookingData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split("T")[0]}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-white mb-2 block">Preferred Time</label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <Button
                      key={time}
                      onClick={() => handleSelectChange("time", time)}
                      variant={bookingData.time === time ? "default" : "outline"}
                      className={
                        bookingData.time === time
                          ? "bg-yellow-500 text-slate-900 hover:bg-yellow-600"
                          : "border-slate-600 text-gray-300 hover:border-yellow-500"
                      }
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between">
                <Button onClick={prevStep} variant="outline" className="border-slate-600 text-gray-300 bg-transparent">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={nextStep}
                  disabled={!bookingData.date || !bookingData.time}
                  className="bg-yellow-500 hover:bg-yellow-600 text-slate-900"
                >
                  Next Step
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Contact & Vehicle Info */}
        {step === 3 && (
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-2">
                <User className="h-6 w-6 text-yellow-400" />
                Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-white mb-2 block">First Name</label>
                  <Input
                    name="firstName"
                    value={bookingData.firstName}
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
                    value={bookingData.lastName}
                    onChange={handleInputChange}
                    placeholder="Doe"
                    required
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-white mb-2 block">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={bookingData.email}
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
                    value={bookingData.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 123-4567"
                    required
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-white mb-2 block">Vehicle Year</label>
                  <Input
                    name="vehicleYear"
                    value={bookingData.vehicleYear}
                    onChange={handleInputChange}
                    placeholder="2020"
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-white mb-2 block">Make</label>
                  <Input
                    name="vehicleMake"
                    value={bookingData.vehicleMake}
                    onChange={handleInputChange}
                    placeholder="Subaru"
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-white mb-2 block">Model</label>
                  <Input
                    name="vehicleModel"
                    value={bookingData.vehicleModel}
                    onChange={handleInputChange}
                    placeholder="WRX STI"
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-white mb-2 block">Additional Notes</label>
                <Textarea
                  name="notes"
                  value={bookingData.notes}
                  onChange={handleInputChange}
                  placeholder="Any specific concerns or requests..."
                  rows={3}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                />
              </div>

              <div className="flex justify-between">
                <Button onClick={prevStep} variant="outline" className="border-slate-600 text-gray-300 bg-transparent">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!bookingData.firstName || !bookingData.email || !bookingData.phone}
                  className="bg-yellow-500 hover:bg-yellow-600 text-slate-900"
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Confirm Booking
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
