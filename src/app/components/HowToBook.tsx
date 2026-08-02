import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { MessageSquare, Car, Key, MapPin } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Hubungi Kami via WhatsApp",
    desc: "Kirim pesan ke +62 895-2811-5077 dengan menyebutkan jenis mobil, tanggal mulai, durasi sewa, dan lokasi penyerahan.",
  },
  {
    icon: Car,
    step: "02",
    title: "Konfirmasi Ketersediaan Unit",
    desc: "Tim kami akan segera mengecek ketersediaan unit dan memberikan informasi total biaya sewa.",
  },
  {
    icon: Key,
    step: "03",
    title: "Siapkan Dokumen",
    desc: "Siapkan KTP asli, KK, SIM A aktif, serta dokumen pendukung seperti kartu kerja atau bukti reservasi hotel.",
  },
  {
    icon: MapPin,
    step: "04",
    title: "Ambil Kendaraan & Berangkat",
    desc: "Ambil unit di kantor kami (Jl. Padat Karya No.90) atau atur pengiriman ke lokasi Anda. Selamat menikmati perjalanan!",
  },
];

const requirements = [
  { label: "KTP Asli", required: true },
  { label: "Kartu Keluarga (KK)", required: true },
  { label: "SIM A Aktif", required: true },
  { label: "ID Kerja / Kartu Pelajar", required: false },
  { label: "Bukti Reservasi Hotel / Tiket PP (wisatawan luar kota)", required: false },
];

const waTemplate = `Halo Admin Trikarsa Rent Car, saya ingin menanyakan ketersediaan unit mobil.

- Jenis Mobil: [Sebutkan mobil, contoh: All New Avanza]
- Sistem Sewa: [Lepas Kunci / Dengan Driver]
- Tanggal Mulai: [Contoh: 15 Agustus 2026]
- Durasi Sewa: [Contoh: 3 Hari]
- Lokasi Penyerahan: [Contoh: Bandara Radin Inten II / Ambil di Kantor]

Apakah unit tersebut tersedia pada tanggal tersebut? Mohon informasi total biaya.`;

export function HowToBook() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="cara-booking" className="py-24" style={{ background: "#fff" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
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
              Cara Pemesanan
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(36px, 5vw, 56px)",
              color: "#0a0a0a",
              lineHeight: 0.95,
              textTransform: "uppercase",
            }}
          >
            MUDAH &
            <br />
            <span style={{ color: "#dc2626" }}>CEPAT</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Steps */}
          <div className="lg:col-span-3">
            <div className="flex flex-col gap-0">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="flex gap-6 relative"
                    style={{ paddingBottom: i < steps.length - 1 ? "32px" : "0" }}
                  >
                    {/* Connector line */}
                    {i < steps.length - 1 && (
                      <div
                        className="absolute left-6 top-12 bottom-0 w-px"
                        style={{ background: "rgba(220,38,38,0.2)" }}
                      />
                    )}

                    {/* Step icon */}
                    <div className="flex flex-col items-center gap-0 flex-shrink-0">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{
                          background: "#dc2626",
                          boxShadow: "0 0 0 4px rgba(220,38,38,0.12)",
                        }}
                      >
                        <Icon size={20} style={{ color: "#fff" }} />
                      </div>
                    </div>

                    {/* Content */}
                    <div style={{ paddingTop: "10px" }}>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          style={{
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontWeight: 700,
                            fontSize: "12px",
                            color: "#dc2626",
                            letterSpacing: "1.5px",
                          }}
                        >
                          LANGKAH {step.step}
                        </span>
                      </div>
                      <div
                        style={{
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontWeight: 800,
                          fontSize: "20px",
                          color: "#0a0a0a",
                          marginBottom: "6px",
                        }}
                      >
                        {step.title}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "14px",
                          color: "#6b7280",
                          lineHeight: 1.7,
                        }}
                      >
                        {step.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right side: requirements + WA template */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="p-6 rounded-lg"
              style={{ background: "#f7f7f7", border: "1px solid rgba(0,0,0,0.08)" }}
            >
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 800,
                  fontSize: "18px",
                  color: "#0a0a0a",
                  marginBottom: "16px",
                  textTransform: "uppercase",
                }}
              >
                Dokumen yang Diperlukan
              </div>
              <div className="flex flex-col gap-3">
                {requirements.map((req) => (
                  <div key={req.label} className="flex items-center gap-3">
                    <div
                      className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
                      style={{
                        background: req.required ? "#dc2626" : "#e5e7eb",
                      }}
                    >
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke={req.required ? "#fff" : "#9ca3af"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13px",
                        color: req.required ? "#0a0a0a" : "#6b7280",
                      }}
                    >
                      {req.label}
                      {!req.required && (
                        <span style={{ fontSize: "11px", color: "#9ca3af" }}> (opsional)</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* WA Template */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="rounded-lg overflow-hidden"
              style={{ border: "1px solid rgba(220,38,38,0.25)" }}
            >
              <div
                className="px-5 py-3"
                style={{
                  background: "#dc2626",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "#fff",
                  letterSpacing: "1px",
                }}
              >
                TEMPLATE PESAN WHATSAPP
              </div>
              <div
                className="p-4"
                style={{
                  background: "#f0fdf4",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "12px",
                  color: "#374151",
                  lineHeight: 1.7,
                  whiteSpace: "pre-wrap",
                }}
              >
                {waTemplate}
              </div>
              <div className="px-4 py-3" style={{ background: "#f7f7f7" }}>
                <a
                  href={`https://wa.me/6281382394412?text=${encodeURIComponent(waTemplate)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded transition-all duration-200 hover:opacity-90"
                  style={{
                    background: "#25D366",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "14px",
                    color: "#fff",
                    textDecoration: "none",
                    letterSpacing: "0.5px",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.562 4.14 1.539 5.879L0 24l6.305-1.654A11.939 11.939 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.002-1.369l-.359-.213-3.722.977.993-3.632-.234-.374A9.818 9.818 0 1112 21.818z"/>
                  </svg>
                  KIRIM VIA WHATSAPP
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
