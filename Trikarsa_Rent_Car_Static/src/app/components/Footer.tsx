import { motion } from "motion/react";
import { MapPin, Phone, Clock, MessageSquare } from "lucide-react";

export function Footer() {
  return (
    <>
      {/* Contact section */}
      <section id="kontak" className="py-24" style={{ background: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-4"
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
                  Hubungi Kami
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                viewport={{ once: true }}
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 900,
                  fontSize: "clamp(36px, 5vw, 60px)",
                  color: "#fff",
                  lineHeight: 0.95,
                  textTransform: "uppercase",
                  marginBottom: "24px",
                }}
              >
                SIAP MELAYANI
                <br />
                <span style={{ color: "#dc2626" }}>PERJALANAN ANDA</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  color: "#6b7280",
                  lineHeight: 1.7,
                  marginBottom: "36px",
                  maxWidth: "440px",
                }}
              >
                Kami siap membantu kebutuhan sewa mobil Anda di Bandar Lampung dan sekitarnya. Hubungi
                kami sekarang untuk informasi ketersediaan dan harga terbaik.
              </motion.p>

              {/* Contact details */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                viewport={{ once: true }}
                className="flex flex-col gap-5"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(220,38,38,0.15)" }}
                  >
                    <MapPin size={18} style={{ color: "#dc2626" }} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "14px",
                        color: "#9ca3af",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        marginBottom: "3px",
                      }}
                    >
                      ALAMAT
                    </div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "14px",
                        color: "#e5e7eb",
                        lineHeight: 1.6,
                      }}
                    >
                      Jl. Padat Karya No.90, Labuhan Dalam,
                      <br />
                      Kec. Tj. Senang, Kota Bandar Lampung,
                      <br />
                      Lampung 35141
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(220,38,38,0.15)" }}
                  >
                    <Phone size={18} style={{ color: "#dc2626" }} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "14px",
                        color: "#9ca3af",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        marginBottom: "3px",
                      }}
                    >
                      TELEPON
                    </div>
                    <div className="flex flex-col gap-1">
                      <a
                        href="tel:+6281382394412"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "14px",
                          color: "#e5e7eb",
                          textDecoration: "none",
                        }}
                      >
                        +62 895-2811-5077 (WhatsApp)
                      </a>
                      <a
                        href="tel:+6281382394412"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "14px",
                          color: "#6b7280",
                          textDecoration: "none",
                        }}
                      >
                        +62 831-2453-9137
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(220,38,38,0.15)" }}
                  >
                    <Clock size={18} style={{ color: "#dc2626" }} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "14px",
                        color: "#9ca3af",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        marginBottom: "3px",
                      }}
                    >
                      JAM OPERASIONAL
                    </div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "14px",
                        color: "#e5e7eb",
                      }}
                    >
                      Buka 24 Jam · Setiap Hari (Senin–Minggu)
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: CTA card */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* Map embed placeholder */}
              <div
                className="w-full rounded-lg overflow-hidden mb-6"
                style={{ height: "280px", background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.431890920087!2d105.26229160000001!3d-5.3508664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e40c581340ee6f9%3A0x6bc891b2abfdc616!2sSEWA%20MOBIL%20LAMPUNG%20(TRIKARSA%20RENT%20CAR)!5e0!3m2!1sid!2sid!4v1785666673362!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Lokasi Trikarsa Rent Car"
                />
              </div>

              {/* WA CTA */}
              <a
                href="https://wa.me/6281382394412?text=Halo%20Admin%20Trikarsa%20Rent%20Car%2C%20saya%20ingin%20menanyakan%20ketersediaan%20unit%20mobil%20yang%20tersedia."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-5 rounded-lg transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                style={{
                  background: "#25D366",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 800,
                  fontSize: "20px",
                  color: "#fff",
                  letterSpacing: "1px",
                  textDecoration: "none",
                  textTransform: "uppercase",
                }}
              >
                <MessageSquare size={22} />
                CHAT WHATSAPP SEKARANG
              </a>
              <p
                className="text-center mt-3"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "#4b5563",
                }}
              >
                Respons cepat · Tersedia 24 jam
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#050505", borderTop: "1px solid rgba(220,38,38,0.2)" }}>
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded flex items-center justify-center"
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
                    fontSize: "15px",
                    color: "#fff",
                  }}
                >
                  TRIKARSA RENT CAR
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    color: "#4b5563",
                  }}
                >
                  CV. Trikarsa Cipta Samudra · Bandar Lampung
                </div>
              </div>
            </div>

            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {["Armada", "Layanan", "Ulasan", "Cara Booking", "Kontak"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    color: "#4b5563",
                    textDecoration: "none",
                  }}
                  className="hover:text-white transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div
            className="mt-8 pt-6 flex flex-col md:flex-row md:justify-between gap-2"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                color: "#374151",
              }}
            >
              © 2026 Trikarsa Rent Car · Sewa Mobil Lampung
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                color: "#374151",
              }}
            >
              Rating 5.0 ★ · 49 Ulasan Google Maps
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
