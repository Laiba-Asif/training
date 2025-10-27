"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["Building 56, E Ring Road", "Street 922, Doha, Qatar"],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+974 4466 4321", "+974 5555 1234"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@leaders.qa", "admissions@leaders.qa"],
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Sunday - Thursday", "9:00 AM - 6:00 PM"],
    },
  ]

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <section className="flex-1 flex items-center justify-center py-20 bg-background">
          <div className="container mx-auto px-4">
            <Card className="max-w-2xl mx-auto text-center border-border shadow-xl">
              <CardHeader className="pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="text-white" size={40} />
                </div>
                <CardTitle className="text-3xl mb-4">Message Sent Successfully!</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  Thank you for contacting Leaders Training Centre. We've received your message and will respond within
                  24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <a href="/">Return to Home</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-secondary text-primary hover:bg-secondary/90 text-sm px-4 py-2">Contact Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight text-balance">
              Let's Start a Conversation
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed text-pretty">
              Have questions about our programs? Want to discuss corporate training? We're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {contactInfo.map((info, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                    <info.icon className="text-white" size={24} />
                  </div>
                  <CardTitle className="text-lg mb-3">{info.title}</CardTitle>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <Card className="border-border shadow-xl">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <MessageCircle className="text-primary" size={32} />
                    <CardTitle className="text-2xl md:text-3xl">Send Us a Message</CardTitle>
                  </div>
                  <CardDescription className="text-base">
                    Fill out the form and we'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input id="firstName" placeholder="John" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input id="lastName" placeholder="Doe" required />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="john.doe@example.com" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+974 XXXX XXXX" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Select required>
                        <SelectTrigger id="subject">
                          <SelectValue placeholder="What can we help you with?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="courses">Course Information</SelectItem>
                          <SelectItem value="corporate">Corporate Training</SelectItem>
                          <SelectItem value="enrollment">Enrollment Questions</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea id="message" placeholder="Tell us how we can help you..." rows={5} required />
                    </div>

                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-base py-6">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map and Additional Info */}
            <div className="space-y-6">
              <Card className="border-border shadow-xl overflow-hidden">
                <div className="aspect-video bg-muted relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.5989!2d51.5310!3d25.2854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE3JzA3LjQiTiA1McKwMzEnNTEuNiJF!5e0!3m2!1sen!2sqa!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Leaders Training Centre Location"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-foreground mb-2">Find Us in Doha</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Our training center is conveniently located in the heart of Doha with easy access to public
                    transportation and ample parking facilities.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border shadow-xl bg-gradient-to-br from-primary to-primary/90">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-xl text-white mb-4">Quick Response Guarantee</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="text-secondary shrink-0 mt-0.5" size={20} />
                      <p className="text-white/90 text-sm">Email inquiries answered within 24 hours</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="text-secondary shrink-0 mt-0.5" size={20} />
                      <p className="text-white/90 text-sm">Phone support during business hours</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="text-secondary shrink-0 mt-0.5" size={20} />
                      <p className="text-white/90 text-sm">WhatsApp available for quick questions</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
