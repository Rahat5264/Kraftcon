import type { Metadata } from "next"
import { MapPin, Phone, Globe, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import siteData from "@/data/site.json"

export const metadata: Metadata = {
  title: "Contact | Kraftcon",
  description: "Get in touch with Kraftcon for your industrial construction needs. Located in Lahore, Pakistan.",
}

export default function ContactPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl">
            Get in touch to discuss your industrial construction needs.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
<section className="py-12 bg-background">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
        <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
          <MapPin className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Address</p>
          <p className="text-sm font-medium text-foreground">{siteData.contact.address}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
        <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
          <Phone className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Phone</p>
          <p className="text-sm font-medium text-foreground">{siteData.contact.phone}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
        <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
          <Mail className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Email</p>
          <p className="text-sm font-medium text-foreground">{siteData.contact.email}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 p-5 bg-card rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
        <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
          <Clock className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Hours</p>
          <p className="text-sm font-medium text-foreground">Mon-Fri: 9AM-6PM</p>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Contact Form Section */}
<section className="py-16 bg-background">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">

      {/* LEFT: IMAGE WITH OVERLAY TEXT */}
      <div className="relative rounded-xl overflow-hidden shadow-lg">
        <img
          src="https://fqc.edraaksystems.com/wp-content/uploads/2026/01/2-300x201.jpg"
          alt="Kraftcon Office"
          className="w-full h-full object-cover min-h-[480px]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Text */}
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <h3 className="text-2xl font-bold mb-2">
            Building Industrial Excellence
          </h3>
          <p className="text-sm text-white/90 leading-relaxed max-w-md">
            From concept to completion, Kraftcon delivers reliable industrial
            construction solutions across Pakistan with precision, safety,
            and long-term value.
          </p>
        </div>
      </div>

      {/* RIGHT: CONTACT FORM */}
      <div className="flex items-center">
        <div className="w-full">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Send Us a Message
            </h2>
            <p className="mt-2 text-muted-foreground">
              Fill out the form below and we&apos;ll get back to you shortly.
            </p>
          </div>

          <form className="space-y-6 bg-card p-8 rounded-lg border border-border shadow-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Doe" className="bg-background" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="+92 300 1234567" className="bg-background" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" placeholder="Your company name" className="bg-background" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Tell us about your project..."
                rows={5}
                className="bg-background"
              />
            </div>

            <Button type="submit" size="lg" className="w-full">
              Send Message
            </Button>
          </form>
        </div>
      </div>

    </div>
  </div>
</section>

    </div>
  )
}
