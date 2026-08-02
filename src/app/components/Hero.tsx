import { motion } from "motion/react";
import { Star, Phone, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1605355602642-12553dfe6066?w=1800&h=1000&fit=crop&auto=format"
          alt="Armada Trikarsa Rent Car"
          className="w-full h-full object-cover"
          style={{ opacity: 0.25 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 50%, rgba(220,38,38,0.15) 100%)",
          }}
        />
      </div>

      {/* Red vertical accent */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ background: "#dc2626" }}
        initial={{ scaleY: 0, originY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
      />

      {/* Red bottom line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, #dc2626, transparent)" }}
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px" style={{ background: "#dc2626" }} />
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 600,
                  fontSize: "13px",
                  color: "#dc2626",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                }}
              >
                Bandar Lampung · Buka 24 Jam
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(52px, 8vw, 88px)",
                color: "#ffffff",
                lineHeight: 0.95,
                letterSpacing: "-1px",
                textTransform: "uppercase",
              }}
            >
              SEWA MOBIL
              <br />
              <span style={{ color: "#dc2626" }}>LAMPUNG</span>
              <br />
              TERPERCAYA
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                color: "#9ca3af",
                lineHeight: 1.7,
                maxWidth: "460px",
                marginTop: "24px",
              }}
            >
              Armada prima, AC dingin, bebas bau rokok. Tersedia sistem{" "}
              <strong style={{ color: "#e5e7eb" }}>Lepas Kunci</strong> maupun{" "}
              <strong style={{ color: "#e5e7eb" }}>Dengan Driver</strong> untuk
              kebutuhan perjalanan Anda di Lampung.
            </motion.p>

            {/* Rating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center gap-3 mt-8"
            >
              <div
                className="flex items-center gap-2 px-4 py-2 rounded"
                style={{ background: "rgba(220,38,38,0.15)", border: "1px solid rgba(220,38,38,0.35)" }}
              >
                <Star size={16} fill="#fbbf24" stroke="none" />
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 800,
                    fontSize: "18px",
                    color: "#fff",
                  }}
                >
                  5.0
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    color: "#9ca3af",
                  }}
                >
                  (49 Ulasan Google)
                </span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <a
                href="https://wa.me/6281382394412"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 rounded transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  background: "#dc2626",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 800,
                  fontSize: "17px",
                  color: "#fff",
                  letterSpacing: "1px",
                  textDecoration: "none",
                  textTransform: "uppercase",
                }}
              >
                <Phone size={18} />
                BOOKING VIA WHATSAPP
              </a>
              <a
                href="#armada"
                className="flex items-center gap-3 px-8 py-4 rounded transition-all duration-200 hover:border-red-500 hover:text-white"
                style={{
                  border: "1px solid rgba(255,255,255,0.25)",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "17px",
                  color: "#e5e7eb",
                  letterSpacing: "1px",
                  textDecoration: "none",
                  textTransform: "uppercase",
                }}
              >
                LIHAT ARMADA
              </a>
            </motion.div>
          </div>

          {/* Right: Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="hidden lg:block"
          >
            <div
              className="rounded-lg p-8"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
              }}
            >
              {/* Map location */}
              <div className="flex items-start gap-4 mb-8">
                <div
                  className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(220,38,38,0.2)" }}
                >
                  <MapPin size={18} style={{ color: "#dc2626" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 700,
                      fontSize: "15px",
                      color: "#fff",
                      marginBottom: "4px",
                    }}
                  >
                    LOKASI KAMI
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      color: "#9ca3af",
                      lineHeight: 1.6,
                    }}
                  >
                    Jl. Padat Karya No.90, Labuhan Dalam,
                    <br />
                    Kec. Tj. Senang, Bandar Lampung 35141
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px mb-8" style={{ background: "rgba(255,255,255,0.08)" }} />

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "5.0★", label: "Rating Google" },
                  { value: "49+", label: "Ulasan Pelanggan" },
                  { value: "24 Jam", label: "Buka Setiap Hari" },
                  { value: "6 Unit", label: "Jenis Armada" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 800,
                        fontSize: "28px",
                        color: "#dc2626",
                        lineHeight: 1,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13px",
                        color: "#6b7280",
                        marginTop: "4px",
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px mt-8 mb-6" style={{ background: "rgba(255,255,255,0.08)" }} />

              {/* Phones */}
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+6281382394412"
                  className="flex items-center gap-3 hover:opacity-75 transition-opacity"
                  style={{ textDecoration: "none" }}
                >
                  <Phone size={14} style={{ color: "#dc2626" }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#e5e7eb" }}>
                    +6281382394412
                  </span>
                </a>
                <a
                  href="tel:+6281382394412"
                  className="flex items-center gap-3 hover:opacity-75 transition-opacity"
                  style={{ textDecoration: "none" }}
                >
                  {/* <Phone size={14} style={{ color: "#6b7280" }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#6b7280" }}>
                    +62 831-2453-9137
                  </span> */}
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full flex items-start justify-center pt-1"
            style={{ border: "1.5px solid rgba(255,255,255,0.3)" }}
          >
            <div className="w-1 h-2 rounded-full" style={{ background: "#dc2626" }} />
          </motion.div>
          <span
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "11px",
              color: "rgba(255,255,255,0.4)",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            SCROLL
          </span>
        </motion.div>
      </div>
    </section>
  );
}
