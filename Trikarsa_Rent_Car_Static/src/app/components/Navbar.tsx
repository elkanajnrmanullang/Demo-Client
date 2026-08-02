import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Armada", href: "#armada" },
    { label: "Layanan", href: "#layanan" },
    { label: "Ulasan", href: "#ulasan" },
    { label: "Cara Booking", href: "#cara-booking" },
    { label: "Kontak", href: "#kontak" },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(10,10,10,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(220,38,38,0.3)" : "none",
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded overflow-hidden flex items-center justify-center shrink-0"
            style={{ background: "#dc2626" }}
          >
            <img
              src="https://cdn.phototourl.com/free/2026-08-02-52322800-741e-4326-bdb2-153c9bcde90d.jpg"
              alt="Trikarsa Rent Car"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: "16px",
                color: "#fff",
                lineHeight: 1.1,
                letterSpacing: "0.5px",
              }}
            >
              CV TRIKARSA CIPTA SAMUDRA
            </div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 400,
                fontSize: "11px",
                color: "#9ca3af",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              TRIKARSA RENT CAR
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-red-500"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "14px",
                color: scrolled ? "#e5e7eb" : "rgba(255,255,255,0.85)",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/6281382394412"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              background: "#dc2626",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: "14px",
              color: "#fff",
              letterSpacing: "0.5px",
              textDecoration: "none",
            }}
          >
            <Phone size={14} />
            BOOKING SEKARANG
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{ background: "rgba(10,10,10,0.98)", borderTop: "1px solid rgba(220,38,38,0.3)" }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "15px",
                    color: "#e5e7eb",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/6281382394412"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded mt-2"
                style={{
                  background: "#dc2626",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "15px",
                  color: "#fff",
                  textDecoration: "none",
                  letterSpacing: "0.5px",
                }}
              >
                <Phone size={15} />
                BOOKING SEKARANG
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
