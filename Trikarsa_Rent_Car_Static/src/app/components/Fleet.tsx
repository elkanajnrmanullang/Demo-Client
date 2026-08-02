import { useRef, useMemo } from "react";
import { motion, useInView } from "motion/react";
import { Users, Fuel, CheckCircle, Phone } from "lucide-react";

const cars = [
  {
    name: "Toyota Fortuner Legender",
    category: "SUV",
    price: 1500000,
    seats: 7,
    transmission: "AT",
    fuel: "Diesel",
    image: "https://cdn.phototourl.com/free/2026-08-02-230c9a5a-a45e-4172-8674-a7af761f1dca.jpg",
    badge: "PREMIUM",
    features: ["AC Dingin", "Bebas Bau Rokok", "Unit Prima"],
  },
  {
    name: "Toyota All New Avanza",
    category: "MPV",
    price: 350000,
    seats: 7,
    transmission: "Manual / AT",
    fuel: "Bensin",
    image: "https://cdn.phototourl.com/free/2026-08-02-5f84e089-98e9-4672-b872-ded1fc5272a1.jpg",
    badge: "POPULER",
    features: ["AC Dingin", "Bebas Bau Rokok", "Unit Prima"],
  },
  {
    name: "Honda Brio",
    category: "Hatchback",
    price: 350000,
    seats: 5,
    transmission: "Manual / AT",
    fuel: "Bensin",
    image: "https://cdn.phototourl.com/free/2026-08-02-b30183ee-86c5-4d2b-8661-9600471d8a3b.jpg",
    badge: "POPULER",
    features: ["AC Dingin", "Bebas Bau Rokok", "Unit Prima"],
  },
  {
    name: "All New Mitsubishi Xpander",
    category: "MPV",
    price: 450000,
    seats: 7,
    transmission: "Manual / AT",
    fuel: "Bensin",
    image: "https://cdn.phototourl.com/free/2026-08-02-f35125b7-e3f9-4ee9-9220-3229961ae0d2.jpg",
    badge: null,
    features: ["AC Dingin", "Bebas Bau Rokok", "Kabin Lega"],
  },
  {
    name: "All New Daihatsu Terios",
    category: "MPV",
    price: 400000,
    seats: 7,
    transmission: "Manual/AT",
    fuel: "Bensin",
    image: "https://cdn.phototourl.com/free/2026-08-02-6758f298-a0fd-431b-8c3d-e0edb6acb270.jpg",
    badge: "POPULER",
    features: ["AC Dingin", "4x2 Drive", "Kabin Lapang"],
  },
  {
    name: "Toyota Innova Reborn Facelift",
    category: "MPV Premium",
    price: 500000,
    seats: 7,
    transmission: "Manual / AT",
    fuel: "Diesel",
    image: "https://cdn.phototourl.com/free/2026-08-02-ba960073-a666-4b64-a653-b0666d5f5910.jpg",
    badge: "PREMIUM",
    features: ["AC Double Blower", "Mesin Halus", "Kabin Mewah"],
  },
  {
    name: "Mitsubishi Pajero Sport",
    category: "SUV",
    price: 1500000,
    seats: 7,
    transmission: "Manual / AT",
    fuel: "Diesel",
    image: "https://cdn.phototourl.com/free/2026-08-02-f4ea54d1-a1f7-4183-bcfc-9470c1f7aa52.jpg",
    badge: "PREMIUM",
    features: ["AC Double Blower", "Mesin Halus", "Kabin Mewah"],
  },
  {
    name: "Toyota Innova Zenix",
    category: "MPV Premium",
    price: 900000,
    seats: 7,
    transmission: "AT",
    fuel: "Hybrid",
    image: "https://cdn.phototourl.com/free/2026-08-02-480158ad-9381-433b-bb42-8a841d44e1ff.jpg",
    badge: "PREMIUM",
    features: ["AC Double Blower", "Mesin Halus", "Kabin Mewah"],
  },
  {
    name: "Toyota Alphard",
    category: "MPV Premium",
    price: 3000000,
    seats: 7,
    transmission: "Manual / AT",
    fuel: "Bensin",
    image: "https://cdn.phototourl.com/free/2026-08-02-012a4784-6246-490d-8054-068ce656d043.png",
    badge: "DENGAN DRIVER",
    features: ["AC Double Blower", "Captain Seater", "Kabin Mewah"],
  },
];

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);
}

const BADGE_PRIORITY: Record<string, number> = {
  "DENGAN DRIVER": 1,
  "PREMIUM": 2,
  "POPULER": 3,
};

