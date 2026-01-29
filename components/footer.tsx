import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Globe } from "lucide-react"
import siteData from "@/data/site.json"

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="text-center md:text-left">
            <div className="mb-4">
              {/* Logo */}
              <Image
                src="https://fqc.edraaksystems.com/wp-content/uploads/2026/01/0-150x150.png"
                alt="Kraftcon Logo"
                width={80}
                height={80}
                className="mx-auto md:mx-0 object-contain"
              />
              {/* Tagline below the logo */}
              <p className="text-xs text-muted-foreground mt-2">
                Building Excellence Since 1962
              </p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              From industrial facilities to auxiliary and residential spaces, we build with purpose and precision.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-foreground">Navigation</h4>
            <nav className="flex flex-col gap-2">
              {siteData.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-foreground">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">
                  {siteData.contact.address}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">
                  {siteData.contact.phone}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">
                  {siteData.company.website}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} {siteData.company.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
