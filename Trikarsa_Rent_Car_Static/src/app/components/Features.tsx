import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ShieldCheck, Clock, Sparkles, Wind, Wrench, Headphones } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Unit Terawat & Prima",
    desc: "Seluruh armada melalui inspeksi teknis berkala untuk memastikan keamanan dan kenyamanan perjalanan Anda.",
  },
  {
    icon: Wind,
    title: "Bebas Bau Rokok",
    desc: "Kabin selalu dijaga wangi dan segar — bebas bau rokok, ideal untuk perjalanan keluarga dan bisnis.",
  },
  {
    icon: Sparkles,
    title: "Standar Kebersihan Ketat",
    desc: "Setiap unit dibersihkan menyeluruh pada eksterior dan interior sebelum diserahterimakan ke konsumen.",
  },
  {
    icon: Clock,
    title: "Buka 24 Jam",
    desc: "Kami siap melayani kebutuhan sewa mendadak Anda kapan saja, 7 hari seminggu tanpa libur.",
  },
  {
    icon: Headphones,
    title: "CS Responsif & Fleksibel",
    desc: "Tim layanan pelanggan kami dikenal responsif dan siap membantu proses pemesanan dengan mudah.",
  },
  {
    icon: Wrench,
    title: "Inspeksi Rutin Berkala",
    desc: "Armada dicek secara berkala meski tidak ada riwayat kerusakan untuk menjamin keamanan optimal di jalan.",
  },
];

export function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="layanan" style={{ background: "#0a0a0a" }} className="py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #dc2626 0, #dc2626 1px, transparent 0, transparent 50%)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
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
              Keunggulan Kami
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
              color: "#ffffff",
              lineHeight: 0.95,
              textTransform: "uppercase",
            }}
          >
            MENGAPA PILIH
            <br />
            <span style={{ color: "#dc2626" }}>TRIKARSA?</span>
          </motion.h2>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.07)" }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group p-8 flex flex-col gap-5 transition-all duration-300 hover:z-10"
                style={{ background: "#0a0a0a" }}
                whileHover={{ background: "rgba(220,38,38,0.06)" }}
              >
                <div
                  className="w-12 h-12 rounded flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: "rgba(220,38,38,0.15)", border: "1px solid rgba(220,38,38,0.25)" }}
                >
                  <Icon size={20} style={{ color: "#dc2626" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 800,
                      fontSize: "20px",
                      color: "#fff",
                      marginBottom: "8px",
                    }}
                  >
                    {f.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      color: "#6b7280",
                      lineHeight: 1.7,
                    }}
                  >
                    {f.desc}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-0"
        >
          {[
            { label: "RATING GOOGLE", value: "5.0 ★" },
            { label: "ULASAN PUAS", value: "49+" },
            { label: "BUKA SETIAP HARI", value: "24 JAM" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-8 px-6"
              style={{
                background: i === 1 ? "#dc2626" : "rgba(220,38,38,0.12)",
                border: "1px solid rgba(220,38,38,0.2)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 900,
                  fontSize: "42px",
                  color: i === 1 ? "#fff" : "#dc2626",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 600,
                  fontSize: "12px",
                  color: i === 1 ? "rgba(255,255,255,0.75)" : "#6b7280",
                  letterSpacing: "2px",
                  marginTop: "6px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