function getBadgePriority(badge?: string) {
  if (!badge) return Infinity; // tanpa badge diletakkan paling bawah
  return BADGE_PRIORITY[badge.toUpperCase()] ?? Infinity;
}

function CarCard({ car, index }: { car: typeof cars[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group relative rounded-lg overflow-hidden flex flex-col"
      style={{
        background: "#fff",
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
      }}
    >
      {/* Badge */}
      {car.badge && (
        <div
          className="absolute top-3 left-3 z-10 px-3 py-1 rounded"
          style={{
            background: "#dc2626",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontSize: "11px",
            color: "#fff",
            letterSpacing: "2px",
          }}
        >
          {car.badge}
        </div>
      )}

      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "200px", background: "#1a1a1a" }}>
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ opacity: 0.88 }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-12"
          style={{
            background: "linear-gradient(to top, rgba(255,255,255,0.9), transparent)",
          }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between mb-1">
          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: "20px",
                color: "#0a0a0a",
                lineHeight: 1.2,
              }}
            >
              {car.name}
            </div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: "12px",
                color: "#dc2626",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                marginTop: "2px",
              }}
            >
              {car.category}
            </div>
          </div>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-4 mt-3 mb-4">
          <div className="flex items-center gap-1.5">
            <Users size={13} style={{ color: "#6b7280" }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#6b7280" }}>
              {car.seats} Kursi
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel size={13} style={{ color: "#6b7280" }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#6b7280" }}>
              {car.fuel}
            </span>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-1.5 mb-5">
          {car.features.map((f) => (
            <div key={f} className="flex items-center gap-2">
              <CheckCircle size={13} style={{ color: "#dc2626", flexShrink: 0 }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#374151" }}>
                {f}
              </span>
            </div>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-1 mb-4">
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "28px",
                color: "#dc2626",
                lineHeight: 1,
              }}
            >
              {formatRupiah(car.price)}
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "#9ca3af",
              }}
            >
              / hari (lepas kunci)
            </span>
          </div>

          <a
            href={`https://wa.me/6281382394412?text=Halo%20Admin%20Trikarsa%20Rent%20Car%2C%20saya%20ingin%20menanyakan%20ketersediaan%20unit%20${encodeURIComponent(car.name)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              background: "#dc2626",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: "15px",
              color: "#fff",
              letterSpacing: "0.5px",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            <Phone size={14} />
            PESAN SEKARANG
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function Fleet() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const sortedCars = useMemo(() => {
    return [...cars].sort((a, b) => getBadgePriority(a.badge) - getBadgePriority(b.badge));
  }, []);

  return (
    <section id="armada" className="py-24" style={{ background: "#f7f7f7" }}>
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
              Armada Kami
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
            DAFTAR HARGA
            <br />
            <span style={{ color: "#dc2626" }}>LEPAS KUNCI</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "15px",
              color: "#6b7280",
              marginTop: "16px",
              maxWidth: "520px",
            }}
          >
            Harga berlaku untuk sistem lepas kunci. Tersedia juga opsi Dengan Driver, biaya
            jasa sopir dan BBM dikalkulasikan terpisah.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedCars.map((car, i) => (
            <CarCard key={car.name} car={car} index={i} />
          ))}
        </div>

        {/* CTA Selengkapnya */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <a
            href="https://wa.me/6281382394412?text=Halo%20Admin%20Trikarsa%20Rent%20Car%2C%20saya%20ingin%20menanyakan%20unit%20mobil%20lainnya%20yang%20tersedia."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-3 rounded transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              background: "#0a0a0a",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: "15px",
              color: "#fff",
              letterSpacing: "0.5px",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            <Phone size={14} />
            Lihat Unit Lainnya
          </a>
        </motion.div>

        {/* Driver option notice */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-10 flex items-start gap-4 p-6 rounded-lg"
          style={{ background: "rgba(220,38,38,0.06)", border: "1px solid rgba(220,38,38,0.2)" }}
        >
          <div className="w-1 self-stretch rounded" style={{ background: "#dc2626", minWidth: "4px" }} />
          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                fontSize: "16px",
                color: "#0a0a0a",
                marginBottom: "4px",
              }}
            >
              OPSI DENGAN DRIVER
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                color: "#6b7280",
                lineHeight: 1.6,
              }}
            >
              Ingin perjalanan lebih nyaman tanpa perlu mengemudi sendiri? Kami menyediakan pengemudi
              profesional. Biaya jasa sopir dan BBM dihitung terpisah sesuai rute perjalanan Anda.
              Hubungi kami untuk informasi lebih lanjut.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
