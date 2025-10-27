import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Users,
  Target,
  TrendingUp,
  CheckCircle,
  Lightbulb,
  BarChart,
  Award,
  Briefcase,
  Zap,
} from "lucide-react"
import Link from "next/link"

export default function CorporatePage() {
  const solutions = [
    {
      icon: Users,
      title: "Leadership Development",
      description: "Build strong leaders who can drive organizational change and inspire high-performing teams.",
      features: ["Executive coaching", "Strategic thinking", "Change management", "Team leadership"],
    },
    {
      icon: BarChart,
      title: "Financial Excellence",
      description: "Enhance your team's financial acumen with CFA®, ACCA®, and specialized finance training.",
      features: ["Financial analysis", "Risk management", "Investment strategies", "Accounting standards"],
    },
    {
      icon: Lightbulb,
      title: "Innovation & Strategy",
      description: "Foster a culture of innovation and strategic thinking across your organization.",
      features: ["Design thinking", "Business strategy", "Digital transformation", "Innovation frameworks"],
    },
    {
      icon: Briefcase,
      title: "Professional Skills",
      description: "Develop essential business skills that drive productivity and professional excellence.",
      features: ["Communication", "Project management", "Negotiation", "Time management"],
    },
  ]

  const benefits = [
    {
      icon: Target,
      title: "Customized Programs",
      description: "Tailored training solutions designed specifically for your organization's goals and challenges.",
    },
    {
      icon: Award,
      title: "Expert Facilitators",
      description: "Industry professionals with real-world experience and proven training excellence.",
    },
    {
      icon: Zap,
      title: "Flexible Delivery",
      description: "On-site, online, or hybrid formats that fit your team's schedule and preferences.",
    },
    {
      icon: TrendingUp,
      title: "Measurable Results",
      description: "Clear metrics and assessments to track progress and demonstrate ROI.",
    },
  ]

  const clients = [
    "Qatar Petroleum",
    "Qatar Airways",
    "Commercial Bank of Qatar",
    "Ooredoo Qatar",
    "Barwa Real Estate",
    "Nakilat",
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-secondary text-primary hover:bg-secondary/90 text-sm px-4 py-2">
              Corporate Training
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight text-balance">
              Elevate Your Organization's Performance
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed text-pretty mb-8">
              Customized training solutions that develop your team's capabilities and drive sustainable business growth.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-secondary to-accent hover:shadow-xl hover:scale-105 transition-all duration-300 text-primary font-semibold text-base px-8"
            >
              <Link href="/contact">Request a Proposal</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">200+</div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">Corporate Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">Employees Trained</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">Programs Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Comprehensive Training Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              From leadership development to technical skills, we offer programs that address your organization's unique
              needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {solutions.map((solution, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                    <solution.icon className="text-white" size={28} />
                  </div>
                  <CardTitle className="text-2xl mb-2">{solution.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed mb-4">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle size={16} className="text-accent shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Why Partner With Leaders?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              We deliver training that creates lasting impact and measurable business results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-4">
                    <benefit.icon className="text-primary" size={24} />
                  </div>
                  <CardTitle className="text-xl mb-2">{benefit.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Clients Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Trusted by Leading Organizations
            </h2>
            <p className="text-lg text-muted-foreground mb-12 text-pretty">
              We're proud to partner with some of Qatar's most respected companies.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {clients.map((client, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300"
                >
                  <span className="text-foreground font-semibold text-center">{client}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Building2 className="text-secondary mx-auto mb-6" size={48} />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
              Ready to Transform Your Team?
            </h2>
            <p className="text-lg text-white/90 mb-8 leading-relaxed text-pretty">
              Let's discuss how we can create a customized training solution for your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-secondary to-accent hover:shadow-xl hover:scale-105 transition-all duration-300 text-primary font-semibold text-base px-8"
              >
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm font-semibold text-base px-8"
              >
                <Link href="/courses">View All Programs</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
