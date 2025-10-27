import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Award, BookOpen, Building2, CheckCircle, GraduationCap, TrendingUp, Users } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const features = [
    {
      icon: Award,
      title: "Globally Recognized",
      description: "CFA®, ACCA®, and internationally accredited programs that open doors worldwide.",
    },
    {
      icon: Users,
      title: "Expert Instructors",
      description: "Learn from industry professionals with real-world experience and proven track records.",
    },
    {
      icon: Building2,
      title: "Corporate Solutions",
      description: "Tailored training programs designed to elevate your entire organization.",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Practical skills and certifications that accelerate your professional advancement.",
    },
  ]

  const courses = [
    {
      title: "CFA® Program",
      description: "Chartered Financial Analyst - The gold standard in investment management",
      duration: "18-24 months",
      level: "Professional",
      badge: "Most Popular",
    },
    {
      title: "ACCA® Qualification",
      description: "Association of Chartered Certified Accountants - Global accounting excellence",
      duration: "2-3 years",
      level: "Professional",
      badge: "High Demand",
    },
    {
      title: "Leadership Excellence",
      description: "Strategic leadership and management skills for modern executives",
      duration: "3-6 months",
      level: "Executive",
      badge: "New",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-primary via-primary to-primary/90 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/abstract-professional-network-pattern.jpg')] opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-secondary text-primary hover:bg-secondary/90 text-sm px-4 py-2">
              Trusted Training Partner in Qatar
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance animate-fade-in-up">
              Empowering Leaders Through <span className="text-secondary">World-Class Training</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto text-pretty">
              Delivering CFA®, ACCA®, and Leadership Excellence programs for individuals and corporates in Qatar.
              Transform your career with globally recognized qualifications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-secondary to-accent hover:shadow-xl hover:scale-105 transition-all duration-300 text-primary font-semibold text-base px-8"
              >
                <Link href="/courses">
                  Explore Courses <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm font-semibold text-base px-8"
              >
                <Link href="/corporate">Corporate Training</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Why Choose Leaders Training Centre?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              We combine global standards with local expertise to deliver exceptional training experiences.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="text-white" size={24} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Featured Programs</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Globally recognized qualifications designed to accelerate your career and leadership potential.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {courses.map((course, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <GraduationCap className="text-primary" size={32} />
                    <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                      {course.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl mb-2">{course.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <BookOpen size={16} className="text-accent" />
                      <span>Duration: {course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={16} className="text-accent" />
                      <span>Level: {course.level}</span>
                    </div>
                  </div>
                  <Button asChild className="w-full bg-primary hover:bg-primary/90">
                    <Link href="/courses">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="font-semibold bg-transparent">
              <Link href="/courses">
                View All Courses <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/professional-training-abstract-pattern.jpg')] opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
              Ready to Transform Your Career?
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto text-pretty">
              Join thousands of professionals who have advanced their careers with Leaders Training Centre. Start your
              journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-secondary to-accent hover:shadow-xl hover:scale-105 transition-all duration-300 text-primary font-semibold text-base px-8"
              >
                <Link href="/enroll">
                  Enroll Now <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm font-semibold text-base px-8"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
