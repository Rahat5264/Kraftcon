import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Factory, Building2, Briefcase, Home, Quote, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import siteData from "@/data/site.json"

const serviceIcons: Record<string, React.ReactNode> = {
  factory: <Factory className="h-8 w-8" />,
  building: <Building2 className="h-8 w-8" />,
  briefcase: <Briefcase className="h-8 w-8" />,
  home: <Home className="h-8 w-8" />,
}

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px]">
        <Image
          src="https://fqc.edraaksystems.com/wp-content/uploads/2026/03/P6050325-scaled.jpg"
          alt="Industrial construction site"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex items-center min-h-[600px] md:min-h-[700px]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wider text-primary mb-4">
              {siteData.company.name}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-background text-balance">
              {siteData.hero.headline}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-background/80 leading-relaxed text-pretty">
              {siteData.hero.subheadline}
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href={siteData.hero.cta.href}>
                  {siteData.hero.cta.text}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                {siteData.about.title}
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                {siteData.about.description}
              </p>
              <div className="mt-8">
                <Button asChild variant="outline">
                  <Link href="/about">
                    Learn More About Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="bg-secondary p-8 rounded-lg border border-border shadow-md">
              <h3 className="text-lg font-semibold text-foreground mb-4">What Sets Us Apart</h3>
              <ul className="space-y-3">
                {siteData.whatSetsUsApart.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              What We Do
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Comprehensive construction services tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteData.services.map((service) => (
              <Card key={service.id} className="bg-card border border-border shadow-md hover:shadow-lg hover:border-primary/50 transition-all">
                <CardContent className="p-6">
                  <div className="text-primary mb-4">
                    {serviceIcons[service.icon]}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild>
              <Link href="/services">
                Explore Our Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      
{/* Industries Logos Grid */}
<section className="py-20 bg-background">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        Our Trusted Partners
      </h2>
      <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
        Long-term partnerships with Pakistan&apos;s leading industrial groups
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        {
          name: "Sapphire Group",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/10-150x104.jpg",
        },
        {
          name: "Interloop Limited",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/download-300x129.png",
        },
        {
          name: "Kohinoor Textile Mills",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/14-300x95.jpg",
        },
        {
          name: "Indus Home Limited",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/12-150x148.jpg",
        },
        {
          name: "Azgard-9 Limited",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/19-150x119.png",
        },
        {
          name: "Sapphire Dairies",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/21-150x148.jpg",
        },
        {
          name: "Asia Poultry Feeds",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/23-150x150.png",
        },
        {
          name: "Style Textile Mills",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/download-1-150x150.png",
        },
        {
          name: "Mahmood Group",
          logo: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/27-150x148.jpg",
        },
      ].map((industry) => (
        <div
          key={industry.name}
          className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border shadow-sm hover:shadow-lg hover:border-primary/50 transition-all"
        >
          <div className="w-16 h-16 flex items-center justify-center rounded-md bg-background border">
            <img
              src={industry.logo}
              alt={industry.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">
              {industry.name}
            </p>
            <p className="text-xs text-muted-foreground">
              Industrial Partner
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>






      {/* Why Kraftcon Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why {siteData.company.name}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteData.strengths.map((strength, index) => (
              <div key={strength.title} className="text-center">
                <div className="text-5xl font-bold text-primary-foreground/30 mb-4">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h3 className="text-lg font-semibold">{strength.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/80">{strength.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Trust Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Quote className="h-12 w-12 text-primary/30 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {siteData.clientTrust.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {siteData.clientTrust.description}
            </p>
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
            Ready to Build Your Vision?
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Partner with us to transform your industrial construction projects into reality. Let&apos;s create something exceptional together.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 text-base font-semibold">
              <Link href="/contact">
                Contact Our Team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
