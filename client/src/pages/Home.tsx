import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Shield, MapPin, Users, Wrench, Flame, Droplets, Waves, Thermometer, Headphones, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * East Cape Combustion - Premium Industrial Engineering Homepage
 * Design Philosophy: Modern Minimalist
 * - Generous whitespace and breathing room
 * - Subtle sophistication with refined typography
 * - Clear hierarchy and minimal visual noise
 * - Premium positioning through elegant design
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ===== HEADER / NAVBAR ===== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between py-4 md:py-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-md flex items-center justify-center" style={{backgroundColor: '#C62828'}}>
              <Flame className="w-6 h-6" style={{color: 'white'}} />
            </div>
            <span className="font-display font-bold text-xl text-foreground hidden sm:inline">
              East Cape Combustion
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-foreground hover:text-red-600 transition-colors duration-200">
              Home
            </a>
            <a href="#about" className="text-foreground hover:text-red-600 transition-colors duration-200">
              About Us
            </a>
            <a href="#services" className="text-foreground hover:text-red-600 transition-colors duration-200">
              Services
            </a>
            <a href="#projects" className="text-foreground hover:text-red-600 transition-colors duration-200">
              Projects
            </a>
          </nav>

          {/* CTA Button */}
          <button className="btn-primary">
            Get a Quote
          </button>
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section
        id="home"
        className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=800&fit=crop')",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container text-center text-white max-w-3xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Complete Combustion & Steam Solutions Across South Africa
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed">
            Burners, Boilers, Steam Reticulation, Insulation, Maintenance. Engineered for Performance, Delivered Nationwide
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button className="btn-primary">
              Request a Quote
            </button>
            <button className="btn-secondary">
              Download Company Profile
            </button>
          </div>

          {/* Icon Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-white/20">
            <div className="flex flex-col items-center gap-3">
              <Users className="w-8 h-8" style={{color: '#C62828'}} />
              <p className="font-semibold">Nationwide Service Teams</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Zap className="w-8 h-8" style={{color: '#C62828'}} />
              <p className="font-semibold">Turnkey Industrial Solutions</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Shield className="w-8 h-8" style={{color: '#C62828'}} />
              <p className="font-semibold">Experienced Combustion Specialists</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section id="about" className="py-24 bg-background">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div>
              <div className="h-1 w-12 rounded-full" style={{backgroundColor: '#C62828'}}></div>
              <h2 className="text-4xl font-bold mb-4">
                About East Cape Combustion
              </h2>
              <h3 className="text-xl mb-8 font-semibold" style={{color: '#34495e'}}>
                Engineering Reliable Steam & Combustion Systems
              </h3>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                With decades of expertise in industrial combustion and steam systems, East Cape Combustion has established itself as a trusted partner for businesses across South Africa. Our team of experienced engineers and technicians specializes in designing, installing, and maintaining high-performance combustion and steam solutions.
              </p>
              <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
                We combine technical excellence with reliable service delivery, ensuring your industrial operations run smoothly and efficiently. From burner optimization to complete boiler installations, we provide comprehensive solutions tailored to your specific needs.
              </p>
              <button className="btn-primary">
                View Our Services
              </button>
            </div>

            {/* Right Column - Image */}
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=600&fit=crop"
                alt="Engineers working on industrial equipment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section id="services" className="py-24 bg-secondary">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <div className="h-1 w-12 rounded-full mx-auto mb-6" style={{backgroundColor: '#C62828'}}></div>
            <h2 className="text-4xl font-bold mb-4">
              Our Industrial Services
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Comprehensive combustion and steam solutions designed for performance and reliability
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Flame,
                title: "Burners & Combustion",
                description: "High-efficiency burner systems optimized for performance and emissions control",
              },
              {
                icon: Thermometer,
                title: "Boiler & Steam Generation",
                description: "Complete boiler installations, maintenance, and steam generation solutions",
              },
              {
                icon: Waves,
                title: "Steam & Process Piping",
                description: "Expert design and installation of steam distribution and process piping systems",
              },
              {
                icon: Shield,
                title: "Insulation Solutions",
                description: "Industrial insulation services for energy efficiency and safety compliance",
              },
              {
                icon: Wrench,
                title: "Maintenance & Support",
                description: "Preventive and corrective maintenance programs for continuous operation",
              },
              {
                icon: BookOpen,
                title: "Technical Training",
                description: "Comprehensive training programs for operators and maintenance personnel",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <service.icon className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-300" style={{color: '#C62828'}} />
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <button className="btn-primary">
              Explore All Services
            </button>
          </div>
        </div>
      </section>

      {/* ===== COVERAGE SECTION ===== */}
      <section id="coverage" className="py-24 bg-background">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div>
              <div className="h-1 w-12 rounded-full" style={{backgroundColor: '#C62828'}}></div>
              <h2 className="text-4xl font-bold mb-4">
                Supporting Industry Across South Africa
              </h2>
              <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
                From the Western Cape to KwaZulu-Natal, our nationwide network of service teams ensures rapid response and reliable support wherever you operate. We maintain regional expertise while delivering consistent, high-quality service standards across the country.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Our logistics and technical infrastructure enable us to provide emergency support, scheduled maintenance, and project delivery with minimal downtime for your operations.
              </p>
            </div>

            {/* Right Column - Map Placeholder */}
            <div className="relative h-96 bg-secondary rounded-lg flex items-center justify-center overflow-hidden shadow-lg">
              <div className="text-center">
                   <Users className="w-8 h-8 mx-auto mb-4 opacity-50" style={{color: '#C62828'}} />
                <p className="text-foreground/60 font-semibold">South Africa Coverage Map</p>
                <p className="text-foreground/50 text-sm mt-2">Nationwide service network</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US SECTION ===== */}
      <section className="py-24 bg-secondary">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <div className="h-1 w-12 rounded-full mx-auto mb-6" style={{backgroundColor: '#C62828'}}></div>
            <h2 className="text-4xl font-bold mb-4">
              Why Choose East Cape Combustion
            </h2>
          </div>

          {/* Icon Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: Zap, title: "Turnkey Project Solutions" },
              { icon: Users, title: "Experienced Specialists" },
              { icon: MapPin, title: "Nationwide Coverage" },
              { icon: Shield, title: "Efficiency & Compliance" },
              { icon: Wrench, title: "Proven Reliability" },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg hover:bg-white transition-all duration-300 group cursor-pointer"
              >
                <item.icon className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" style={{color: '#C62828'}} />
                <p className="font-semibold text-foreground">{item.title}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <button className="btn-primary">
              View Our Projects
            </button>
          </div>
        </div>
      </section>

      {/* ===== PROJECTS SECTION ===== */}
      <section id="projects" className="py-24 bg-background">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <div className="h-1 w-12 rounded-full mx-auto mb-6" style={{backgroundColor: '#C62828'}}></div>
            <h2 className="text-4xl font-bold mb-4">
              Recent Projects & Installations
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Showcasing our expertise across diverse industrial applications
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Boiler Installation",
                description: "Complete installation of 50-ton industrial boiler for manufacturing facility",
                image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
              },
              {
                title: "Steam Piping System",
                description: "High-pressure steam distribution network for processing plant",
                image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
              },
              {
                title: "Mobile Boiler Unit",
                description: "Portable steam generation solution for emergency industrial support",
                image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group bg-white"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-foreground/70 mb-4">{project.description}</p>
                  <a href="#" className="font-semibold flex items-center gap-2 hover:gap-3 transition-all duration-200" style={{color: '#C62828'}}>
                    Learn More <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <button className="btn-primary">
              View Our Projects
            </button>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA SECTION ===== */}
      <section className="relative py-24 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop')",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container text-center max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Need a Reliable Industrial Service Partner?
          </h2>
          <p className="text-xl text-white/90 mb-12 leading-relaxed">
            Contact our team today to discuss your combustion and steam system requirements. We're ready to deliver engineered solutions that keep your operations running smoothly.
          </p>
          <button className="btn-primary">
            Request a Quote
          </button>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground text-white py-12">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{backgroundColor: '#C62828'}}>
                  <Flame className="w-5 h-5" style={{color: 'white'}} />
                </div>
                <span className="font-display font-bold text-lg">East Cape Combustion</span>
              </div>
              <p className="text-white/70">Serving Clients Nationwide</p>
              <p className="text-white/70">Across South Africa</p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <p className="text-white/70 mb-2">Phone: +27 (0) 41 XXX XXXX</p>
              <p className="text-white/70">Email: info@eastcapecombustion.co.za</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/70">
              <li><a href="#home" className="hover:text-red-600 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-red-600 transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-red-600 transition-colors">Projects</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-8 text-center text-white/60">
            <p>&copy; 2026 East Cape Combustion. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
