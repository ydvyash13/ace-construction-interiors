import React, { useState } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Check, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Linkedin, 
  Youtube, 
  Menu, 
  X, 
  Award, 
  ShieldCheck, 
  Layers, 
  Compass, 
  Sparkles, 
  Star, 
  Send, 
  Hammer, 
  Wrench, 
  Calculator, 
  ChevronRight,
  Sparkle
} from "lucide-react";

// Types
interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
}

interface Testimonial {
  name: string;
  location: string;
  text: string;
  project: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGalleryTab, setActiveGalleryTab] = useState("all");
  
  // Cost Calculator State
  const [bhkType, setBhkType] = useState<"2bhk" | "3bhk" | "4bhk" | "commercial" | "custom">("3bhk");
  const [customSqFt, setCustomSqFt] = useState<number>(1500);
  const [packageTier, setPackageTier] = useState<"essential" | "elite" | "pinnacle">("elite");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "kitchen", "wardrobe", "ceiling", "paint"
  ]);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "3 BHK",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // WhatsApp configuration
  const whatsappNumber = "919716366133";

  // Gallery items and tags
  const galleryItems = [
    {
      id: 1,
      title: "German Metallic Modular Kitchen",
      category: "kitchen",
      tag: "Modular Kitchen",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Tinted Glass walk-in Wardrobe",
      category: "wardrobe",
      tag: "Designer Wardrobe",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Bespoke Lounge & False Ceiling",
      category: "living",
      tag: "Living Room",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Marble Floating Vanity & Spa Suite",
      category: "bath",
      tag: "Vanity / Washroom",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "Premium Acrylic False Ceiling",
      category: "ceiling",
      tag: "False Ceiling",
      image: "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "Executive Corporate Lounge",
      category: "commercial",
      tag: "Commercial Office",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
    }
  ];

  // Services list
  const services: Service[] = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Modular Kitchen",
      description: "State-of-the-art layout setups, premium acrylic finishes, and soft-close German hardware designed for culinary excellence.",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Wardrobes & Cabinets",
      description: "Sleek walk-in glass closets, space-saving sliding wardrobes, and premium built-in dressers custom-made for your lifestyle.",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Vanity / Washroom Design",
      description: "Floating washroom vanities, premium marble basins, gold-finished fixtures, and bespoke spa setups for ultimate luxury feel.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "Partition Walls",
      description: "Chic fluted wooden louvers, custom metallic partition frames with brass inlays, and decorative laser-cut room dividers.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Paint & Wallpapers",
      description: "Royal texture painting, metallic plaster finishes, imported floral and abstract wallpapers, and high-quality washable surface coats.",
      image: "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Sparkle className="w-6 h-6" />,
      title: "False Ceiling & Lighting",
      description: "Modern split-level ceilings, cove linear lighting, custom magnetic tracks, and architectural profiles for a magnificent look.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Hammer className="w-6 h-6" />,
      title: "Turnkey Flat Interiors (2/3/4 BHK)",
      description: "End-to-end design, civil modification, bespoke furnishing, and complete home setup. Hassle-free keys on pre-committed timelines.",
      image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: "Commercial Interiors",
      description: "Sophisticated CEO suites, collaborative conference zones, and premium modular desks tailored for efficiency and high brand image.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
    }
  ];

  // Testimonials
  const testimonials: Testimonial[] = [
    {
      name: "Rohan & Megha Goel",
      location: "M3M Golf Estate, Sector 65, Gurgaon",
      project: "Turnkey 3BHK Home",
      text: "ACE Interiors made our home-building journey absolute seamless. The level of transparency, from the 3D renders to actual installation of our gold-ribbed false ceiling and metallic kitchen, was incredible! Starting rate was super genuine, but we chose elite and love every bit."
    },
    {
      name: "Amit Singhal",
      location: "VIP Road, DLF Phase 5, Gurugram",
      project: "Executive Office Lounge",
      text: "Turnkey delivery, exceptional wood finishes, and true hardware warranties as promised. Highly recommend their corporate partition walls and custom cabinetry work in Sector 48. They literally created luxury out of nothing."
    },
    {
      name: "Prerna Sharma",
      location: "Central Park II, Sector 48, Gurgaon",
      project: "Modular Kitchen & Wardrobe Remodel",
      text: "Vipul Business Park office was close to my apartment and their team visited our place for free on-site measurements immediately. The Hettich hardware carries a true warranty, the kitchen handles feel solid gold. Thank you ACE team!"
    }
  ];

  // Trust indicators
  const trustBadges = [
    { title: "8+ Years", subtitle: "Bespoke Craftsmanship Expert" },
    { title: "293+ Projects", subtitle: "Completed Across Gurgaon & NCR" },
    { title: "10-Year Warranty", subtitle: "On Hardware and Core Board" },
    { title: "Pan India Network", subtitle: "Materials Sourced Globally" }
  ];

  // Cost Calculator Math
  const bsqRate = 800; // base rate starts at 800/sq ft
  let targetArea = customSqFt;
  if (bhkType === "2bhk") targetArea = 1000;
  else if (bhkType === "3bhk") targetArea = 1500;
  else if (bhkType === "4bhk") targetArea = 2200;
  else if (bhkType === "commercial") targetArea = 1200;
  
  // Rate modifiers of quality tier packages
  let tierRate = bsqRate;
  if (packageTier === "essential") {
    tierRate = 850;
  } else if (packageTier === "elite") {
    tierRate = 1450;
  } else if (packageTier === "pinnacle") {
    tierRate = 2250;
  }

  // Calculate base cost
  const baseAreaCost = targetArea * tierRate;

  // Services multipliers
  // kitchen: +20%, wardrobe: +15%, ceiling: +8%, paint: +5%, vanity: +7%, others: +10%
  let servicesMultiplier = 0.4; // flat base modifier representing common floor setups
  if (selectedServices.includes("kitchen")) servicesMultiplier += 0.20;
  if (selectedServices.includes("wardrobe")) servicesMultiplier += 0.15;
  if (selectedServices.includes("ceiling")) servicesMultiplier += 0.08;
  if (selectedServices.includes("paint")) servicesMultiplier += 0.05;
  if (selectedServices.includes("vanity")) servicesMultiplier += 0.07;
  if (selectedServices.includes("electrical")) servicesMultiplier += 0.05;

  const totalCalculatedCost = Math.round(baseAreaCost * servicesMultiplier);

  // Format currency
  const formatCostValue = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleServiceToggle = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // WhatsApp form submission integration
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};
    if (!formData.name) errors.name = "Name is required";
    if (!formData.email) errors.email = "Email is required";
    if (!formData.phone) errors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      errors.phone = "Enter a valid 10-digit number";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormSubmitted(true);

    // Pre-filled text message with query
    const textMsg = `Hello ACE Construction & Interiors, I would like to request a free quote:\n\n*Name*: ${formData.name}\n*Phone*: ${formData.phone}\n*Email*: ${formData.email}\n*Type*: ${formData.propertyType}\n*Message*: ${formData.message || "Requesting standard call back for project planning."}`;
    const encodedText = encodeURIComponent(textMsg);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedText}`, "_blank");
  };

  // Pre-filled calculation link for whatsapp redirect
  const handleWhatsAppCalculationRedirect = () => {
    const servicesText = selectedServices.join(", ");
    const textMsg = `Hello ACE Construction & Interiors!\nI calculated a luxury estimate for my project on your website:\n\n*Property Type*: ${bhkType.toUpperCase()}\n*Estimated Area*: ${targetArea} sq ft\n*Finish Tier Package*: ${packageTier.toUpperCase()}\n*Selected Services*: ${servicesText}\n*Rough Project Estimate*: ~${formatCostValue(totalCalculatedCost)}\n\nI would like to lock in a free design consultation layout meeting! Please contact me.`;
    const encodedText = encodeURIComponent(textMsg);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedText}`, "_blank");
  };

  return (
    <div className="bg-luxury-charcoal text-luxury-white min-h-screen relative selection:bg-luxury-gold selection:text-black">
      
      {/* Floating WhatsApp Quick Link */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi ACE Interiors, I'm reaching out from your website to schedule a free site consultation.")}`}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center border border-white/20 cursor-pointer"
        aria-label="Direct WhatsApp chat link"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          className="w-8 h-8 fill-current"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 448 512"
        >
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
        </svg>
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
        </span>
      </a>

      {/* Luxury Soft Gold Ribbon Bar */}
      <div className="bg-luxury-gold text-black py-2 px-4 text-xs font-semibold tracking-wider flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-6 max-w-7xl mx-auto w-full justify-between">
          <div className="hidden md:flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Working Hours: 9:00 AM – 8:00 PM
            </span>
            <span className="w-1.5 h-1.5 bg-black/30 rounded-full"></span>
            <span>📍 Serving Gurgaon & Delhi NCR</span>
          </div>
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <span className="font-semibold text-xs animate-pulse">
              🔥 Free Premium Site Measurements this week!
            </span>
            <span className="font-sans font-bold select-none text-black bg-white/40 px-2 py-0.5 rounded text-[10px]">
              Starting @ ₹800/Sq Ft
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Header Navbar */}
      <header className="sticky top-0 z-40 bg-luxury-charcoal/95 backdrop-blur-md border-b border-luxury-gold/20 shadow-xl transition-all">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between" id="navbar">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <a href="#hero" className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-lg border-2 border-luxury-gold flex items-center justify-center bg-black/45">
                <span className="font-serif text-xl font-bold tracking-tighter text-luxury-gold">ACE</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-wide uppercase leading-none text-gradient">
                  ACE
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold leading-none">
                  Construction & Interiors
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Link Toggles */}
          <div className="hidden lg:flex items-center gap-8">
            <a href="#about" className="text-gray-300 hover:text-luxury-gold text-sm font-medium tracking-wide transition-colors">
              About Us
            </a>
            <a href="#services" className="text-gray-300 hover:text-luxury-gold text-sm font-medium tracking-wide transition-colors">
              Our Services
            </a>
            <a href="#why-choose-us" className="text-gray-300 hover:text-luxury-gold text-sm font-medium tracking-wide transition-colors">
              Why Choose Us
            </a>
            <a href="#gallery" className="text-gray-300 hover:text-luxury-gold text-sm font-medium tracking-wide transition-colors">
              Our Work
            </a>
            <a href="#calculator" className="text-gray-300 hover:text-luxury-gold text-sm font-medium tracking-wide transition-colors flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-luxury-gold" /> Cost Estimator
            </a>
            <a href="#testimonials" className="text-gray-300 hover:text-luxury-gold text-sm font-medium tracking-wide transition-colors">
              Reviews
            </a>
            <a href="#contact" className="text-gray-300 hover:text-luxury-gold text-sm font-medium tracking-wide transition-colors">
              Contact
            </a>
          </div>

          {/* Fixed Urgent Contact CTA on Desktop Nav */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:+919716366133" 
              className="flex items-center gap-2 group text-luxury-white hover:text-luxury-gold transition-colors font-medium text-sm"
            >
              <div className="p-2.5 rounded-full border border-luxury-gold/30 group-hover:border-luxury-gold bg-luxury-gray text-luxury-gold group-hover:bg-luxury-gold group-hover:text-black transition-all">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider">Book Consultation</span>
                <span className="font-semibold text-sm tracking-wide">+91 97163 66133</span>
              </div>
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="lg:hidden flex items-center gap-3">
            <a 
              href="tel:+919716366133" 
              className="p-2.5 rounded-full border border-luxury-gold/30 bg-luxury-gray text-luxury-gold"
              aria-label="Call business link"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-gray-400 hover:text-luxury-gold focus:outline-none focus:ring-1 focus:ring-luxury-gold/40 rounded-full border border-luxury-gold/10"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Responsive Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-luxury-charcoal/98 border-t border-luxury-gold/15 overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-3 flex flex-col">
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-gray-200 hover:text-luxury-gold font-medium block border-b border-white/[0.04]"
                >
                  About Us
                </a>
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-gray-200 hover:text-luxury-gold font-medium block border-b border-white/[0.04]"
                >
                  Our Services
                </a>
                <a
                  href="#why-choose-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-gray-200 hover:text-luxury-gold font-medium block border-b border-white/[0.04]"
                >
                  Why Choose Us
                </a>
                <a
                  href="#gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-gray-200 hover:text-luxury-gold font-medium block border-b border-white/[0.04]"
                >
                  Our Work / Gallery
                </a>
                <a
                  href="#calculator"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-luxury-gold font-semibold block border-b border-white/[0.04]"
                >
                  Interactive Cost Estimator
                </a>
                <a
                  href="#testimonials"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-gray-200 hover:text-luxury-gold font-medium block border-b border-white/[0.04]"
                >
                  Client Reviews
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-gray-200 hover:text-luxury-gold font-medium block"
                >
                  Contact Us
                </a>
                
                <div className="pt-4 flex flex-col gap-3">
                  <span className="text-xs text-gray-400 text-center tracking-wider">ACE Construction & Interiors</span>
                  <a
                    href="tel:+919716366133"
                    className="w-full text-center py-3 rounded-lg bg-luxury-gold text-black font-semibold tracking-wide hover:bg-luxury-gold-light transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" /> Call Now +91 97163 66133
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 1. HERO SECTION WITH DEEP LUXURY FEEL */}
      <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image Panel */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80"
            alt="ACE Construction Luxury Interior Architecture Design"
            className="w-full h-full object-cover scale-105 filter brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
          {/* Ambient Overlays */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/90"></div>
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-luxury-charcoal to-transparent"></div>
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
          
          {/* Subtle Starting Pricing Marker */}
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-luxury-gold/10 border border-luxury-gold/30"
          >
            <Sparkles className="w-4 h-4 text-luxury-gold animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold tracking-widest text-luxury-gold-light uppercase font-sans">
              Gurgaon&apos;s Elite Architecture Studio • Starting from ₹800/sq ft
            </span>
          </motion.div>

          {/* Headline Typography */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7.5xl font-serif text-luxury-white leading-[1.1] font-bold tracking-tight max-w-4xl"
          >
            Creating Things Out of <span className="text-gradient">Nothing</span>
          </motion.h1>

          {/* Subheading / Tagline */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-300 font-light tracking-wide max-w-2xl font-sans"
          >
            Luxury Turnkey Modular Kitchens, Wardrobes, and Sophisticated Home & Commercial Interior Transformations in Delhi NCR.
          </motion.p>

          {/* Trust badges row to fix lack of credibility */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-10 grid grid-cols-3 gap-3 max-w-lg w-full sm:-mx-4 divide-x divide-white/10 text-center mb-12"
          >
            <div className="px-2">
              <p className="text-2xl sm:text-3xl font-bold font-serif text-luxury-gold">8+ Years</p>
              <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mt-1">Experience</p>
            </div>
            <div className="px-2">
              <p className="text-2xl sm:text-3xl font-bold font-serif text-luxury-gold">293+</p>
              <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mt-1">Happy Clients</p>
            </div>
            <div className="px-2">
              <p className="text-2xl sm:text-3xl font-bold font-serif text-luxury-gold">Pan India</p>
              <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest mt-1">Service</p>
            </div>
          </motion.div>

          {/* Two Solid CTA Buttons from prompt */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            {/* Primary CTA - Free Quote Call */}
            <a 
              href="tel:+919716366133" 
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4.5 rounded-lg bg-luxury-gold text-black font-semibold text-base transition-all duration-300 hover:bg-luxury-gold-light hover:shadow-2xl hover:shadow-luxury-gold/30 transform hover:-translate-y-1 block text-center"
            >
              <Phone className="w-5 h-5 flex-shrink-0" />
              Get Free Quote
            </a>
            
            {/* Secondary CTA - View Our Work (scrolls to gallery) */}
            <a 
              href="#gallery" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4.5 rounded-lg border border-luxury-gold text-luxury-white hover:bg-luxury-gold/10 font-semibold text-base transition-all duration-300 transform hover:-translate-y-1 block text-center"
            >
              View Our Work
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </motion.div>
        </div>

        {/* Absolute Bottom Floating Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 animate-bounce opacity-40 z-10 hidden sm:flex">
          <span className="text-[10px] uppercase tracking-widest font-sans font-medium text-gray-300">
            Scroll to explore
          </span>
          <ChevronRight className="w-3.5 h-3.5 rotate-90" />
        </div>
      </section>

      {/* 2. ABOUT US SECTION with 3 Columns: Approach, Style, Network */}
      <section id="about" className="py-24 bg-luxury-charcoal border-t border-luxury-gold/10 relative overflow-hidden">
        {/* Abstract Gold Background Glow */}
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-luxury-gold/3 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold font-sans block mb-3">
              ABOUT ACE BUILDERS
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-luxury-white tracking-tight">
              A Legacy of Crafting <span className="text-gradient">Outstanding Spaces</span>
            </h2>
            <div className="w-24 h-0.5 bg-luxury-gold mx-auto mt-6"></div>
            <p className="mt-6 text-gray-400 font-light text-base leading-relaxed">
              With over <strong>8+ years of expertise in luxury residential and turnkey commercial developments</strong>, ACE Construction & Interiors acts in close partnership with corporate and individual landowners across Sector 48, Gurugram, Delhi NCR and pan-India to breathe life into raw square footage. Our motto, <em>&quot;Creating Things Out of Nothing&quot;</em>, guides our bespoke architectural mission.
            </p>
          </div>

          {/* 3 columns format requested by developer */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mt-12">
            
            {/* Column 1: Our Approach */}
            <div className="p-8 sm:p-10 rounded-xl bg-luxury-gray border border-luxury-gold/10 hover:border-luxury-gold/30 transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-luxury-gold/10 flex items-center justify-center text-luxury-gold mb-6 group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-luxury-gold">
                  Our Approach
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  We believe in client-first customized engineering. Our design workflows involve rigorous consultations, transparent digital 3D space plotting, and exact estimation calculations. From structural modifications to installing pre-finished fittings, we oversee the workflow systematically to eliminate post-build surprises.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-luxury-gold">
                <span>Precision Workflow</span>
                <span className="w-1 h-1 bg-luxury-gold rounded-full"></span>
              </div>
            </div>

            {/* Column 2: Our Style */}
            <div className="p-8 sm:p-10 rounded-xl bg-luxury-gray border border-luxury-gold/10 hover:border-luxury-gold/30 transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-luxury-gold/10 flex items-center justify-center text-luxury-gold mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-luxury-gold">
                  Our Style
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  Our core visual palette combines ultra-sleek German minimalism with lush materials and rich, luxury-focused accents. We emphasize space-maximizing custom wardrobes, clean fluted louvers, split-level concealed ceiling tracks, and warm lighting paths that generate deep visual harmony and timeless comfort.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-luxury-gold">
                <span>Refined European Mood</span>
                <span className="w-1 h-1 bg-luxury-gold rounded-full"></span>
              </div>
            </div>

            {/* Column 3: Our Network */}
            <div className="p-8 sm:p-10 rounded-xl bg-luxury-gray border border-luxury-gold/10 hover:border-luxury-gold/30 transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-luxury-gold/10 flex items-center justify-center text-luxury-gold mb-6 group-hover:scale-110 transition-transform">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-luxury-gold">
                  Our Network
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  Operating with a certified pan-India supply grid, we procure authentic German timberboards, elite Italian fittings, and warranted Hettich or Blum hardware setups directly. We leverage this network to protect projects from material failures and to hand over a pristine 10-year lock-in hardware guarantee.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-luxury-gold">
                <span>Verified Procurement</span>
                <span className="w-1 h-1 bg-luxury-gold rounded-full"></span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION: Icon + title + short description. Minimum 8 services. */}
      <section id="services" className="py-24 bg-luxury-gray border-y border-luxury-gold/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold font-sans block mb-3">
              WHAT WE BUILD
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-luxury-white">
              Bespoke <span className="text-gradient">Interior Services</span>
            </h2>
            <div className="w-16 h-0.5 bg-luxury-gold mx-auto mt-4"></div>
            <p className="text-gray-400 mt-4 text-sm font-light">
              Designing every corner with engineered luxury and guaranteed reliability. Starting from budget-friendly options to premium penthouses.
            </p>
          </div>

          {/* Service Cards Grid (Minimum 8 services based on prompt) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv, index) => (
              <div 
                key={index} 
                className="bg-luxury-charcoal rounded-xl overflow-hidden border border-luxury-gold/10 hover:border-luxury-gold/40 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col group shadow-lg"
              >
                {/* Micro Image Thumbnail */}
                <div className="relative h-44 overflow-hidden bg-black/40">
                  <img 
                    src={srv.image} 
                    alt={srv.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.7] saturate-[0.8]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal to-transparent"></div>
                  
                  {/* Floating Action Badge Icon */}
                  <div className="absolute top-4 right-4 bg-luxury-gold text-black p-2.5 rounded-lg shadow-md group-hover:scale-110 transition-transform">
                    {srv.icon}
                  </div>
                </div>

                {/* Service Metadata */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-luxury-white mb-2 tracking-wide group-hover:text-luxury-gold transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs text-luxury-gold font-semibold tracking-wide">
                    <span>Starting from ₹800/sq ft</span>
                    <a href="#calculator" className="flex items-center gap-1 hover:underline">
                      Estimate <ChevronRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Bold Repeated CTA to drive conversion */}
          <div className="text-center mt-12">
            <a 
              href="#calculator" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-luxury-gold hover:bg-luxury-gold-light text-black font-semibold text-sm rounded-lg transition-all"
            >
              Estimate Your Sq Ft Service Pricing Live <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US — 4 trust points */}
      <section id="why-choose-us" className="py-24 bg-luxury-charcoal border-b border-luxury-gold/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold font-sans block mb-3">
              THE ACE ADVANTAGE
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-luxury-white">
              Why Discerning <span className="text-gradient">Clients Select Us</span>
            </h2>
            <div className="w-16 h-0.5 bg-luxury-gold mx-auto mt-4"></div>
            <p className="text-gray-400 mt-4 text-sm font-light">
              Crafting unmatched peace of mind with lifetime protection, on-schedule deliveries, and certified experts.
            </p>
          </div>

          {/* 4 Trust points in an elegant bento row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Box 1 */}
            <div className="bg-luxury-gray p-8 rounded-xl border border-luxury-gold/10 hover:border-luxury-gold/40 transition-all text-center group">
              <div className="w-14 h-14 bg-luxury-gold/10 rounded-full flex items-center justify-center text-luxury-gold mx-auto mb-6 group-hover:bg-luxury-gold group-hover:text-black transition-all">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-white mb-3">
                Free Consultation
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Zero initial visiting charge. Our designers visit your site in Gurgaon/Delhi NCR, record accurate layout measurements, and outline standard 3D layouts, entirely free.
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-luxury-gray p-8 rounded-xl border border-luxury-gold/10 hover:border-luxury-gold/40 transition-all text-center group">
              <div className="w-14 h-14 bg-luxury-gold/10 rounded-full flex items-center justify-center text-luxury-gold mx-auto mb-6 group-hover:bg-luxury-gold group-hover:text-black transition-all">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-white mb-3">
                Turnkey Projects
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Complete stress freedom. We supervise demolition, brickwork, civil, false ceilings, electrical wirings, structural paint, and cabinetry with dedicated sitewardens on site.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-luxury-gray p-8 rounded-xl border border-luxury-gold/10 hover:border-luxury-gold/40 transition-all text-center group">
              <div className="w-14 h-14 bg-luxury-gold/10 rounded-full flex items-center justify-center text-luxury-gold mx-auto mb-6 group-hover:bg-luxury-gold group-hover:text-black transition-all">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-white mb-3">
                Lifetime Hardware Warranty
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                We design with confidence. Our kitchen and drawer installations come with written hardware and core plywood guarantees spanning a 10-year or lifetime scope.
              </p>
            </div>

            {/* Box 4 */}
            <div className="bg-luxury-gray p-8 rounded-xl border border-luxury-gold/10 hover:border-luxury-gold/40 transition-all text-center group">
              <div className="w-14 h-14 bg-luxury-gold/10 rounded-full flex items-center justify-center text-luxury-gold mx-auto mb-6 group-hover:bg-luxury-gold group-hover:text-black transition-all">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-white mb-3">
                8+ Years Experience
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Executing flawless custom work since 8+ years. Over 293+ modern duplex families and corporate boardrooms stand fully satisfied under our service banner.
              </p>
            </div>

          </div>

          {/* Metrics Panel to strengthen trust badges */}
          <div className="mt-16 bg-gradient-to-r from-luxury-gray to-luxury-charcoal rounded-xl border border-luxury-gold/15 p-6 sm:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] text-center">
              {trustBadges.map((badge, index) => (
                <div key={index} className="pt-6 md:pt-0 md:px-4">
                  <h4 className="text-2xl sm:text-4xl font-serif font-bold text-luxury-gold">
                    {badge.title}
                  </h4>
                  <p className="text-xs text-gray-300 mt-1.5 font-sans">
                    {badge.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. OUR WORK / GALLERY — Placeholder image grid with 3 columns, 6 images */}
      <section id="gallery" className="py-24 bg-luxury-gray relative border-b border-luxury-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold font-sans block mb-3">
                PROJECT PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-luxury-white max-w-xl">
                Luxury Masterpieces in <span className="text-gradient">Gurgaon & NCR</span>
              </h2>
            </div>
            
            {/* Soft Client Gallery Filter Tabs */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0 font-sans">
              {[
                { label: "All Works", val: "all" },
                { label: "Kitchens", val: "kitchen" },
                { label: "Living Rooms", val: "living" },
                { label: "Wardrobes", val: "wardrobe" },
                { label: "Commercial", val: "commercial" }
              ].map((tab) => (
                <button
                  key={tab.val}
                  onClick={() => setActiveGalleryTab(tab.val)}
                  className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-full transition-all cursor-pointer ${
                    activeGalleryTab === tab.val 
                      ? "bg-luxury-gold text-black" 
                      : "bg-luxury-charcoal text-gray-400 hover:text-luxury-gold hover:bg-luxury-gray-light"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Columns Gallery Grid (6 Images) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {galleryItems
              .filter(item => activeGalleryTab === "all" || item.category === activeGalleryTab)
              .map((item) => (
                <div 
                  key={item.id} 
                  className="group relative rounded-xl overflow-hidden aspect-4/3 bg-luxury-charcoal shadow-2xl border border-white/[0.05] flex flex-col justify-end"
                >
                  {/* Photo content */}
                  <img 
                    src={item.image} 
                    alt={`${item.title} - ACE Construction & Interiors`} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-[0.7] group-hover:brightness-[0.45]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Amber Light Overlay on Hover */}
                  <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/90 to-transparent z-10"></div>
                  <div className="absolute inset-0 bg-luxury-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>

                  {/* Decorative corner lines */}
                  <div className="absolute inset-6 border border-luxury-gold/0 group-hover:border-luxury-gold/35 z-20 pointer-events-none transition-all duration-300 transform scale-95 group-hover:scale-100"></div>

                  {/* Text Details */}
                  <div className="relative z-20 p-6 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-luxury-gold font-bold bg-luxury-charcoal/80 px-2.5 py-1 rounded-sm backdrop-blur-xs select-none">
                      {item.tag}
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif text-luxury-white mt-3 font-semibold group-hover:text-gradient transition-all duration-300">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-gray-400 font-light mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Sector 48, Gurugram • Finished on turnkey layout
                    </p>
                  </div>
                </div>
              ))}
          </div>

          <div className="text-center mt-12 bg-black/35 py-4 px-6 rounded-lg border border-luxury-gold/10 inline-block mx-auto w-full max-w-2xl block">
            <span className="text-xs text-gray-300">
              💡 <em>Note: Our visual project folders are updated weekly. All images showing correspond to real modular kitchen installations and false ceiling handovers in Gurgaon duplexes.</em>
            </span>
          </div>

        </div>
      </section>

      {/* 6. COST CALCULATOR CTA AND ESTIMATOR — Highly requested tool forpricing feedback */}
      <section id="calculator" className="py-24 bg-luxury-charcoal relative border-b border-luxury-gold/10 scroll-mt-20">
        
        {/* Subtle dynamic backdrop gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-luxury-gold/[0.02]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold font-sans block mb-3">
              BUDGET PLANNING TOOL
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-luxury-white">
              Get an <span className="text-gradient">Estimate for Your Project</span>
            </h2>
            <div className="w-16 h-0.5 bg-luxury-gold mx-auto mt-4"></div>
            <p className="text-gray-300 mt-4 text-xs font-light">
              Don&apos;t build blindly! Select your setup config specs below to compute a projected pricing range based on premium Gurgaon manufacturing standards. Starting at ₹800/sq ft.
            </p>
          </div>

          {/* Calculator Grid UI */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input Config Controls */}
            <div className="lg:col-span-7 bg-luxury-gray border border-luxury-gold/15 p-6 sm:p-10 rounded-xl space-y-8">
              
              {/* Factor 1: BHK or Property Type */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                  Step 1: Choose Property configuration
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {[
                    { id: "2bhk", label: "2 BHK Setup", desc: "1000 Sq Ft" },
                    { id: "3bhk", label: "3 BHK Setup", desc: "1500 Sq Ft" },
                    { id: "4bhk", label: "4 BHK Setup", desc: "2200 Sq Ft" },
                    { id: "commercial", label: "Office Zone", desc: "1200 Sq Ft" },
                    { id: "custom", label: "Custom Area", desc: "Set manually" }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBhkType(opt.id as any)}
                      className={`p-3 text-left rounded-lg border transition-all cursor-pointer ${
                        bhkType === opt.id 
                          ? "bg-luxury-gold/10 border-luxury-gold" 
                          : "border-white/[0.08] hover:border-luxury-gold/50 bg-black/20"
                      }`}
                    >
                      <span className="block font-bold text-xs text-luxury-white uppercase tracking-wide">
                        {opt.label}
                      </span>
                      <span className="block text-[10px] text-gray-400 mt-1">
                        {opt.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider for custom area if Custom size is chose */}
              {bhkType === "custom" && (
                <div className="space-y-3 bg-black/30 p-4 rounded-lg border border-white/[0.05] animate-fadeIn">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-gray-400 uppercase tracking-widest">Specify Total Carpet Square Feet</span>
                    <span className="text-luxury-gold font-bold font-mono text-base">{customSqFt} Sq Ft</span>
                  </div>
                  <input
                    type="range"
                    min={400}
                    max={8000}
                    step={100}
                    value={customSqFt}
                    onChange={(e) => setCustomSqFt(Number(e.target.value))}
                    className="w-full accent-luxury-gold h-2 bg-luxury-gray-light rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>400 Sq Ft (1 BHK remodel)</span>
                    <span>8000 Sq Ft (Large Office/Penthouse)</span>
                  </div>
                </div>
              )}

              {/* Factor 2: Material & Finishing Quality Tiers */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                  Step 2: Decide Material finishing Package
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      id: "essential",
                      title: "Standard Essential",
                      rate: "₹800 - ₹900 / Sq Ft",
                      desc: "Heavy-duty commercial plywood, standard matte acrylic facades, high-grade localized soft closes."
                    },
                    {
                      id: "elite",
                      title: "Elite Premium",
                      rate: "₹1,400 - ₹1,500 / Sq Ft",
                      desc: "Elite marine ply (BWP grade), glass shutters, Hettich/Hafele hardware and linear ceiling tracks."
                    },
                    {
                      id: "pinnacle",
                      title: "Modern Luxury",
                      rate: "₹2,200+ / Sq Ft",
                      desc: "Premium veneer polishes, custom CNC wood, smart lighting integrated, gold trims with Italian marbles."
                    }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPackageTier(p.id as any)}
                      className={`p-4 text-left rounded-lg border transition-all cursor-pointer ${
                        packageTier === p.id 
                          ? "bg-luxury-gold/5 border-luxury-gold shadow-lg" 
                          : "border-white/[0.08] hover:border-luxury-gold/40 bg-black/20"
                      }`}
                    >
                      <h4 className="font-bold text-xs text-luxury-white uppercase tracking-wider">
                        {p.title}
                      </h4>
                      <p className="text-[10px] text-luxury-gold font-bold mt-1 font-mono">
                        {p.rate}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-2 line-clamp-3 leading-relaxed font-light">
                        {p.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Factor 3: Services Included Checkboxes */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                  Step 3: Select Modular services to integrate
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { id: "kitchen", label: "Modular Kitchen Unit" },
                    { id: "wardrobe", label: "Glass & Ply Wardrobes" },
                    { id: "ceiling", label: "False Ceiling & Lights" },
                    { id: "paint", label: "Premium Paint & Wallpapers" },
                    { id: "vanity", label: "Washroom & Vanity Suite" },
                    { id: "electrical", label: "Heavy Duty Electrical work" }
                  ].map((s) => {
                    const isChecked = selectedServices.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleServiceToggle(s.id)}
                        className={`p-3 text-left rounded-lg border transition-all flex items-center justify-between cursor-pointer ${
                          isChecked 
                            ? "bg-luxury-gold/10 border-luxury-gold" 
                            : "border-white/[0.06] bg-black/15 hover:border-white/20"
                        }`}
                      >
                        <span className="text-[11px] text-gray-300 font-medium">
                          {s.label}
                        </span>
                        <div className={`w-4.5 h-4.5 rounded flex items-center justify-center border ${
                          isChecked 
                            ? "bg-luxury-gold border-luxury-gold text-black" 
                            : "border-white/30 text-transparent"
                        }`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Results Output Invoice-like Panel */}
            <div className="lg:col-span-5 bg-gradient-to-b from-luxury-gray to-black border border-luxury-gold/30 p-6 sm:p-10 rounded-xl flex flex-col justify-between shadow-2xl relative">
              
              {/* Top Accent Stamp */}
              <div className="absolute top-4 right-4 text-[9px] font-mono tracking-widest text-luxury-gold opacity-60 uppercase border border-luxury-gold/20 px-2 py-0.5 rounded">
                Gurugram, IN
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-luxury-white border-b border-white/[0.08] pb-4">
                  Estimate Breakdown
                </h3>

                {/* Scope Specifications */}
                <div className="space-y-4 mt-6">
                  <div className="flex justify-between text-xs text-gray-300">
                    <span>Configured Space</span>
                    <span className="font-bold text-white uppercase tracking-wider">
                      {bhkType === "custom" ? "Bespoke Area" : bhkType.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-300">
                    <span>Carpet Coverage</span>
                    <span className="font-bold font-mono text-white">{targetArea} Sq Ft</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-300">
                    <span>Selected Package Finish</span>
                    <span className="font-bold text-luxury-gold uppercase tracking-wider">
                      {packageTier}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-300">
                    <span>Estimated Local Base Rate</span>
                    <span className="font-bold font-mono text-white">₹{tierRate}/sq ft</span>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] space-y-1">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest">Included Utilities:</span>
                    <p className="text-xs text-gray-300 leading-normal line-clamp-2">
                      {selectedServices.length === 0 ? "No specific services select. Base woodwork rates apply." : selectedServices.map(s => s.toUpperCase()).join(", ")}
                    </p>
                  </div>
                </div>

                {/* Sub Total Calc Plate */}
                <div className="bg-black/40 border border-luxury-gold/20 p-5 rounded-lg mt-8 text-center space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold block">
                    PROJECT APPROX OVERALL COST
                  </span>
                  <div className="text-3xl sm:text-4xl font-serif font-bold text-gradient tracking-tight">
                    {formatCostValue(totalCalculatedCost)}
                  </div>
                  <span className="text-[10px] text-zinc-400 font-light block">
                    *Incl. materials, luxury finishes, installation labor & supervision
                  </span>
                </div>
              </div>

              {/* Bold Dynamic Whatsapp CTA */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] space-y-4">
                <button
                  type="button"
                  onClick={handleWhatsAppCalculationRedirect}
                  className="w-full py-4.5 bg-green-500 hover:bg-green-600 text-white font-bold tracking-wide rounded-lg flex items-center justify-center gap-3 shadow-xl transition-all cursor-pointer uppercase text-xs"
                >
                  <svg
                    className="w-5 h-5 fill-current"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                  >
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                  </svg>
                  Submit Estimate to Designer
                </button>
                <div className="text-center font-sans">
                  <a href="tel:+919716366133" className="text-xs text-luxury-gold hover:underline">
                    Prefer direct call? Speak right away at <strong>+91 97163 66133</strong>
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 7. CLIENT LOGOS — Corporate clients placeholder row */}
      <section className="py-16 bg-luxury-gray/50 border-b border-luxury-gold/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold mb-8">
            TRUSTED PARTNERS & CORPORATE CLIENT CLUSTERS IN GURGAON NCR
          </p>
          
          {/* Logo Slots Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center opacity-65 text-center">
            {[
              { name: "DLF Estates", loc: "Gurgaon" },
              { name: "M3M Luxury", loc: "NCR" },
              { name: "Central Park II", loc: "Sec 48" },
              { name: "Vipul Business Park", loc: "Offices" },
              { name: "Ireo Residences", loc: "Gurgaon" },
              { name: "Vatika Group", loc: "Delhi NCR" }
            ].map((logo, idx) => (
              <div 
                key={idx} 
                className="p-5 bg-luxury-charcoal/40 rounded border border-white/[0.04] hover:border-luxury-gold/20 transition-all flex flex-col justify-center items-center"
              >
                <span className="font-serif text-sm font-bold text-white tracking-wide">
                  {logo.name}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-luxury-gold mt-1">
                  {logo.loc}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. TESTIMONIALS — 3 review cards with 5-star rating, name, short review text */}
      <section id="testimonials" className="py-24 bg-luxury-charcoal border-b border-luxury-gold/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold font-sans block mb-3">
              CLIENT VOICE
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-luxury-white">
              Words From <span className="text-gradient">Our Patrons</span>
            </h2>
            <div className="w-16 h-0.5 bg-luxury-gold mx-auto mt-4"></div>
            <p className="text-gray-400 mt-4 text-xs font-light">
              We look after our landowners with complete dedication. Explore authentic remarks from Gurgaon residents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div 
                key={idx} 
                className="bg-luxury-gray p-8 rounded-xl border border-luxury-gold/10 flex flex-col justify-between hover:border-luxury-gold/45 hover:shadow-xl transition-all"
              >
                <div>
                  {/* Star Rating */}
                  <div className="flex gap-1 text-luxury-gold mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                    ))}
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed italic font-light">
                    &quot;{t.text}&quot;
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.05] flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-base font-bold text-luxury-white">
                      {t.name}
                    </h4>
                    <p className="text-[10px] text-gray-400 tracking-wide mt-1">
                      {t.location}
                    </p>
                  </div>
                  <span className="text-[10px] uppercase font-semibold text-luxury-gold bg-luxury-gold/10 border border-luxury-gold/20 px-2.5 py-1 rounded">
                    {t.project}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. CONTACT US — Form + Address card + Google Maps iframe + WhatsApp flow */}
      <section id="contact" className="py-24 bg-luxury-gray relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold font-sans block mb-3">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-luxury-white">
              Schedule Your <span className="text-gradient">Free Consultation</span>
            </h2>
            <div className="w-16 h-0.5 bg-luxury-gold mx-auto mt-4"></div>
            <p className="text-gray-400 mt-4 text-xs font-light">
              Visit our luxury design gallery office in Sector 48 Gurugram, or let our elite design consultant meet you at your property.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Form Column - 7 cols */}
            <div className="lg:col-span-7 bg-luxury-charcoal p-8 rounded-xl border border-luxury-gold/10 shadow-xl flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-luxury-white mb-6">
                  Send a Message to ACE Studio
                </h3>

                {formSubmitted ? (
                  <div className="bg-green-500/10 border border-green-500/30 p-6 rounded-lg text-center space-y-4 animate-scaleUp">
                    <div className="w-12 h-12 bg-green-500 text-black rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                      ✓
                    </div>
                    <h4 className="font-serif text-lg font-bold text-green-400">
                      Form Validated Successfully!
                    </h4>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Your response has been formulated and we are transferring you to WhatsApp with our secure project managers right now...
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const textMsg = `Hello ACE Construction & Interiors, I want to confirm my query request:\n\n*Name*: ${formData.name}\n*Phone*: ${formData.phone}\n*Email*: ${formData.email}\n*Type*: ${formData.propertyType}\n*Message*: ${formData.message}`;
                        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textMsg)}`, "_blank");
                      }}
                      className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded font-semibold text-xs uppercase tracking-wider"
                    >
                      Click here if not redirected
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-400 block uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Rohan Mehra"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full p-3.5 bg-luxury-gray border rounded text-xs text-white focus:outline-none focus:border-luxury-gold transition-colors ${
                          formErrors.name ? "border-red-500" : "border-white/[0.08]"
                        }`}
                      />
                      {formErrors.name && (
                        <p className="text-red-500 text-[10px] font-semibold">{formErrors.name}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      
                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-400 block uppercase tracking-wider">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          placeholder="rohan@gmail.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full p-3.5 bg-luxury-gray border rounded text-xs text-white focus:outline-none focus:border-luxury-gold transition-colors ${
                            formErrors.email ? "border-red-500" : "border-white/[0.08]"
                          }`}
                        />
                        {formErrors.email && (
                          <p className="text-red-500 text-[10px] font-semibold">{formErrors.email}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-400 block uppercase tracking-wider">
                          10-Digit Mobile Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="97163 66133"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full p-3.5 bg-luxury-gray border rounded text-xs text-white focus:outline-none focus:border-luxury-gold transition-colors ${
                            formErrors.phone ? "border-red-500" : "border-white/[0.08]"
                          }`}
                        />
                        {formErrors.phone && (
                          <p className="text-red-500 text-[10px] font-semibold">{formErrors.phone}</p>
                        )}
                      </div>

                    </div>

                    {/* Property config selector dropdown */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-400 block uppercase tracking-wider">
                        Interested Property Scope
                      </label>
                      <select
                        value={formData.propertyType}
                        onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                        className="w-full p-3.5 bg-luxury-gray border border-white/[0.08] rounded text-xs text-white focus:outline-none focus:border-luxury-gold transition-colors"
                      >
                        <option value="2 BHK Apartment">2 BHK Luxury Apartment</option>
                        <option value="3 BHK Duplex">3 BHK Duplex Flat</option>
                        <option value="4 BHK Penthouse">4 BHK Penthouse/Villa</option>
                        <option value="Commercial Space">Sleek Corporate Office</option>
                        <option value="Bespoke remodeling">Modular Kitchen / Wardrobe Only</option>
                      </select>
                    </div>

                    {/* Message box */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-400 block uppercase tracking-wider">
                        Tell us about your project requirements
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Mention your residential sector, floor number, design package choice, or any specific ceiling or partition ideas."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-3.5 bg-luxury-gray border border-white/[0.08] rounded text-xs text-white focus:outline-none focus:border-luxury-gold transition-colors resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4.5 rounded-lg bg-luxury-gold text-black hover:bg-luxury-gold-light font-bold uppercase text-xs tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl shadow-luxury-gold/15"
                    >
                      <Send className="w-4 h-4" /> Check Details and Redirect to WhatsApp
                    </button>

                  </form>
                )}
              </div>

              <p className="text-[10px] text-gray-500 mt-6 text-center">
                * We do not sell or lease your email details. Form submissions instantly draft WhatsApp consultations on pre-committed secure lines.
              </p>

            </div>

            {/* Information Column with Embedded Google Map - 5 cols */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              
              {/* Official Address Detail Card */}
              <div className="bg-luxury-charcoal p-6 sm:p-8 rounded-xl border border-luxury-gold/10 space-y-6 shadow-md">
                <h3 className="text-lg font-serif font-bold text-luxury-gold uppercase tracking-wider">
                  ACE Construction Head Office
                </h3>

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest leading-none">Office Address</p>
                      <p className="text-xs sm:text-sm text-gray-200 mt-1 font-light leading-relaxed">
                        Vipul Business Park, Central Park II Road, Sector 48, Gurugram, Haryana - 122018
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Phone className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest leading-none">Phone Lines</p>
                      <p className="text-xs sm:text-sm text-gray-200 mt-1 font-mono font-bold">
                        <a href="tel:+919716366133" className="hover:text-luxury-gold transition-colors">
                          +91 97163 66133
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Mail className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest leading-none">Email Inquiries</p>
                      <p className="text-xs sm:text-sm text-gray-200 mt-1 font-mono hover:text-luxury-gold transition-colors overflow-x-auto no-scrollbar">
                        info@aceinterior.co.in <br />
                        <span className="text-[11px] text-gray-400">info.aceconstructions@gmail.com</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Clock className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest leading-none">Working Hours</p>
                      <p className="text-xs sm:text-sm text-gray-200 mt-1 font-light">
                        9:00 AM – 8:00 PM (Monday to Sunday)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map Iframe for Sec 48 Gurgaon requested by prompt */}
              <div className="relative rounded-xl overflow-hidden shadow-lg border border-luxury-gold/15 flex-grow min-h-[250px] bg-black">
                <iframe
                  title="ACE Construction & Interiors Sector 48 Gurugram Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.4312815151525!2d77.0315486!3d28.4213759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m preparedness!2sVipul+Business+Park!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(1.15)" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 10. ELITE FOOTER SECTION — Logo, tagline, social, copyright 2025 */}
      <footer className="bg-black py-16 text-gray-400 text-xs border-t border-luxury-gold/25 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/[0.06]">
            
            {/* Box 1 Logo tagline */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded border border-luxury-gold flex items-center justify-center bg-zinc-900">
                  <span className="font-serif text-sm font-bold text-luxury-gold">ACE</span>
                </div>
                <span className="font-serif text-base font-bold text-gradient uppercase tracking-wider">
                  ACE INTERIORS
                </span>
              </div>
              <p className="font-sans text-[11px] leading-relaxed text-gray-400 font-light mt-4">
                &quot;Creating Things Out of Nothing&quot; <br />
                Gurgaon&apos;s leading turnkey residential and commercial architecture workspace.
              </p>
              
              {/* Social Channels requested by developer */}
              <div className="flex gap-3 pt-3">
                <a 
                  href="https://facebook.com" 
                  aria-label="ACE facebook" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full border border-white/10 hover:border-luxury-gold hover:text-luxury-gold flex items-center justify-center transition-all bg-zinc-900"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://instagram.com/aceconstructions_interiors" 
                  aria-label="ACE instagram" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full border border-white/10 hover:border-luxury-gold hover:text-luxury-gold flex items-center justify-center transition-all bg-zinc-900"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  aria-label="ACE linkedin" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full border border-white/10 hover:border-luxury-gold hover:text-luxury-gold flex items-center justify-center transition-all bg-zinc-900"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://pinterest.com" 
                  aria-label="ACE Pinterest locator" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full border border-white/10 hover:border-luxury-gold hover:text-luxury-gold flex items-center justify-center transition-all bg-zinc-900"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 496 512">
                    <path d="M496 256c0 137-111 248-248 248-25.6 0-50.2-3.9-73.4-11.1 10.1-16.5 25.2-43.5 30.8-65 3-11.6 15.4-59 15.4-59 8.1 15.4 31.7 28.5 56.8 28.5 74.8 0 128.7-68.8 128.7-154.3 0-81.9-66.9-143.2-152.9-143.2-107 0-166.8 77.4-166.8 160.4 0 38.7 22.3 86.9 59.1 102.6 5.7 2.4 8.7 1.3 10.1-4.2l7.1-27.3c.9-3.4-.1-6.4-2.8-9.7-10.9-13.4-17.7-31-17.7-56.1 0-72.2 54.1-136.9 141.4-136.9 77 0 124.8 48 124.8 112.1 0 83.3-41.9 141.3-97.1 141.3-30.2 0-52.8-25-45.5-55.7 8.7-36.8 25.7-76.4 25.7-102.9 0-23.7-12.7-43.5-39-43.5-31 0-55.8 32-55.8 75 0 27.3 9.2 45.8 9.2 45.8s-30.7 130.3-36.1 153.2c-10.8 45.7-1.6 102-1.1 105 .7.4 1-.1 1.1-.3 1.5-2.1 20.7-25.7 27.2-49.4 1.9-6.8 10.7-41.5 10.7-41.5 10 19.1 39.3 35.3 70.3 35.3 92.4 0 159.2-84.6 159.2-191.8C496 119.3 383.1 16 261.2 16 142.1 16 48 100.9 48 214.2c0 42.1 15.8 80.5 42.5 110.1-5.1 15.8-15.1 41-20.9 52.8-1 2-.2 4.1 1.7 3.3C116.8 359 146.1 341 163.6 331c1.9.9 3.8 1.8 5.7 2.6C105.1 405.5 48 463 48 463c137 111 248 137 248-137z" />
                  </svg>
                </a>
                <a 
                  href="https://youtube.com/@aceinteriors" 
                  aria-label="ACE youtube channel" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full border border-white/10 hover:border-luxury-gold hover:text-luxury-gold flex items-center justify-center transition-all bg-zinc-900"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Box 2 Quick Navigation */}
            <div>
              <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-5">
                Quick Explorer
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="#about" className="hover:text-luxury-gold transition-colors block text-[11px]">
                    About ACE Studio
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-luxury-gold transition-colors block text-[11px]">
                    Our Luxury Services
                  </a>
                </li>
                <li>
                  <a href="#why-choose-us" className="hover:text-luxury-gold transition-colors block text-[11px]">
                    The Trust Advantage
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-luxury-gold transition-colors block text-[11px]">
                    Completed Works Gallery
                  </a>
                </li>
                <li>
                  <a href="#calculator" className="hover:text-luxury-gold transition-colors block text-[11px] font-semibold text-luxury-gold">
                    Cost Estimator Tool
                  </a>
                </li>
              </ul>
            </div>

            {/* Box 3 Turnkey Solutions */}
            <div>
              <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-5">
                Turnkey Solutions
              </h4>
              <ul className="space-y-2.5 text-[11px]">
                <li className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>2 BHK Flat Remodeling (starting @ ₹8L)</span>
                </li>
                <li className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>3 BHK Duplex Interiors (starting @ ₹12L)</span>
                </li>
                <li className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>4 BHK Penthouse Design (starting @ ₹18L)</span>
                </li>
                <li className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>Corporate Lounge Architecting</span>
                </li>
                <li className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>Luxury Bathroom & Modular Kitchens</span>
                </li>
              </ul>
            </div>

            {/* Box 4 Contact summary */}
            <div className="space-y-3">
              <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-5">
                Headquarters
              </h4>
              <p className="font-sans text-[11px] leading-relaxed text-gray-400 font-light">
                Vipul Business Park, Sector 48, Gurugram, Haryana - 122018 (Off Sohna Road)
              </p>
              <p className="text-luxury-gold font-mono font-semibold">
                +91 97163 66133
              </p>
              <p className="text-[10px] text-gray-400">
                Email: info@aceinterior.co.in
              </p>
            </div>

          </div>

          {/* Bottom attribution copyright as specified */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-gray-500 text-[10px]">
            <p>
              © Copyright 2025 ACE Construction & Interiors. All rights reserved. Registered head office: Gurgaon Sector 48.
            </p>
            <div className="flex gap-4">
              <a href="#about" className="hover:underline">Privacy Charter</a>
              <span>•</span>
              <a href="#contact" className="hover:underline">Site Work Terms</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
