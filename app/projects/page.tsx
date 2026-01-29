import type { Metadata } from "next"
import Image from "next/image"
import { Building2 } from "lucide-react"
import siteData from "@/data/site.json"

export const metadata: Metadata = {
  title: "Industries We Serve | Kraftcon",
  description: "Kraftcon proudly supports multiple industries with tailored construction solutions including SAPPHIRE GROUP, INTERLOOP, KOHINOOR TEXTILE and more.",
}

const projects = [
  {
    name: "SAPPHIRE FINISHING MILLS LIMITED",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/3-300x169.jpg",
    units: ["Apparel Unit", "Workwear Unit", "Dyeing & Finishing"],
  },
  {
    name: "STYLE TEXTILE MILLS LIMITED",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/5-300x169.jpg",
    units: ["Style Apparel Park", "Style (Unit #5)"]
  },
  {
    name: "SAPPHIRE FIBRES LIMITED",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/7-300x229.png",
    units: ["Neela Blue by SFL", "SFL (Unit #3)", "Reliance Cotton"]
  },
  {
    name: "SAPPHIRE TEXTILE MILLS",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/9-300x189.png",
    units: ["STML (Unit - 5)", "STML (Unit - 8)", "STML (Unit - 9)"]
  },
  {
    name: "INDUS HOME LIMITED",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/11-300x169.jpg",
    units: ["Complete Terry Unit & Allied Buildings", ]
  },
  {
    name: "KOHINOOR TEXTILE MILLS",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/13-300x225.jpg",
    units: ["Spinning Unit Extension Gujjar Khan", ]
  },
  {
    name: "INDUS DYEING, MUZAFFARGARH",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/16-300x163.png",
    units: ["Indus Dyeing (Unit-1)", "Indus Dyeing (Unit-2)", "Sunrays Textile Mills"]
  },
  {
    name: "AZGARD-9 LIMITED",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/18-300x225.jpg",
    units: ["Biomass Power Plant"]
  },
  {
    name: "SAPPHIRE DAIRIES (PVT) LTD",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/20-300x225.jpg",
    units: ["Milk Processing Unit", "Milking Parlour Shed", "Cow Barns & Allied Facilities"]
  },
  {
    name: "ASIA POULTRY FEEDS",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/22-300x169.jpg",
    units: ["Food Processing Unit", "Feed Mill & RCC Silos", "Breeder Farms", "Hatchery Unit"]
  },
  {
    name: "MASOOD ROOMI GROUP",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/24-300x225.jpg",
    units: ["Head Office, Multan", "ETP for Terry Unit", "Roomi Fabrics, Multan"]
  },
  {
    name: "MEHMOOD GROUP",
    image: "https://fqc.edraaksystems.com/wp-content/uploads/2026/01/26-300x191.jpg",
    units: ["MG Apparel, Multan", "MTM (Unit-2), Muzaffargarh", "MSM (Unit-1), Kabirwala"]
  },
]

export default function ProjectsPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold">Industries We Serve</h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl">
            We proudly support multiple industries with tailored construction solutions.
          </p>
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






      {/* Projects Section */}
<section className="py-20 bg-background">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Projects</h2>
      <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
        A snapshot of our recently delivered industrial and commercial projects
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div 
          key={project.name} 
          className="bg-card rounded-lg overflow-hidden border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all"
        >
          <div className="relative h-60 w-full">
            <Image src={project.image} alt={project.name} fill className="object-cover" />
          </div>
          <div className="p-5">
            <h3 className="font-semibold text-foreground mb-2">{project.name}</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {project.units.map((unit) => (
                <li key={unit}>• {unit}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


     {/* Our Approach */}
<section className="py-20 bg-secondary">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Approach</h2>
      <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
        How we deliver successful projects for our partners
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {siteData.approach.map((item) => (
        <div 
          key={item.step} 
          className="text-center bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all"
        >
          <div className="text-4xl font-bold text-muted-foreground/30 mb-4">{item.step}</div>
          <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Client Trust */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {siteData.clientTrust.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {siteData.clientTrust.description}
            </p>
          </div>
        </div>
      </section>  
    </div>
  )
}



