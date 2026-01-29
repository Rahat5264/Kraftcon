import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import siteData from "@/data/site.json"

const teamMembers = [
  { name: "Ch. Rasheed Ahmad", role: "Chief Executive", education: "B.Sc Mechanical Engineer (1978)", image: "/images/team/rasheed-ahmad.jpg" },
  { name: "Ch. Rauf Ahmad", role: "Director", education: "B.Sc. Civil Engineer (1982)", image: "/images/team/rauf-ahmad.jpg" },
  { name: "Ch. Farooq Ahmad", role: "Director", education: "MBA (Finance), 1985", image: "/images/team/farooq-ahmad.jpg" },
  { name: "Salman Rasheed", role: "Director", education: "B.Sc Civil & M.Sc. Construction Mngt (UK, 2007)", image: "/images/team/salman-rasheed.jpg" },
  { name: "M. Ali Rauf", role: "Director", education: "B.Sc Civil & EMBA - LUMS", image: "/images/team/ali-rauf.jpg" },
  { name: "Ch. Omer Farooq", role: "Director", education: "BS Architecture", image: "/images/team/omer-farooq.jpg" },
]

export const metadata: Metadata = {
  title: "About Us | Kraftcon",
  description: "Learn about Kraftcon's 60+ years of experience in construction and infrastructure development across industrial, commercial, and residential sectors.",
}

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold">About Us</h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl">
            Building industrial excellence for over six decades.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Who We Are</h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                {siteData.about.fullDescription}
              </p>
            </div>
            <div className="bg-secondary p-8 rounded-lg border border-border shadow-md">
              <h3 className="text-lg font-semibold text-foreground mb-4">What Sets Us Apart</h3>
              <ul className="space-y-3">
                {siteData.whatSetsUsApart.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Legacy */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Legacy</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {siteData.about.legacy}
            </p>
          </div>
        </div>
      </section>

    {/* Machinery & Equipment */}
<section className="py-20 bg-background">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        Machinery & Equipment
      </h2>
      <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
        Our modern fleet of machinery ensures precision, efficiency, and high-quality construction.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {[
        { name: "Batching Plants", quantity: "6 nos" },
        { name: "Concrete Pump", quantity: "2" },
        { name: "Roof Farmwork", quantity: "100K+ sft" },
        { name: "Tower Cranes", quantity: "3" },
        { name: "Trucks & Earth Moving Equipments", quantity: "10 nos" },
        { name: "Power Generators", quantity: "8" },
      ].map((machine) => (
        <div
          key={machine.name}
          className="bg-card rounded-xl border border-border shadow-lg p-6 hover:shadow-xl hover:border-primary/50 transition-all text-center"
        >
          <div className="text-4xl font-bold text-primary mb-2">{machine.quantity}</div>
          <h3 className="text-lg font-semibold text-foreground">{machine.name}</h3>
        </div>
      ))}
    </div>
  </div>
</section>




      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "60+", label: "Years of Experience" },
              { value: "500+", label: "Projects Completed" },
              { value: "50+", label: "Industry Partners" },
              { value: "1000+", label: "Skilled Workers" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold">{stat.value}</div>
                <div className="mt-2 text-sm text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Values</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {siteData.values.map((value) => (
              <div key={value.title} className="text-center p-6 bg-secondary rounded-lg border border-border shadow-sm">
                <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Team */}
<section className="py-20 bg-background">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">Management Team</h2>
      <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
        Leadership driving our vision forward
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {teamMembers.map((member) => (
        <div 
          key={member.name} 
          className="bg-card p-6 rounded-lg text-center border border-border shadow-md hover:shadow-lg hover:border-primary/50 transition-all"
        >
          <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-2 border-primary/20">
            <Image
              src={member.image || "/placeholder.svg"}
              alt={member.name}
              width={96}
              height={96}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
          <p className="text-sm font-medium text-primary mt-1">{member.role}</p>
          <p className="text-xs text-muted-foreground mt-2">{member.education}</p>
        </div>
      ))}
    </div>
  </div>
</section>


    {/* Why Choose Us */}
<section className="py-20 bg-secondary">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose Kraftcon</h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {siteData.strengths.map((strength) => (
        <div 
          key={strength.title} 
          className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all"
        >
          <h3 className="text-lg font-semibold text-foreground">{strength.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{strength.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-primary-foreground rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground text-balance">
            Ready to Work With Us?
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Let us help you build your next industrial project with precision and excellence.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 text-base font-semibold">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
