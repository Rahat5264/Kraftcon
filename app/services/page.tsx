import React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { Factory, Building2, Briefcase, Home, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import siteData from "@/data/site.json"

export const metadata: Metadata = {
  title: "Services | Kraftcon",
  description: "Comprehensive construction services including industrial facilities, auxiliary buildings, commercial projects, and residential units.",
}

const serviceIcons: Record<string, React.ReactNode> = {
  factory: <Factory className="h-12 w-12" />,
  building: <Building2 className="h-12 w-12" />,
  briefcase: <Briefcase className="h-12 w-12" />,
  home: <Home className="h-12 w-12" />,
}

export default function ServicesPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold">Our Services</h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl">
            Comprehensive construction solutions delivered with precision and expertise.
          </p>
        </div>
      </section>

      {/* Services Grid */}
<section className="py-20 bg-background">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {siteData.services.map((service) => (
        <Card
          key={service.id}
          className="bg-card border border-border shadow-md hover:shadow-lg hover:border-primary/50 transition-all"
        >
          <CardContent className="p-8">
            <div className="text-primary mb-6">
              {serviceIcons[service.icon]}
            </div>
            <h2 className="text-2xl font-bold text-foreground">{service.title}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{service.description}</p>
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground mb-3">Includes:</p>
              <ul className="space-y-2">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>


      {/* Our Approach Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Approach</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              How We Work
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {siteData.approach.map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-4xl font-bold text-muted-foreground/30 mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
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
            Need a Custom Solution?
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Contact us to discuss your specific requirements and how we can help bring your project to life.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 text-base font-semibold">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
