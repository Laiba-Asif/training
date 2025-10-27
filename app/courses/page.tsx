import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Calendar, CheckCircle, Clock, GraduationCap, TrendingUp, Users, Award, BarChart } from "lucide-react"
import Link from "next/link"

export default function CoursesPage() {
  const courses = [
    {
      title: "CFA® Program",
      subtitle: "Chartered Financial Analyst",
      description:
        "The gold standard in investment management and financial analysis. Globally recognized by employers and respected worldwide.",
      duration: "18-24 months",
      level: "Professional",
      format: "Weekend & Evening",
      students: "500+ enrolled",
      badge: "Most Popular",
      icon: TrendingUp,
      features: [
        "Level I, II, and III preparation",
        "Comprehensive study materials",
        "Mock exams and practice questions",
        "Expert CFA® charterholders as instructors",
        "Flexible scheduling options",
      ],
    },
    {
      title: "ACCA® Qualification",
      subtitle: "Association of Chartered Certified Accountants",
      description:
        "Global accounting excellence with recognition in over 180 countries. Build expertise in financial reporting, audit, and taxation.",
      duration: "2-3 years",
      level: "Professional",
      format: "Weekend & Evening",
      students: "400+ enrolled",
      badge: "High Demand",
      icon: BarChart,
      features: [
        "All 13 ACCA® papers covered",
        "Experienced ACCA® qualified tutors",
        "Regular progress assessments",
        "Study materials and resources",
        "Career guidance and support",
      ],
    },
    {
      title: "Leadership Excellence",
      subtitle: "Strategic Leadership & Management",
      description:
        "Develop the strategic thinking and leadership skills needed to drive organizational success in today's dynamic business environment.",
      duration: "3-6 months",
      level: "Executive",
      format: "Intensive Workshops",
      students: "200+ enrolled",
      badge: "New",
      icon: Users,
      features: [
        "Strategic decision-making frameworks",
        "Change management and innovation",
        "Team leadership and motivation",
        "Executive communication skills",
        "Real-world case studies",
      ],
    },
    {
      title: "Financial Modeling",
      subtitle: "Advanced Excel & Valuation",
      description:
        "Master financial modeling techniques used by top investment banks and consulting firms. Build sophisticated models from scratch.",
      duration: "2-3 months",
      level: "Intermediate",
      format: "Weekend",
      students: "150+ enrolled",
      badge: "Practical",
      icon: Award,
      features: [
        "DCF and LBO modeling",
        "Advanced Excel techniques",
        "Valuation methodologies",
        "Industry-specific models",
        "Hands-on project work",
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-secondary text-primary hover:bg-secondary/90 text-sm px-4 py-2">
              Our Programs
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight text-balance">
              Globally Recognized Professional Qualifications
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed text-pretty">
              Choose from our range of internationally accredited programs designed to accelerate your career and open
              doors worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-12 max-w-6xl mx-auto">
            {courses.map((course, index) => (
              <Card key={index} className="border-border hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="grid md:grid-cols-[2fr_1fr] gap-0">
                  <div>
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                          <course.icon className="text-white" size={28} />
                        </div>
                        <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                          {course.badge}
                        </Badge>
                      </div>
                      <CardTitle className="text-2xl md:text-3xl mb-2">{course.title}</CardTitle>
                      <div className="text-accent font-semibold mb-3">{course.subtitle}</div>
                      <CardDescription className="text-base leading-relaxed">{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 mb-6">
                        {course.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle size={18} className="text-accent mt-0.5 shrink-0" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button asChild className="bg-primary hover:bg-primary/90">
                        <Link href="/enroll">Enroll Now</Link>
                      </Button>
                    </CardContent>
                  </div>
                  <div className="bg-muted/30 p-6 md:p-8 flex flex-col justify-center border-t md:border-t-0 md:border-l">
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Clock size={18} className="text-accent" />
                          <span className="text-sm font-medium">Duration</span>
                        </div>
                        <div className="text-lg font-semibold text-foreground">{course.duration}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <GraduationCap size={18} className="text-accent" />
                          <span className="text-sm font-medium">Level</span>
                        </div>
                        <div className="text-lg font-semibold text-foreground">{course.level}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Calendar size={18} className="text-accent" />
                          <span className="text-sm font-medium">Format</span>
                        </div>
                        <div className="text-lg font-semibold text-foreground">{course.format}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <BookOpen size={18} className="text-accent" />
                          <span className="text-sm font-medium">Enrollment</span>
                        </div>
                        <div className="text-lg font-semibold text-foreground">{course.students}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
              Not Sure Which Course is Right for You?
            </h2>
            <p className="text-lg text-white/90 mb-8 leading-relaxed text-pretty">
              Our advisors are here to help you choose the perfect program for your career goals.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-secondary to-accent hover:shadow-xl hover:scale-105 transition-all duration-300 text-primary font-semibold text-base px-8"
            >
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
