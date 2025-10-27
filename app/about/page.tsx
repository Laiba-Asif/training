import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Target, Users, Lightbulb, Globe, TrendingUp } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in training delivery and student outcomes.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuously evolving our methods to meet the changing needs of professionals.",
    },
    {
      icon: Users,
      title: "Partnership",
      description: "Building lasting relationships with students, corporates, and industry leaders.",
    },
    {
      icon: Globe,
      title: "Global Standards",
      description: "Delivering internationally recognized qualifications that open doors worldwide.",
    },
  ]

  const stats = [
    { number: "15+", label: "Years of Excellence" },
    { number: "5,000+", label: "Professionals Trained" },
    { number: "200+", label: "Corporate Clients" },
    { number: "95%", label: "Success Rate" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-secondary text-primary hover:bg-secondary/90 text-sm px-4 py-2">About Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight text-balance">
              Building Leaders, Transforming Careers
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed text-pretty">
              For over 15 years, Leaders Training Centre has been Qatar's trusted partner for professional development
              and corporate training excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm md:text-base text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                    <Target className="text-white" size={24} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Mission</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  To empower individuals and organizations with world-class training that drives professional growth,
                  leadership excellence, and sustainable business success.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We bridge the gap between global standards and local expertise, delivering programs that are both
                  internationally recognized and culturally relevant to the Qatar market.
                </p>
              </div>
              <div className="relative">
                <img
                  src="/professional-training-classroom-with-diverse-stude.jpg"
                  alt="Training classroom"
                  className="rounded-xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              The principles that guide everything we do at Leaders Training Centre.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                    <value.icon className="text-white" size={24} />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{value.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 relative">
                <img
                  src="/modern-corporate-training-facility-in-qatar.jpg"
                  alt="Training facility"
                  className="rounded-xl shadow-2xl w-full"
                />
              </div>
              <div className="order-1 md:order-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                    <TrendingUp className="text-primary" size={24} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose Leaders?</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1">Expert Faculty</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Learn from certified professionals with extensive industry experience and proven teaching
                        excellence.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1">Flexible Learning</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Weekend, evening, and online options designed to fit your busy professional schedule.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1">Proven Results</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        95% success rate with comprehensive support from enrollment through certification.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1">Strategic Location</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Modern facilities in the heart of Doha with easy access and state-of-the-art learning
                        environments.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
