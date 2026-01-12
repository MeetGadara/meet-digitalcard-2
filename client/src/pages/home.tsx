import { useState, useRef } from "react";
import { Phone, Mail, Globe, Linkedin, Instagram, Camera, MessageCircle, Download, Share2, MapPin, BadgeCheck, ChevronRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import avatarImage from "@assets/generated_images/meet_gadara_new.jpg";
import { BookingDrawer } from "@/components/booking-drawer";

const services = [
  "Website Development",
  "Mobile Application Development",
  "Game Development",
  "Cyber Security",
  "Graphic Design",
  "Social Media Marketing",
  "Digital Marketing",
  "SEO",
  "Application Development",
  "Software Development",
];

const trustMetrics = [
  { label: "10+ Services", sublabel: "Full-Stack" },
  { label: "End-to-End", sublabel: "Digital" },
  { label: "Security", sublabel: "Focused" },
];

const contactLinks = [
  { icon: Phone, label: "Call", href: "tel:+919016856450", color: "from-emerald-500 to-green-600" },
  { icon: Mail, label: "Email", href: "mailto:meetgadara24@gmail.com", color: "from-red-500 to-rose-600" },
  { icon: Globe, label: "Website", href: "#", color: "from-blue-500 to-cyan-600" },
  { icon: Linkedin, label: "LinkedIn", href: "#", color: "from-blue-600 to-blue-700" },
  { icon: Instagram, label: "Instagram", href: "#", color: "from-pink-500 to-purple-600" },
  { icon: Camera, label: "Snapchat", href: "#", color: "from-yellow-400 to-amber-500" },
];

export default function Home() {
  const handleSaveContact = () => {
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:Meet Gadara
ORG:The Big 3
TITLE:Founder-CEO
TEL:+919016856450
EMAIL:meetgadara24@gmail.com
ADR:;;Gujarat;India
END:VCARD`;
    const blob = new Blob([vCard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "meet_gadara.vcf";
    link.click();
    URL.revokeObjectURL(url);
  };

  const [activeTab, setActiveTab] = useState<'about' | 'services'>('about');
  const [showAllServices, setShowAllServices] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && activeTab === 'about') {
      setActiveTab('services');
    }
    if (isRightSwipe && activeTab === 'services') {
      setActiveTab('about');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Meet Gadara - The Big 3",
        text: "Connect with Meet Gadara, Founder-CEO of The Big 3",
        url: window.location.href,
      });
    }
  };

  return (
    <div className="min-h-screen hero-gradient noise overflow-x-hidden">
      <div className="max-w-md mx-auto px-4 py-8 space-y-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <div className="card-gradient rounded-3xl p-6 pt-36 border border-white/5 glow noise relative overflow-hidden" data-testid="card-hero">
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary/10 to-transparent" />

            <div className="absolute top-4 left-1/2 -translate-x-1/2">
              <div className="relative">
                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-card glow-accent">
                  <img
                    src={avatarImage}
                    alt="Meet Gadara"
                    className="w-full h-full object-cover object-[center_1%]"
                    data-testid="img-avatar"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1.5">
                  <BadgeCheck className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>

            <div className="text-center space-y-3 relative z-10">
              <div>
                <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }} data-testid="text-name">
                  Meet Gadara
                </h1>
                <p className="text-muted-foreground text-sm mt-1" data-testid="text-title">
                  Founder-CEO – <a href="https://www.thebig3.in" target="_blank" rel="noopener noreferrer" className="text-gradient font-bold underline decoration-primary/50 hover:decoration-primary transition-all">The Big 3</a>
                </p>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-muted-foreground text-xs">
                <MapPin className="w-3 h-3" />
                <span data-testid="text-location">Gujarat, India</span>
              </div>
            </div>

            <div className="mt-6 px-4">
              <p className="text-sm text-muted-foreground text-center leading-relaxed font-medium">
                We build <span className="text-black">secure, scalable digital products</span> that drive growth.
              </p>
            </div>

            <div className="flex gap-3 mt-6">
              <motion.button
                onClick={handleSaveContact}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-white font-semibold py-3.5 px-6 rounded-2xl text-center text-sm transition-all hover:shadow-lg hover:shadow-primary/25"
                data-testid="button-save-contact-hero"
              >
                <Download className="w-4 h-4" />
                <span>Save Contact</span>
              </motion.button>
              <motion.a
                href="https://wa.me/919016856450"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 px-5 rounded-2xl text-sm transition-all"
                data-testid="button-whatsapp"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card-gradient rounded-3xl p-6 border border-white/5 noise overflow-hidden"
          data-testid="card-about-services"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => setActiveTab('about')}
              className={`text-lg font-semibold transition-colors ${activeTab === 'about' ? 'text-foreground' : 'text-muted-foreground/50'}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              About
            </button>
            <div className="h-4 w-[1px] bg-white/10" />
            <button
              onClick={() => setActiveTab('services')}
              className={`text-lg font-semibold transition-colors ${activeTab === 'services' ? 'text-foreground' : 'text-muted-foreground/50'}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              Services
            </button>
          </div>

          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-out will-change-transform"
              style={{ transform: `translateX(${activeTab === 'about' ? '0%' : '-50%'})`, width: '200%' }}
            >
              {/* About Panel */}
              <div className="w-1/2 pr-6">
                <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-about">
                  At The Big 3, we craft cutting-edge websites, mobile applications, and immersive games while driving success with SEO, social media, and digital marketing. Our expertise in cybersecurity ensures robust digital protection, empowering businesses to thrive in the ever-evolving digital landscape.
                </p>
              </div>

              {/* Services Panel */}
              <div className="w-1/2 pl-6">
                <div className="space-y-2">
                  {/* First 3 visible services */}
                  {services.slice(0, 3).map((service, i) => (
                    <div
                      key={service}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 group hover:bg-white/[0.05] transition-all cursor-pointer"
                      data-testid={`service-${i}`}
                    >
                      <span className="text-sm text-foreground/90">{service}</span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </div>
                  ))}

                  {/* Hidden services with smooth expand transition */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${showAllServices ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden space-y-2">
                      {/* Add a small top margin to separate from the static list */}
                      <div className="pt-2 space-y-2">
                        {services.slice(3).map((service, i) => (
                          <div
                            key={service}
                            className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 group hover:bg-white/[0.05] transition-all cursor-pointer"
                            data-testid={`service-hidden-${i}`}
                          >
                            <span className="text-sm text-foreground/90">{service}</span>
                            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Toggle Button */}
                  <button
                    onClick={() => setShowAllServices(!showAllServices)}
                    className="w-full text-center text-xs text-muted-foreground/60 hover:text-primary transition-colors py-2 mt-2 outline-none focus-visible:text-primary"
                    aria-expanded={showAllServices}
                  >
                    {showAllServices ? "Show less services" : "Show more services"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card-gradient rounded-3xl p-6 border border-white/5 noise"
          data-testid="card-contact"
        >
          <h2 className="text-lg font-semibold mb-4" style={{ fontFamily: "var(--font-display)" }}>Connect</h2>
          <div className="grid grid-cols-2 gap-3">
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-all group"
                data-testid={`link-${link.label.toLowerCase()}`}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center`}>
                  <link.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-foreground/90 group-hover:text-foreground transition-colors">{link.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex gap-3"
        >
          <motion.button
            onClick={() => setIsBookingOpen(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 flex items-center justify-center gap-2 card-gradient border border-white/10 text-foreground font-medium py-4 rounded-2xl text-sm hover:bg-white/[0.05] transition-all"
            data-testid="button-book-meeting-footer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Meeting</span>
          </motion.button>
          <motion.button
            onClick={handleShare}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 flex items-center justify-center gap-2 card-gradient border border-white/10 text-foreground font-medium py-4 rounded-2xl text-sm hover:bg-white/[0.05] transition-all"
            data-testid="button-share"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Profile</span>
          </motion.button>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center pt-4 pb-8"
        >
          <p className="text-sm font-bold text-[#181c25]" data-testid="text-copyright">
            © 2026 Meet Gadara
          </p>
          <p className="text-xs font-bold text-[#181c25] mt-1">
            Think Big. We Do The Rest
          </p>
        </motion.footer>
      </div>
      <BookingDrawer open={isBookingOpen} onOpenChange={setIsBookingOpen} />
    </div>
  );
}
