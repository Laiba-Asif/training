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
import { CheckCircle, GraduationCap } from "lucide-react"
import { useState } from "react"

export default function EnrollPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const steps = [
    { number: 1, title: "Choose Your Program", description: "Select the course that matches your career goals" },
    { number: 2, title: "Complete Application", description: "Fill out the enrollment form with your details" },
    { number: 3, title: "Submit Documents", description: "Provide required documents and qualifications" },
    { number: 4, title: "Start Learning", description: "Begin your journey to professional excellence" },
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
                <CardTitle className="text-3xl mb-4">Application Submitted Successfully!</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  Thank you for your interest in Leaders Training Centre. Our admissions team will review your
                  application and contact you within 2 business days.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/30 rounded-lg p-6 mb-6">
                  <h3 className="font-semibold text-foreground mb-2">What's Next?</h3>
                  <ul className="text-sm text-muted-foreground space-y-2 text-left">
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-accent mt-0.5 shrink-0" />
                      <span>Check your email for a confirmation message</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-accent mt-0.5 shrink-0" />
                      <span>Our team will contact you to discuss your program</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-accent mt-0.5 shrink-0" />
                      <span>Complete any additional requirements if needed</span>
                    </li>
                  </ul>
                </div>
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
            <Badge className="mb-6 bg-secondary text-primary hover:bg-secondary/90 text-sm px-4 py-2">Enrollment</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight text-balance">
              Start Your Journey to Excellence
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed text-pretty">
              Take the first step towards achieving your professional goals with globally recognized qualifications.
            </p>
          </div>
        </div>
      </section>

      {/* Enrollment Steps */}
      <section className="py-16 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12 text-center">
              Simple Enrollment Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">{step.number}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-border shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <GraduationCap className="text-primary" size={32} />
                  <CardTitle className="text-2xl md:text-3xl">Enrollment Application</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Complete the form below and our team will contact you to finalize your enrollment.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" type="tel" placeholder="+974 XXXX XXXX" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="program">Select Program *</Label>
                    <Select required>
                      <SelectTrigger id="program">
                        <SelectValue placeholder="Choose a program" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cfa">CFA® Program</SelectItem>
                        <SelectItem value="acca">ACCA® Qualification</SelectItem>
                        <SelectItem value="leadership">Leadership Excellence</SelectItem>
                        <SelectItem value="financial-modeling">Financial Modeling</SelectItem>
                        <SelectItem value="other">Other / Not Sure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="education">Highest Education Level *</Label>
                    <Select required>
                      <SelectTrigger id="education">
                        <SelectValue placeholder="Select your education level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high-school">High School</SelectItem>
                        <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                        <SelectItem value="masters">Master's Degree</SelectItem>
                        <SelectItem value="phd">PhD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Work Experience (Years)</Label>
                    <Input id="experience" type="number" placeholder="0" min="0" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Information</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your career goals and why you're interested in this program..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-base py-6">
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
